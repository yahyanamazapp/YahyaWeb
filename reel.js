(function () {
  var W = 1080;
  var H = 1920;
  var DURATION = 12;
  var FPS = 30;
  var AUDIO_URL = 'assets/audio/dua_knowledge_reel.mp3';
  var audioBuffer = null;
  var SANS = '-apple-system, "SF Pro Text", "Helvetica Neue", Arial, sans-serif';
  var GOLD = '#e9c375';
  var CREAM = '#f4f1ea';
  var RENDER_MODE = /[?&]render=1/.test(location.search);
  var RENDER_SS = 2;
  var renderSsMatch = location.search.match(/[?&]ss=(\d+)/);
  if (renderSsMatch) {
    RENDER_SS = Math.max(1, Math.min(3, parseInt(renderSsMatch[1], 10) || 1));
  }

  var CAPTIONS = [
    {
      start: 0.50, end: 3.82,
      trans: "А'узу билляхи минаш-шайтанир-раджим. Бисмилляхир-рахманир-рахим.",
      ru: "Прибегаю к защите Аллаха от проклятого шайтана. Во имя Аллаха, Милостивого, Милосердного."
    },
    {
      start: 4.40, end: 6.28,
      trans: "Альхамду лилляхи раббиль-'алямин.",
      ru: "Хвала Аллаху, Господу миров."
    },
    {
      start: 6.28, end: 11.82,
      trans: "Ас-саляту вас-саляму 'аля набиййина ва имамина ва кудватини ва куррати 'уюнина Мухаммад",
      ru: "Благословение и мир нашему Пророку, нашему имаму, нашему примеру и отраде наших глаз — Мухаммаду."
    },
    {
      start: 12.34, end: 14.98,
      trans: "Ва 'аля алихи ва асхабихи аджма'ин.",
      ru: "А также его семье и всем его сподвижникам."
    },
    {
      start: 15.50, end: 20.70,
      trans: "Аллахумма ля сахля илля ма джа'альтаху сахля, ва анта тадж'алюль-хазна иза ши'та сахля.",
      ru: "О Аллах, нет ничего лёгкого, кроме того, что Ты сделал лёгким, и Ты делаешь печаль лёгкой, если пожелаешь."
    },
    {
      start: 21.26, end: 24.20,
      trans: "Рабби яссир ва ля ту'ассир, рабби таммим биль-хайр.",
      ru: "Господь мой, облегчи и не затрудняй; Господь мой, заверши дело благом."
    },
    {
      start: 24.20, end: 31.50,
      trans: "Рабби-шрах ли садри ва яссир ли амри, вахлюль 'укдатан мин лисани йафкаху кавли.",
      ru: "Господь мой, раскрой для меня мою грудь, облегчи моё дело и развяжи узел на моём языке, чтобы они понимали мою речь."
    },
    {
      start: 31.50, end: 35.20,
      trans: "Аллахумма 'аллимна ма янфа'уна, ванфа'на бима 'алламтана.",
      ru: "О Аллах, научи нас тому, что принесёт нам пользу, дай нам пользу от того, чему Ты нас научил."
    },
    {
      start: 35.20, end: 39.94,
      trans: "Ва зидна 'илман, ва 'амалан, ва тукан, ва ихласан, я Раббаль-'аламин.",
      ru: "И приумножь нам знание, дела, богобоязненность и искренность, о Господь миров."
    },
    {
      start: 39.94, end: 43.90,
      trans: "Амма ба'д. Ас-саляму 'алейкум ва рахматуллахи ва баракатуху.",
      ru: "А затем: мир вам, милость Аллаха и Его благословение."
    }
  ];

  var LABELS = [
    { text: 'знание', x: 300, y: 1235, node: { x: 440, y: 1235 }, nodeDelay: 32.12 },
    { text: 'дела', x: 920, y: 1235, node: { x: 780, y: 1235 }, nodeDelay: 36.80 },
    { text: 'богобоязненность', x: 285, y: 1020, node: { x: 500, y: 1020 }, nodeDelay: 37.48 },
    { text: 'искренность', x: 860, y: 1020, node: { x: 720, y: 1020 }, nodeDelay: 38.10 }
  ];

  var BRANCHES = [
    { p0: { x: 610, y: 1445 }, p1: { x: 520, y: 1390 }, p2: { x: 440, y: 1235 }, delay: 1.5 },
    { p0: { x: 610, y: 1445 }, p1: { x: 700, y: 1390 }, p2: { x: 780, y: 1235 }, delay: 1.65 },
    { p0: { x: 610, y: 1365 }, p1: { x: 560, y: 1170 }, p2: { x: 500, y: 1020 }, delay: 1.8 },
    { p0: { x: 610, y: 1365 }, p1: { x: 660, y: 1170 }, p2: { x: 720, y: 1020 }, delay: 1.95 }
  ];

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  function smooth(v) {
    v = clamp01(v);
    return v * v * (3 - 2 * v);
  }

  function fade(t, start, dur) {
    return smooth((t - start) / dur);
  }

  function easeOutCubic(v) {
    v = clamp01(v);
    return 1 - Math.pow(1 - v, 3);
  }

  function easeOutBack(v) {
    v = clamp01(v);
    var c1 = 1.70158;
    var c3 = c1 + 1;
    return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function qpoint(p0, p1, p2, t) {
    var u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }

  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var STARS = [];
  var PARTICLES = [];
  (function () {
    var rnd = mulberry32(20261228);
    for (var i = 0; i < 95; i++) {
      STARS.push({
        x: rnd() * W,
        y: rnd() * H * 0.92,
        r: 0.8 + rnd() * 2.3,
        phase: rnd() * 6.28,
        speed: 0.5 + rnd() * 1.7,
        base: 0.22 + rnd() * 0.5
      });
    }
    for (var j = 0; j < 34; j++) {
      PARTICLES.push({
        x: rnd() * W,
        y: rnd() * H,
        r: 1.4 + rnd() * 2.8,
        speed: 10 + rnd() * 22,
        phase: rnd() * 6.28,
        alpha: 0.18 + rnd() * 0.32
      });
    }
  })();

  var bgCanvas = null;
  var assets = null;

  function loadImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
  }

  function buildBackground() {
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    var x = c.getContext('2d');

    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#143f2e');
    g.addColorStop(0.45, '#0a261b');
    g.addColorStop(1, '#04110c');
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);

    var rg = x.createRadialGradient(540, 200, 40, 540, 200, 760);
    rg.addColorStop(0, 'rgba(233,195,117,0.16)');
    rg.addColorStop(1, 'rgba(233,195,117,0)');
    x.fillStyle = rg;
    x.fillRect(0, 0, W, H);

    x.save();
    x.strokeStyle = 'rgba(233,195,117,0.045)';
    x.lineWidth = 1.4;
    for (var r = -1; r < 14; r++) {
      for (var col = -1; col < 9; col++) {
        var cx = col * 150 + (r % 2 ? 75 : 0);
        var cy = r * 150 + 75;
        x.save();
        x.translate(cx, cy);
        var s = 25;
        x.strokeRect(-s, -s, s * 2, s * 2);
        x.rotate(Math.PI / 4);
        x.strokeRect(-s, -s, s * 2, s * 2);
        x.restore();
      }
    }
    x.restore();

    var noise = document.createElement('canvas');
    noise.width = 540;
    noise.height = 960;
    var nx = noise.getContext('2d');
    var data = nx.createImageData(540, 960);
    var d = data.data;
    for (var i = 0; i < d.length; i += 4) {
      var v = 128 + Math.floor(Math.random() * 97) - 48;
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 11;
    }
    nx.putImageData(data, 0, 0);
    x.drawImage(noise, 0, 0, W, H);

    x.strokeStyle = 'rgba(233,195,117,0.28)';
    x.lineWidth = 3;
    roundRect(x, 36, 36, W - 72, H - 72, 40);
    x.stroke();
    x.strokeStyle = 'rgba(233,195,117,0.10)';
    x.lineWidth = 1.5;
    roundRect(x, 54, 54, W - 108, H - 108, 28);
    x.stroke();

    var vg = x.createLinearGradient(0, H - 320, 0, H);
    vg.addColorStop(0, 'rgba(4,17,12,0)');
    vg.addColorStop(1, 'rgba(4,17,12,0.55)');
    x.fillStyle = vg;
    x.fillRect(0, H - 320, W, 320);

    return c;
  }

  function drawStars(ctx, t) {
    for (var i = 0; i < STARS.length; i++) {
      var s = STARS[i];
      var a = s.base * (0.55 + 0.45 * Math.sin(t * s.speed + s.phase));
      if (a <= 0.02) continue;
      ctx.fillStyle = 'rgba(244,241,234,' + a.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (var j = 0; j < PARTICLES.length; j++) {
      var p = PARTICLES[j];
      var y = ((p.y - t * p.speed) % H + H) % H;
      var pa = p.alpha * (0.55 + 0.45 * Math.sin(t * 1.4 + p.phase));
      ctx.fillStyle = 'rgba(233,195,117,' + pa.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(p.x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawSparkle(ctx, x, y, r, alpha) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(255,244,214,0.9)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r);
    ctx.lineTo(x, y + r);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,244,214,0.95)';
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.28);
    ctx.lineTo(x + r * 0.28, y);
    ctx.lineTo(x, y + r * 0.28);
    ctx.lineTo(x - r * 0.28, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawLogo(ctx, logo, cx, cy, r, alpha) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.arc(cx, cy + 7, r + 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0b2b1e';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (logo) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(logo, cx - r, cy - r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'rgba(233,195,117,0.65)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(233,195,117,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawTopText(ctx, t, assets) {
    drawLogo(ctx, assets.logo, 540, 148, 66, fade(t, 0, 0.6));

    var ae = fade(t, 0.2, 0.6);
    if (ae > 0) {
      ctx.save();
      ctx.globalAlpha = ae;
      ctx.fillStyle = 'rgba(233,195,117,0.9)';
      ctx.font = '600 24px ' + SANS;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if ('letterSpacing' in ctx) ctx.letterSpacing = '5px';
      ctx.fillText('ДУА О ЗНАНИИ', 540, 258);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      ctx.restore();
    }

    ctx.restore();
  }

  function wrapText(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/).filter(Boolean);
    var lines = [];
    var line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawCaptions(ctx, t) {
    var idx = -1;
    for (var i = 0; i < CAPTIONS.length; i++) {
      if (t >= CAPTIONS[i].start && t < CAPTIONS[i].end) {
        idx = i;
        break;
      }
    }
    if (idx < 0) return;
    var cap = CAPTIONS[idx];
    var fadeIn = smooth((t - cap.start) / 0.35);
    var fadeOut = smooth((cap.end - t) / 0.35);
    var alpha = Math.min(fadeIn, fadeOut);
    if (alpha <= 0) return;

    var maxWidth = 880;
    var transSize = 36;
    var ruSize = 27;
    var transLine, ruLine;
    var transFont, ruFont;
    var transLines, ruLines, total;

    for (var attempt = 0; attempt < 5; attempt++) {
      transLine = Math.round(transSize * 1.34);
      ruLine = Math.round(ruSize * 1.42);
      transFont = '600 ' + transSize + 'px ' + SANS;
      ruFont = '500 ' + ruSize + 'px ' + SANS;
      ctx.font = transFont;
      transLines = wrapText(ctx, cap.trans, maxWidth);
      ctx.font = ruFont;
      ruLines = wrapText(ctx, cap.ru, maxWidth);
      total = transLines.length * transLine + 18 + ruLines.length * ruLine;
      if (total <= 500) break;
      transSize -= 2;
      ruSize -= 2;
    }

    var areaTop = 300;
    var areaBottom = 830;
    var y = areaTop + Math.max(0, (areaBottom - areaTop - total) / 2);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#ffffff';
    ctx.font = transFont;
    for (var a = 0; a < transLines.length; a++) {
      ctx.fillText(transLines[a], 540, y + transLine / 2);
      y += transLine;
    }
    y += 9;
    ctx.strokeStyle = 'rgba(233,195,117,0.38)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(496, y);
    ctx.lineTo(584, y);
    ctx.stroke();
    y += 9;
    ctx.fillStyle = 'rgba(244,241,234,0.78)';
    ctx.font = ruFont;
    for (var b = 0; b < ruLines.length; b++) {
      ctx.fillText(ruLines[b], 540, y + ruLine / 2);
      y += ruLine;
    }
    ctx.restore();
  }

  function drawNode(ctx, x, y, scale, pulse) {
    var r = 23 * scale * pulse;
    if (r <= 0.5) return;
    var glow = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
    glow.addColorStop(0, 'rgba(255,226,160,0.95)');
    glow.addColorStop(0.35, 'rgba(233,195,117,0.5)');
    glow.addColorStop(1, 'rgba(233,195,117,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
    ctx.fill();

    var sphere = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    sphere.addColorStop(0, '#fff7df');
    sphere.addColorStop(0.45, '#f3cf87');
    sphere.addColorStop(1, '#c9933e');
    ctx.fillStyle = sphere;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,245,215,0.78)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.55, 0, Math.PI * 2);
    ctx.stroke();
  }

  function drawLabel(ctx, label, alpha, t, index) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = '600 27px ' + SANS;
    var textWidth = ctx.measureText(label.text).width;
    var w = textWidth + 38;
    var h = 54;
    var y = label.y + 4 * Math.sin(t * 1.2 + index * 1.1);
    ctx.fillStyle = 'rgba(5,21,15,0.82)';
    ctx.strokeStyle = 'rgba(233,195,117,0.5)';
    ctx.lineWidth = 2;
    roundRect(ctx, label.x - w / 2, y - h / 2, w, h, 27);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = CREAM;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label.text, label.x, y + 1);
    ctx.restore();
  }

  function drawFigure(ctx, t) {
    var a = fade(t, 1.7, 1.1);
    if (a <= 0) return;
    var x = 205;
    var base = 1650;
    ctx.save();
    ctx.globalAlpha = a;

    var glow = ctx.createRadialGradient(x, base - 150, 10, x, base - 150, 230);
    glow.addColorStop(0, 'rgba(233,195,117,0.24)');
    glow.addColorStop(1, 'rgba(233,195,117,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, base - 150, 230, 0, Math.PI * 2);
    ctx.fill();

    var body = ctx.createLinearGradient(0, base - 270, 0, base);
    body.addColorStop(0, 'rgba(255,238,196,0.95)');
    body.addColorStop(0.5, 'rgba(233,195,117,0.75)');
    body.addColorStop(1, 'rgba(233,195,117,0.12)');
    ctx.fillStyle = body;

    ctx.beginPath();
    ctx.arc(x, base - 238, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x - 38, base - 208);
    ctx.quadraticCurveTo(x, base - 226, x + 38, base - 208);
    ctx.quadraticCurveTo(x + 58, base - 100, x + 66, base);
    ctx.lineTo(x - 66, base);
    ctx.quadraticCurveTo(x - 58, base - 100, x - 38, base - 208);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawTreeStroke(ctx, t, lineWidth, color) {
    var trunkP = easeOutCubic(clamp01((t - 0.9) / 1.0));
    ctx.strokeStyle = color;
    if (trunkP > 0) {
      ctx.lineWidth = lineWidth * 1.45;
      ctx.beginPath();
      ctx.moveTo(610, 1650);
      ctx.lineTo(610, 1650 - 300 * trunkP);
      ctx.stroke();
    }
    for (var b = 0; b < BRANCHES.length; b++) {
      var br = BRANCHES[b];
      var bp = easeOutCubic(clamp01((t - br.delay) / 1.0));
      if (bp <= 0) continue;
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.moveTo(br.p0.x, br.p0.y);
      for (var s = 1; s <= 24; s++) {
        var pt = qpoint(br.p0, br.p1, br.p2, bp * s / 24);
        ctx.lineTo(pt.x, pt.y);
      }
      ctx.stroke();
    }
  }

  function drawTree(ctx, t) {
    var ga = fade(t, 0.8, 0.8);
    if (ga > 0) {
      var ground = ctx.createRadialGradient(560, 1640, 20, 560, 1640, 520);
      ground.addColorStop(0, 'rgba(233,195,117,' + (0.18 * ga).toFixed(3) + ')');
      ground.addColorStop(1, 'rgba(233,195,117,0)');
      ctx.fillStyle = ground;
      ctx.beginPath();
      ctx.ellipse(560, 1640, 520, 150, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    var oa = fade(t, 1.1, 0.8);
    if (oa > 0) {
      ctx.save();
      ctx.globalAlpha = oa;
      ctx.translate(610, 1320);
      ctx.rotate(-0.12);
      ctx.strokeStyle = 'rgba(233,195,117,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 420, 150, 0, 0, Math.PI * 2);
      ctx.stroke();
      var ang = t * 0.55;
      var dx = Math.cos(ang) * 420;
      var dy = Math.sin(ang) * 150;
      var rx = dx * Math.cos(-0.12) - dy * Math.sin(-0.12);
      var ry = dx * Math.sin(-0.12) + dy * Math.cos(-0.12);
      ctx.shadowColor = 'rgba(233,195,117,0.9)';
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(233,195,117,0.25)';
      ctx.beginPath();
      ctx.arc(rx, ry, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,245,214,0.95)';
      ctx.beginPath();
      ctx.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.lineCap = 'round';
    drawTreeStroke(ctx, t, 32, 'rgba(233,195,117,0.10)');
    drawTreeStroke(ctx, t, 22, 'rgba(233,195,117,0.22)');
    drawTreeStroke(ctx, t, 11, 'rgba(233,195,117,0.85)');
    drawTreeStroke(ctx, t, 3.6, 'rgba(255,245,214,0.95)');
    ctx.restore();

    for (var d = 0; d < LABELS.length; d++) {
      if (t >= LABELS[d].nodeDelay) continue;
      var da = fade(t, 2.6 + d * 0.12, 0.6);
      if (da <= 0) continue;
      ctx.save();
      ctx.globalAlpha = da;
      ctx.fillStyle = 'rgba(233,195,117,0.20)';
      ctx.beginPath();
      ctx.arc(LABELS[d].node.x, LABELS[d].node.y, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(233,195,117,0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(LABELS[d].node.x, LABELS[d].node.y, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (var i = 0; i < LABELS.length; i++) {
      var lb = LABELS[i];
      var na = clamp01((t - lb.nodeDelay) / 0.55);
      if (na > 0) {
        var scale = easeOutBack(na);
        var pulse = 1 + 0.08 * Math.sin(t * 2.2 + i * 1.3);
        drawNode(ctx, lb.node.x, lb.node.y, scale, pulse);
        drawSparkle(ctx, lb.node.x + 34, lb.node.y - 34, 9 * scale, 0.55 + 0.35 * Math.sin(t * 2.4 + i));
      }
      var la = fade(t, lb.nodeDelay + 0.25, 0.5);
      drawLabel(ctx, lb, la, t, i);
    }

    drawFigure(ctx, t);
  }

  function drawHandle(ctx, t) {
    var a = fade(t, 0.4, 0.6);
    if (a <= 0) return;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(233,195,117,0.9)';
    ctx.font = '700 30px ' + SANS;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('@yahya.namaz.app', 540, 1812);
    ctx.restore();
  }

  function drawFrame(ctx, t, scale) {
    if (!bgCanvas) bgCanvas = buildBackground();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bgCanvas, 0, 0, W, H);
    drawStars(ctx, t);
    drawTopText(ctx, t, assets || {});
    drawCaptions(ctx, t);
    drawTree(ctx, t);
    drawHandle(ctx, t);

    var fadeIn = 1 - clamp01(t / 0.7);
    var fadeOut = clamp01((t - (DURATION - 0.8)) / 0.8);
    var overlay = Math.max(fadeIn, fadeOut);
    if (overlay > 0) {
      ctx.fillStyle = 'rgba(4,17,12,' + overlay.toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
    }
  }

  var previewCanvas = document.getElementById('previewCanvas');
  var previewCtx = previewCanvas.getContext('2d');
  var previewScale = previewCanvas.width / W;
  var statusEl = document.getElementById('status');
  var downloadBtn = document.getElementById('downloadLink');
  var shareBtn = document.getElementById('shareBtn');
  var resultVideo = document.getElementById('resultVideo');
  var resultUrl = null;
  var lastBlob = null;
  var busy = false;

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function showResult(blob) {
    if (!resultVideo) return;
    if (resultUrl) {
      try { URL.revokeObjectURL(resultUrl); } catch (e) {}
    }
    resultUrl = URL.createObjectURL(blob);
    resultVideo.src = resultUrl;
    resultVideo.hidden = false;
  }

  function supportsWebCodecs() {
    return typeof VideoEncoder !== 'undefined'
      && typeof VideoFrame !== 'undefined'
      && window.Mp4Muxer
      && window.Mp4Muxer.Muxer
      && window.Mp4Muxer.ArrayBufferTarget;
  }

  function audioDescriptionBytes(description) {
    if (!description) return null;
    var bytes;
    try {
      bytes = description instanceof Uint8Array ? description : new Uint8Array(description);
    } catch (e) {
      return null;
    }
    if (bytes.length === 2) return bytes;
    for (var i = 0; i < bytes.length - 5; i++) {
      if (bytes[i] === 0x05 && bytes[i + 1] === 0x80 && bytes[i + 2] === 0x80 && bytes[i + 3] === 0x80) {
        var len = bytes[i + 4];
        if (len > 0 && i + 5 + len <= bytes.length) {
          return bytes.slice(i + 5, i + 5 + len);
        }
      }
    }
    return null;
  }

  function loadAudioBuffer(url) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.resolve(null);
    var actx = new AC();
    if (actx.state === 'suspended') {
      try { actx.resume(); } catch (e) {}
    }
    return fetch(url).then(function (response) {
      if (!response.ok) throw new Error('audio');
      return response.arrayBuffer();
    }).then(function (buffer) {
      return new Promise(function (resolve, reject) {
        actx.decodeAudioData(buffer, resolve, reject);
      });
    }).then(function (decoded) {
      try { actx.close(); } catch (e) {}
      return decoded;
    }).catch(function () {
      try { actx.close(); } catch (e) {}
      return null;
    });
  }

  function encodeWithWebCodecs(onProgress, audio) {
    return new Promise(function (resolve, reject) {
      if (!supportsWebCodecs()) {
        reject(new Error('no-webcodecs'));
        return;
      }
      var hasAudio = !!audio;
      var SS = 2;
      var renderCanvas = document.createElement('canvas');
      renderCanvas.width = W * SS;
      renderCanvas.height = H * SS;
      var renderCtx = renderCanvas.getContext('2d');
      var canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      var target = new window.Mp4Muxer.ArrayBufferTarget();
      var muxerOptions = {
        target: target,
        video: { codec: 'avc', width: W, height: H },
        fastStart: 'in-memory'
      };
      if (hasAudio) {
        muxerOptions.audio = { codec: 'aac', numberOfChannels: 1, sampleRate: audio.sampleRate };
      }
      var muxer = new window.Mp4Muxer.Muxer(muxerOptions);
      var failure = null;
      var encoder = new VideoEncoder({
        output: function (chunk, meta) {
          try { muxer.addVideoChunk(chunk, meta); } catch (e) { failure = e; }
        },
        error: function (e) { failure = e; }
      });
      var audioEncoder = null;
      if (hasAudio) {
        audioEncoder = new AudioEncoder({
          output: function (chunk, meta) {
            try {
              var outMeta;
              if (meta && meta.decoderConfig) {
                outMeta = {};
                for (var mk in meta) outMeta[mk] = meta[mk];
                var asc = audioDescriptionBytes(meta.decoderConfig.description);
                if (asc) {
                  var cfg = {};
                  for (var ck in meta.decoderConfig) cfg[ck] = meta.decoderConfig[ck];
                  cfg.description = asc;
                  outMeta.decoderConfig = cfg;
                } else {
                  delete outMeta.decoderConfig;
                }
              }
              muxer.addAudioChunk(chunk, outMeta);
            } catch (e) { failure = e; }
          },
          error: function (e) { failure = e; }
        });
      }
      try {
        encoder.configure({
          codec: 'avc1.640028',
          width: W,
          height: H,
          bitrate: 20000000,
          framerate: FPS,
          latencyMode: 'quality',
          avc: { format: 'avc' }
        });
        if (audioEncoder) {
          audioEncoder.configure({
            codec: 'mp4a.40.2',
            sampleRate: audio.sampleRate,
            numberOfChannels: 1,
            bitrate: 128000
          });
        }
      } catch (e) {
        reject(e);
        return;
      }

      var frameCount = Math.ceil(DURATION * FPS);

      (async function () {
        try {
          if (audioEncoder) {
            var channels = audio.numberOfChannels;
            var sampleRate = audio.sampleRate;
            var totalSamples = Math.min(audio.length, Math.round(DURATION * sampleRate));
            var mono = new Float32Array(totalSamples);
            for (var ch = 0; ch < channels; ch++) {
              var cd = audio.getChannelData(ch);
              for (var s = 0; s < totalSamples; s++) mono[s] += cd[s] / channels;
            }
            var chunkSize = 24000;
            for (var off = 0; off < totalSamples; off += chunkSize) {
              if (failure) throw failure;
              var size = Math.min(chunkSize, totalSamples - off);
              var data = new Float32Array(size);
              data.set(mono.subarray(off, off + size));
              var audioData = new AudioData({
                format: 'f32-planar',
                sampleRate: sampleRate,
                numberOfFrames: size,
                numberOfChannels: 1,
                timestamp: Math.round(off * 1000000 / sampleRate),
                data: data
              });
              audioEncoder.encode(audioData);
              audioData.close();
            }
          }

          for (var i = 0; i < frameCount; i++) {
            if (failure) throw failure;
            drawFrame(renderCtx, i / FPS, SS);
            ctx.drawImage(renderCanvas, 0, 0, W, H);
            var frame = new VideoFrame(canvas, {
              timestamp: Math.round(i * 1000000 / FPS),
              duration: Math.round(1000000 / FPS)
            });
            encoder.encode(frame, { keyFrame: i === 0 || i % (FPS * 2) === 0 });
            frame.close();
            if (encoder.encodeQueueSize > 6) {
              await new Promise(function (r) { setTimeout(r, 8); });
            }
            if (i % 10 === 0 && onProgress) onProgress(i / frameCount);
          }
          await encoder.flush();
          if (audioEncoder) await audioEncoder.flush();
          if (failure) throw failure;
          muxer.finalize();
          if (onProgress) onProgress(1);
          resolve(new Blob([target.buffer], { type: 'video/mp4' }));
        } catch (e) {
          try { encoder.close(); } catch (e2) {}
          if (audioEncoder) {
            try { audioEncoder.close(); } catch (e3) {}
          }
          reject(e);
        }
      })();
    });
  }

  function recordWithMediaRecorder(onProgress, audio) {
    return new Promise(function (resolve, reject) {
      if (!previewCanvas.captureStream || typeof MediaRecorder === 'undefined') {
        reject(new Error('unsupported'));
        return;
      }
      var types = [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4;codecs=avc1.42E01E',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm'
      ];
      var mime = '';
      for (var i = 0; i < types.length; i++) {
        try {
          if (MediaRecorder.isTypeSupported(types[i])) { mime = types[i]; break; }
        } catch (e) {}
      }
      if (!mime) {
        reject(new Error('mime'));
        return;
      }
      var stream = previewCanvas.captureStream(FPS);
      var audioCtx = null;
      var source = null;
      if (audio) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audioCtx = new AC();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          var destination = audioCtx.createMediaStreamDestination();
          source = audioCtx.createBufferSource();
          source.buffer = audio;
          source.connect(destination);
          var audioTracks = destination.stream.getAudioTracks();
          for (var a = 0; a < audioTracks.length; a++) stream.addTrack(audioTracks[a]);
        }
      }
      var recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8000000 });
      var chunks = [];
      var start = 0;
      var stopped = false;
      function stopAll() {
        if (stopped) return;
        stopped = true;
        try { if (source) source.stop(); } catch (e) {}
        try { if (audioCtx) audioCtx.close(); } catch (e) {}
        var tracks = stream.getTracks();
        for (var k = 0; k < tracks.length; k++) {
          try { tracks[k].stop(); } catch (e) {}
        }
      }
      recorder.ondataavailable = function (e) {
        if (e.data && e.data.size) chunks.push(e.data);
      };
      recorder.onerror = function () {
        stopAll();
        reject(new Error('record'));
      };
      recorder.onstop = function () {
        stopAll();
        if (!chunks.length) {
          reject(new Error('empty'));
          return;
        }
        resolve(new Blob(chunks, { type: mime.split(';')[0] || 'video/mp4' }));
      };
      recorder.start(250);
      if (source) {
        try { source.start(); } catch (e) {}
      }
      start = performance.now();
      function tick(now) {
        var t = (now - start) / 1000;
        if (t >= DURATION) {
          drawFrame(previewCtx, DURATION, previewScale);
          try { recorder.stop(); } catch (e) { reject(e); }
          return;
        }
        drawFrame(previewCtx, t, previewScale);
        if (onProgress) onProgress(t / DURATION);
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function createVideo() {
    if (busy) return Promise.resolve(lastBlob);
    busy = true;
    downloadBtn.disabled = true;
    shareBtn.disabled = true;
    setStatus('Готовим звук…');
    var progress = function (p) {
      setStatus('Создаём видео… ' + Math.round(p * 100) + '%');
    };
    var audioPromise = audioBuffer ? Promise.resolve(audioBuffer) : loadAudioBuffer(AUDIO_URL).then(function (decoded) {
      if (decoded) audioBuffer = decoded;
      return decoded;
    });
    return audioPromise.then(function (audio) {
      setStatus('Создаём видео… 0%');
      return supportsWebCodecs()
        ? encodeWithWebCodecs(progress, audio).catch(function () { return recordWithMediaRecorder(progress, audio); })
        : recordWithMediaRecorder(progress, audio);
    }).then(function (blob) {
      lastBlob = blob;
      busy = false;
      downloadBtn.disabled = false;
      shareBtn.disabled = false;
      setStatus('Видео готово · ' + Math.round(DURATION) + ' секунд · MP4' + (audioBuffer ? ' · со звуком' : ''));
      showResult(blob);
      return blob;
    }).catch(function (err) {
      busy = false;
      downloadBtn.disabled = false;
      shareBtn.disabled = false;
      setStatus('Не удалось создать видео: ' + (err && err.message ? err.message : 'ошибка'));
      throw err;
    });
  }

  function saveBlob(blob, name) {
    try {
      var url = URL.createObjectURL(blob);
      var link = document.createElement('a');
      link.download = name;
      link.href = url;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    } catch (e) {
      setStatus('Не удалось сохранить видео');
    }
  }

  var VIDEO_FILE = 'assets/video/yahya-reel.mp4';

  function saveStaticVideo() {
    try {
      var link = document.createElement('a');
      link.href = VIDEO_FILE;
      link.download = 'yahya-reel.mp4';
      link.rel = 'noopener';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (e) {
      setStatus('Не удалось сохранить видео');
    }
  }

  shareBtn.addEventListener('click', function () {
    setStatus('Готовим файл для отправки…');
    fetch(VIDEO_FILE).then(function (response) {
      if (!response.ok) throw new Error('file');
      return response.blob();
    }).then(function (blob) {
      var file = null;
      try { file = new File([blob], 'yahya-reel.mp4', { type: 'video/mp4' }); } catch (e) { file = null; }
      if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({
          files: [file],
          text: 'Дуа о знании. Яхья — мусульманский помощник. @yahya.namaz.app'
        });
      }
      saveStaticVideo();
    }).catch(function (err) {
      if (!err || err.name !== 'AbortError') saveStaticVideo();
    }).then(function () {
      idleStatus();
    }, function () {
      idleStatus();
    });
  });

  assets = null;
  var loopStarted = false;
  var resolveReady;
  var readyPromise = new Promise(function (resolve) { resolveReady = resolve; });
  var frameCanvas = null;
  var frameCtx = null;
  var superCanvas = null;
  var superCtx = null;

  function idleStatus() {
    setStatus(Math.round(DURATION) + ' секунд · MP4 · ' + (audioBuffer ? 'со звуком' : 'без звука'));
  }

  function frameDataUrl(t, quality) {
    if (!assets) return null;
    var SS = RENDER_SS;
    if (!superCanvas) {
      superCanvas = document.createElement('canvas');
      superCanvas.width = W * SS;
      superCanvas.height = H * SS;
      superCtx = superCanvas.getContext('2d');
      frameCanvas = document.createElement('canvas');
      frameCanvas.width = W;
      frameCanvas.height = H;
      frameCtx = frameCanvas.getContext('2d');
      frameCtx.imageSmoothingEnabled = true;
      frameCtx.imageSmoothingQuality = 'high';
    }
    drawFrame(superCtx, t, SS);
    frameCtx.drawImage(superCanvas, 0, 0, W, H);
    return frameCanvas.toDataURL('image/jpeg', quality || 0.96);
  }

  function startLoop() {
    if (loopStarted) return;
    loopStarted = true;
    var start = null;
    function loop(now) {
      if (start === null) start = now;
      var t = ((now - start) / 1000) % DURATION;
      drawFrame(previewCtx, t, previewScale);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  document.addEventListener('visibilitychange', function () {
    if (RENDER_MODE) return;
    if (!document.hidden && assets) startLoop();
  });

  window.__yahyaReel = {
    drawAt: function (t) {
      if (!assets) return;
      drawFrame(previewCtx, t, previewScale);
    },
    encode: createVideo,
    duration: DURATION,
    ready: readyPromise,
    frameDataUrl: frameDataUrl
  };

  Promise.all([
    loadImage('assets/logo.png'),
    loadAudioBuffer(AUDIO_URL)
  ]).then(function (loaded) {
    assets = { logo: loaded[0] };
    audioBuffer = loaded[1] || null;
    if (audioBuffer && isFinite(audioBuffer.duration) && audioBuffer.duration > 1) {
      DURATION = Math.max(6, Math.min(audioBuffer.duration, 45));
    }
    if (!bgCanvas) bgCanvas = buildBackground();
    idleStatus();
    if (!RENDER_MODE) {
      if (document.hidden) {
        drawFrame(previewCtx, 7, previewScale);
      } else {
        startLoop();
      }
    }
    window.__yahyaReel.duration = DURATION;
    if (resolveReady) resolveReady({ duration: DURATION });
  });
})();
