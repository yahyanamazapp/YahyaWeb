'use strict';

// Яхья — веб-сервер с защитой от флуда и DDoS: раздаёт статику и ограничивает
// число запросов и одновременных соединений с одного IP-адреса.

var http = require('http');
var fs = require('fs');
var path = require('path');
var zlib = require('zlib');

var ROOT = __dirname;

function envNumber(name, fallback) {
  var value = Number(process.env[name]);
  return value > 0 ? value : fallback;
}

var DEFAULT_PORT = envNumber('PORT', 8080);
var DEFAULT_WINDOW_MS = envNumber('RATE_LIMIT_WINDOW_SEC', 60) * 1000;
var DEFAULT_WINDOW_MAX = envNumber('RATE_LIMIT_MAX', 1200);
var DEFAULT_BURST_MS = envNumber('RATE_LIMIT_BURST_WINDOW_SEC', 10) * 1000;
var DEFAULT_BURST_MAX = envNumber('RATE_LIMIT_BURST_MAX', 300);
var DEFAULT_PARALLEL = envNumber('RATE_LIMIT_CONCURRENT', 64);

var MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.sql': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8'
};

var COMPRESSIBLE = {
  '.html': true,
  '.htm': true,
  '.js': true,
  '.mjs': true,
  '.css': true,
  '.json': true,
  '.webmanifest': true,
  '.svg': true,
  '.txt': true,
  '.sql': true,
  '.xml': true
};

// Служебные файлы сервера наружу не отдаём.
var BLOCKED_FILES = { 'server.js': true, 'Dockerfile': true };

function isCompressible(ext) {
  return !!COMPRESSIBLE[ext];
}

function cacheControlFor(filePath) {
  var rel = path.relative(ROOT, filePath).split(path.sep).join('/');
  if (rel === 'sw.js' || /\.html$/.test(rel)) return 'no-cache';
  if (/^(assets|vendor)\//.test(rel)) return 'public, max-age=2592000';
  if (/^data\//.test(rel)) return 'public, max-age=600';
  if (/\.(js|css|json|webmanifest|sql|txt|xml|svg)$/i.test(rel)) return 'no-cache';
  return 'public, max-age=3600';
}

function sendText(res, status, text, retryAfter) {
  var body = Buffer.from(text + '\n', 'utf8');
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Content-Length', body.length);
  res.setHeader('Cache-Control', 'no-store');
  if (retryAfter) res.setHeader('Retry-After', String(retryAfter));
  res.end(body);
}

function resolveFile(pathname) {
  var decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch (e) {
    return null;
  }
  if (decoded.indexOf('\0') !== -1) return null;
  var normalized = path.posix.normalize('/' + decoded.replace(/^\/+/, ''));
  if (normalized === '/' || normalized.slice(-1) === '/') normalized += 'index.html';
  var rel = normalized.slice(1);
  var segments = rel.split('/');
  for (var i = 0; i < segments.length; i++) {
    if (!segments[i]) return null;
    if (segments[i].charAt(0) === '.') return null;
    if (BLOCKED_FILES[segments[i]]) return null;
  }
  var filePath = path.resolve(ROOT, rel);
  if (filePath !== ROOT && filePath.indexOf(ROOT + path.sep) !== 0) return null;
  return filePath;
}

function parseRange(header, size) {
  if (!header) return null;
  var match = /^bytes=(\d*)-(\d*)$/.exec(String(header).trim());
  if (!match) return null;
  var startText = match[1];
  var endText = match[2];
  if (!startText && !endText) return null;
  var start;
  var end;
  if (!startText) {
    var suffix = Number(endText);
    if (!(suffix > 0)) return 'invalid';
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(startText);
    end = endText ? Number(endText) : size - 1;
  }
  if (!isFinite(start) || !isFinite(end) || start > end || start >= size) return 'invalid';
  if (end >= size) end = size - 1;
  return { start: start, end: end };
}

function createServer(options) {
  var opts = options || {};
  var windowMs = Number(opts.windowMs) > 0 ? Number(opts.windowMs) : DEFAULT_WINDOW_MS;
  var windowMax = Number(opts.windowMax) > 0 ? Number(opts.windowMax) : DEFAULT_WINDOW_MAX;
  var burstMs = Number(opts.burstMs) > 0 ? Number(opts.burstMs) : DEFAULT_BURST_MS;
  var burstMax = Number(opts.burstMax) > 0 ? Number(opts.burstMax) : DEFAULT_BURST_MAX;
  var maxParallel = Number(opts.maxParallel) > 0 ? Number(opts.maxParallel) : DEFAULT_PARALLEL;

  var buckets = new Map();
  var inflight = new Map();
  var gzipCache = new Map();
  var gzipBytes = 0;

  var cleanup = setInterval(function () {
    var now = Date.now();
    buckets.forEach(function (bucket, ip) {
      if (now - bucket.windowStart >= windowMs && now - bucket.burstStart >= burstMs) buckets.delete(ip);
    });
    inflight.forEach(function (count, ip) {
      if (!count) inflight.delete(ip);
    });
  }, 60000);
  if (cleanup.unref) cleanup.unref();

  function clientIp(req) {
    var xff = req.headers['x-forwarded-for'];
    var raw = Array.isArray(xff) ? xff.join(',') : (xff ? String(xff) : '');
    if (raw) {
      var parts = raw.split(',');
      for (var i = parts.length - 1; i >= 0; i--) {
        var entry = parts[i].trim();
        if (entry) return entry.slice(0, 64);
      }
    }
    var direct = req.headers['cf-connecting-ip'] || req.headers['x-real-ip'];
    if (direct) return String(direct).trim().slice(0, 64);
    return ((req.socket && req.socket.remoteAddress) || 'unknown').slice(0, 64);
  }

  function hitLimit(ip, now) {
    var bucket = buckets.get(ip);
    if (!bucket) {
      if (buckets.size >= 50000) buckets.clear();
      bucket = { windowStart: now, windowCount: 0, burstStart: now, burstCount: 0 };
      buckets.set(ip, bucket);
    }
    if (now - bucket.windowStart >= windowMs) {
      bucket.windowStart = now;
      bucket.windowCount = 0;
    }
    if (now - bucket.burstStart >= burstMs) {
      bucket.burstStart = now;
      bucket.burstCount = 0;
    }
    bucket.windowCount += 1;
    bucket.burstCount += 1;
    if (bucket.windowCount > windowMax) {
      return Math.max(1, Math.ceil((windowMs - (now - bucket.windowStart)) / 1000));
    }
    if (bucket.burstCount > burstMax) {
      return Math.max(1, Math.ceil((burstMs - (now - bucket.burstStart)) / 1000));
    }
    return 0;
  }

  function getGzip(filePath, stat) {
    var entry = gzipCache.get(filePath);
    if (!entry || entry.size !== stat.size || entry.mtimeMs !== stat.mtimeMs) return null;
    return entry.buffer;
  }

  function putGzip(filePath, stat, buffer) {
    var prev = gzipCache.get(filePath);
    if (prev) gzipBytes -= prev.buffer.length;
    gzipCache.set(filePath, { size: stat.size, mtimeMs: stat.mtimeMs, buffer: buffer });
    gzipBytes += buffer.length;
    if (gzipCache.size > 200 || gzipBytes > 12 * 1024 * 1024) {
      gzipCache.clear();
      gzipBytes = 0;
    }
  }

  function serveStatic(req, res, filePath, method) {
    fs.stat(filePath, function (err, stat) {
      if (err || !stat.isFile()) {
        sendText(res, 404, 'Не найдено.');
        return;
      }
      var etag = 'W/"' + stat.size.toString(16) + '-' + Math.floor(stat.mtimeMs).toString(16) + '"';
      res.setHeader('ETag', etag);
      res.setHeader('Last-Modified', stat.mtime.toUTCString());
      res.setHeader('Cache-Control', cacheControlFor(filePath));
      res.setHeader('Accept-Ranges', 'bytes');
      var inm = req.headers['if-none-match'];
      if (inm) {
        var tags = String(inm).split(',');
        for (var t = 0; t < tags.length; t++) {
          if (tags[t].trim() === etag) {
            res.statusCode = 304;
            res.end();
            return;
          }
        }
      }
      var ext = path.extname(filePath).toLowerCase();
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      var range = parseRange(req.headers.range, stat.size);
      if (range === 'invalid') {
        res.statusCode = 416;
        res.setHeader('Content-Range', 'bytes */' + stat.size);
        res.end();
        return;
      }
      if (range) {
        res.statusCode = 206;
        res.setHeader('Content-Range', 'bytes ' + range.start + '-' + range.end + '/' + stat.size);
        res.setHeader('Content-Length', range.end - range.start + 1);
        if (method === 'HEAD') {
          res.end();
          return;
        }
        var rangeStream = fs.createReadStream(filePath, { start: range.start, end: range.end });
        rangeStream.on('error', function () {
          try { res.destroy(); } catch (e) {}
        });
        rangeStream.pipe(res);
        return;
      }
      var compressible = isCompressible(ext);
      if (compressible) res.setHeader('Vary', 'Accept-Encoding');
      var acceptGzip = compressible && method !== 'HEAD' && stat.size >= 1024 && !req.headers.range
        && /\bgzip\b/.test(String(req.headers['accept-encoding'] || ''));
      if (acceptGzip) {
        var cached = getGzip(filePath, stat);
        if (cached) {
          res.setHeader('Content-Encoding', 'gzip');
          res.setHeader('Content-Length', cached.length);
          res.end(cached);
          return;
        }
        fs.readFile(filePath, function (readErr, data) {
          if (readErr) {
            sendText(res, 500, 'Ошибка сервера.');
            return;
          }
          zlib.gzip(data, { level: 5 }, function (zipErr, zipped) {
            if (zipErr) {
              res.setHeader('Content-Length', data.length);
              res.end(data);
              return;
            }
            putGzip(filePath, stat, zipped);
            res.setHeader('Content-Encoding', 'gzip');
            res.setHeader('Content-Length', zipped.length);
            res.end(zipped);
          });
        });
        return;
      }
      res.setHeader('Content-Length', stat.size);
      if (method === 'HEAD') {
        res.end();
        return;
      }
      var stream = fs.createReadStream(filePath);
      stream.on('error', function () {
        try { res.destroy(); } catch (e) {}
      });
      stream.pipe(res);
    });
  }

  function handle(req, res) {
    var now = Date.now();
    var ip = clientIp(req);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    if (req.headers['x-forwarded-proto'] === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=15552000');
    }
    var active = (inflight.get(ip) || 0) + 1;
    inflight.set(ip, active);
    var released = false;
    function release() {
      if (released) return;
      released = true;
      var current = (inflight.get(ip) || 1) - 1;
      if (current > 0) inflight.set(ip, current);
      else inflight.delete(ip);
    }
    res.on('close', release);
    res.on('finish', release);

    if (active > maxParallel) {
      sendText(res, 429, 'Слишком много одновременных запросов. Попробуйте через несколько секунд.', 2);
      return;
    }
    var method = req.method || 'GET';
    if (method === 'OPTIONS') {
      res.statusCode = 204;
      res.setHeader('Allow', 'GET, HEAD, OPTIONS');
      res.end();
      return;
    }
    if (method !== 'GET' && method !== 'HEAD') {
      res.setHeader('Allow', 'GET, HEAD, OPTIONS');
      sendText(res, 405, 'Метод не поддерживается.');
      return;
    }
    if (!req.url || req.url.length > 1024) {
      sendText(res, 414, 'Слишком длинный адрес.');
      return;
    }
    var retry = hitLimit(ip, now);
    if (retry > 0) {
      res.setHeader('Allow', 'GET, HEAD, OPTIONS');
      sendText(res, 429, 'Слишком много запросов. Попробуйте через ' + retry + ' с.', retry);
      return;
    }
    var url;
    try {
      url = new URL(req.url, 'http://localhost');
    } catch (e) {
      sendText(res, 400, 'Некорректный запрос.');
      return;
    }
    var filePath = resolveFile(url.pathname);
    if (!filePath) {
      sendText(res, 404, 'Не найдено.');
      return;
    }
    serveStatic(req, res, filePath, method);
  }

  var server = http.createServer(function (req, res) {
    try {
      handle(req, res);
    } catch (e) {
      try {
        if (!res.headersSent) sendText(res, 500, 'Ошибка сервера.');
        else res.end();
      } catch (err) {}
    }
  });
  server.headersTimeout = 10000;
  server.requestTimeout = 15000;
  server.keepAliveTimeout = 65000;
  server.maxHeadersCount = 64;
  server.on('clientError', function (err, socket) {
    if (socket && socket.writable) {
      socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
    }
  });
  return server;
}

if (require.main === module) {
  var server = createServer();
  server.listen(DEFAULT_PORT, '0.0.0.0', function () {
    console.log('Yahya web server listening on ' + DEFAULT_PORT);
  });
}

module.exports = { createServer: createServer };
