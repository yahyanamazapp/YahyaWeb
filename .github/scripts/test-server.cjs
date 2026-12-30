'use strict';

// Проверка защиты сервера: раздача файлов, заголовки, Range, лимиты по IP.
// Запуск: node .github/scripts/test-server.cjs

var assert = require('assert');
var http = require('http');
var path = require('path');
var zlib = require('zlib');

var createServer = require(path.join(__dirname, '..', '..', 'server.js')).createServer;

function startServer(options) {
  return new Promise(function (resolve) {
    var server = createServer(options);
    server.listen(0, '127.0.0.1', function () {
      resolve(server);
    });
  });
}

function request(port, options) {
  options = options || {};
  return new Promise(function (resolve, reject) {
    var req = http.request({
      host: '127.0.0.1',
      port: port,
      method: options.method || 'GET',
      path: options.url || '/',
      headers: options.headers || {},
      agent: false
    }, function (res) {
      var chunks = [];
      res.on('data', function (chunk) { chunks.push(chunk); });
      res.on('end', function () {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks)
        });
      });
    });
    req.on('error', reject);
    req.end();
  });
}

function stopServer(server) {
  return new Promise(function (resolve) {
    if (server.closeAllConnections) server.closeAllConnections();
    server.close(function () { resolve(); });
  });
}

async function main() {
  var server = await startServer({ windowMs: 60000, windowMax: 1000, burstMs: 60000, burstMax: 1000 });
  var port = server.address().port;
  try {
    var res = await request(port, { url: '/' });
    assert.strictEqual(res.status, 200, 'GET / should return 200');
    assert.ok(/text\/html/.test(res.headers['content-type'] || ''), 'GET / should be html');
    assert.ok(res.body.toString('utf8').indexOf('Яхья') !== -1, 'GET / should return the app page');
    assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
    var htmlEtag = res.headers.etag;
    assert.ok(htmlEtag, 'ETag should be set');

    res = await request(port, { url: '/', headers: { 'If-None-Match': htmlEtag } });
    assert.strictEqual(res.status, 304, 'repeated request with ETag should return 304');

    res = await request(port, { url: '/app.js', headers: { 'Accept-Encoding': 'gzip' } });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.headers['content-encoding'], 'gzip');
    var js = zlib.gunzipSync(res.body).toString('utf8');
    assert.ok(js.length > 1000, 'app.js should unpack');
    assert.ok(/text\/javascript/.test(res.headers['content-type'] || ''), 'app.js should be javascript');

    res = await request(port, { url: '/styles.css' });
    assert.strictEqual(res.status, 200);
    assert.ok(/text\/css/.test(res.headers['content-type'] || ''));

    res = await request(port, { method: 'HEAD', url: '/styles.css' });
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.length, 0, 'HEAD should have no body');

    res = await request(port, { url: '/assets/logo.png' });
    assert.strictEqual(res.status, 200);
    assert.ok(/image\/png/.test(res.headers['content-type'] || ''));

    res = await request(port, { url: '/assets/logo.png', headers: { Range: 'bytes=0-15' } });
    assert.strictEqual(res.status, 206, 'Range request should return 206');
    assert.ok(/^bytes 0-15\/\d+$/.test(res.headers['content-range'] || ''), 'Content-Range should be set');
    assert.strictEqual(res.body.length, 16, 'Range body should be 16 bytes');

    res = await request(port, { url: '/supabase/schema.sql' });
    assert.strictEqual(res.status, 200, 'schema.sql should stay accessible for the app');
    assert.ok(res.body.toString('utf8').indexOf('social_profiles') !== -1);

    res = await request(port, { url: '/assets/../styles.css' });
    assert.strictEqual(res.status, 200, 'normalized path should be served');

    res = await request(port, { url: '/missing-page-404' });
    assert.strictEqual(res.status, 404);

    res = await request(port, { url: '/server.js' });
    assert.strictEqual(res.status, 404, 'server source should not be served');

    res = await request(port, { url: '/Dockerfile' });
    assert.strictEqual(res.status, 404, 'Dockerfile should not be served');

    res = await request(port, { url: '/.github/workflows/pages.yml' });
    assert.strictEqual(res.status, 404, 'hidden files should not be served');

    res = await request(port, { method: 'POST', url: '/' });
    assert.strictEqual(res.status, 405, 'POST should be rejected');
    assert.ok(/GET/.test(res.headers.allow || ''), 'Allow header should be set');
  } finally {
    await stopServer(server);
  }

  var limited = await startServer({ windowMs: 60000, windowMax: 5, burstMs: 60000, burstMax: 100 });
  var limitedPort = limited.address().port;
  try {
    for (var i = 0; i < 5; i++) {
      var okRes = await request(limitedPort, { url: '/', headers: { 'X-Forwarded-For': '203.0.113.1' } });
      assert.strictEqual(okRes.status, 200, 'request ' + (i + 1) + ' within limit should pass');
    }
    var blocked = await request(limitedPort, { url: '/', headers: { 'X-Forwarded-For': '203.0.113.1' } });
    assert.strictEqual(blocked.status, 429, '6th request from the same IP should be limited');
    assert.ok(Number(blocked.headers['retry-after']) >= 1, 'Retry-After should be set');

    var other = await request(limitedPort, { url: '/', headers: { 'X-Forwarded-For': '203.0.113.2' } });
    assert.strictEqual(other.status, 200, 'another IP should not be blocked');

    for (i = 0; i < 5; i++) {
      var chainRes = await request(limitedPort, {
        url: '/',
        headers: { 'X-Forwarded-For': '10.9.9.9, 203.0.113.3' }
      });
      assert.strictEqual(chainRes.status, 200, 'chained X-Forwarded-For within limit should pass');
    }
    var chainBlocked = await request(limitedPort, {
      url: '/',
      headers: { 'X-Forwarded-For': '203.0.113.3' }
    });
    assert.strictEqual(chainBlocked.status, 429, 'rightmost address from X-Forwarded-For should be used');
  } finally {
    await stopServer(limited);
  }

  var burst = await startServer({ windowMs: 60000, windowMax: 100, burstMs: 60000, burstMax: 3 });
  var burstPort = burst.address().port;
  try {
    for (i = 0; i < 3; i++) {
      var b = await request(burstPort, { url: '/', headers: { 'X-Forwarded-For': '198.51.100.7' } });
      assert.strictEqual(b.status, 200);
    }
    var burstBlocked = await request(burstPort, { url: '/', headers: { 'X-Forwarded-For': '198.51.100.7' } });
    assert.strictEqual(burstBlocked.status, 429, 'burst limit should stop rapid requests');
  } finally {
    await stopServer(burst);
  }

  console.log('SERVER PROTECTION TESTS PASSED');
}

main().catch(function (error) {
  console.error(error);
  process.exit(1);
});
