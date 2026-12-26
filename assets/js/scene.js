// Animated scenes, garlands and moving weather (snow, rain, petals, fireworks)
// for every page. The theme itself is chosen in theme.js.
(function () {
  'use strict';
  var T = window.SoulTheme;
  if (!T) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Drawing helpers. Scenes are 1440 x 720; text sits on the left, so the
  //    main subject stays right of x = 800 and the ground below y = 590. ──
  function at(x, y, s, inner, cls, style) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g' + (cls ? ' class="' + cls + '"' : '') + (style ? ' style="' + style + '"' : '') + '>' + inner + '</g></g>';
  }
  function p(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function line(d, stroke, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function c(x, y, r, fill, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function el(x, y, rx, ry, fill, extra) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function b(x, y, w, h, fill, r, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function times(n, fn) { var o = ''; for (var i = 0; i < n; i++) o += fn(i); return o; }
  function delay(s) { return ' style="animation-delay:' + -s + 's"'; }
  function rnd(i) { var v = Math.sin(i * 127.1 + 3.7) * 43758.5; return v - Math.floor(v); } // same picture every time
  function glow(x, y, r, col) { return c(x, y, r, col, ' opacity=".12"') + c(x, y, r * .72, col, ' opacity=".16"'); }

  function moon(x, y, r, col) { return glow(x, y, r * 1.9, col) + c(x, y, r, col) + c(x - r * .3, y - r * .2, r * .16, '#000', ' opacity=".07"') + c(x + r * .28, y + r * .3, r * .22, '#000', ' opacity=".07"'); }
  function crescent(x, y, r, col) { return glow(x, y, r * 1.9, col) + at(x, y, r, p('M.35-.94A1 1 0 1 0 .94 .35A.8 .8 0 1 1 .35-.94Z', col)); }
  function sun(x, y, r, col) { return glow(x, y, r * 2, col) + at(x, y, 1, times(12, function (i) { return b(-4, -r * 1.55, 8, r * .3, col, 4, ' transform="rotate(' + i * 30 + ')"'); }), 'sc-spin') + c(x, y, r, col); }
  function stars(n, col, ymax) { return times(n, function (i) { return c((rnd(i) * 2240 - 800).toFixed(0), (rnd(i + 90) * ymax).toFixed(0), (.8 + rnd(i + 40) * 1.6).toFixed(1), col, ' class="sc-tw"' + delay(rnd(i + 7) * 5)); }); }
  function cloud(x, y, s, col, o, d) { return at(x, y, s, '<g opacity="' + o + '">' + el(0, 0, 90, 34, col) + c(-34, -20, 34, col) + c(18, -34, 46, col) + c(58, -12, 28, col) + '</g>', 'sc-drift', 'animation-delay:' + -(d || 0) + 's'); }
  function pine(x, y, s, col, snow) {
    return at(x, y, s, b(-9, -26, 18, 28, '#5b3a26') + [[-24, 78, 100], [-84, 62, 84], [-138, 44, 70]].map(function (t) {
      return p('M0 ' + (t[0] - t[2]) + 'L' + t[1] + ' ' + t[0] + 'Q0 ' + (t[0] + 18) + '-' + t[1] + ' ' + t[0] + 'Z', col) + (snow ? p('M0 ' + (t[0] - t[2]) + 'L' + t[1] * .5 + ' ' + (t[0] - t[2] * .5) + 'Q' + t[1] * .2 + ' ' + (t[0] - t[2] * .38) + ' 0 ' + (t[0] - t[2] * .52) + 'Q-' + t[1] * .22 + ' ' + (t[0] - t[2] * .36) + '-' + t[1] * .5 + ' ' + (t[0] - t[2] * .5) + 'Z', '#fff') : '');
    }).join(''));
  }
  function palm(x, y, s, trunk, leaf, d) {
    var fr = [[-150, 20, -90, -70], [-125, 75, -95, -25], [-60, 105, -70, 10], [150, 20, 90, -70], [130, 78, 95, -25], [62, 108, 72, 12], [-20, -95, -45, -60], [90, -70, 60, -70], [-100, -45, -60, -75]];
    return at(x, y, s, p('M-11 0Q-4-150 24-300L36-298Q18-150 13 0Z', trunk) + '<g transform="translate(30 -300)"><g class="sc-sway" style="animation-delay:' + -(d || 0) + 's">' + fr.map(function (f) { return p('M0 0Q' + f[2] + ' ' + f[3] + ' ' + f[0] + ' ' + f[1] + 'Q' + f[2] * .55 + ' ' + (f[3] * .25 + 8) + ' 0 0Z', leaf); }).join('') + c(-8, 9, 9, '#8a5a2b') + c(9, 10, 9, '#a06a34') + '</g></g>');
  }
  function hill(d, col) { return p(d + 'V720H0Z', col) + b(-1600, +/^M0 (\d+)/.exec(d)[1], 1602, 160, col); } // runs on to the left on wide screens
  function star5(x, y, r, col, cls) { return at(x, y, r, p('M0-1L.24-.33L.95-.31L.38 .12L.59 .81L0 .4L-.59 .81L-.38 .12L-.95-.31L-.24-.33Z', col), cls); }
  function gift(x, y, w, h, col, rib) { return b(x, y - h, w, h, col, 4) + b(x + w / 2 - 5, y - h, 10, h, rib) + b(x - 4, y - h - 9, w + 8, 13, col, 3) + b(x + w / 2 - 5, y - h - 9, 10, 13, rib) + line('M' + (x + w / 2) + ' ' + (y - h - 9) + 'q-22-22-24-4t24 4q22-22 24-4t-24 4', rib, 5); }
  function water(y, col, shine) { return b(-1600, y, 3040, 720 - y, col) + times(16, function (i) { return b(700 + rnd(i) * 700, y + 14 + rnd(i + 30) * (690 - y), 40 + rnd(i + 60) * 90, 3, shine, 1.5, ' opacity=".5" class="sc-ripple"' + delay(rnd(i) * 6)); }); }

  // ── Characters and landmarks ──
  function santa(x, y, s) {
    return at(x, y, s,
      b(-42, -16, 38, 16, '#22242c', 7) + b(4, -16, 38, 16, '#22242c', 7) + b(-34, -34, 28, 24, '#c9252d') + b(6, -34, 28, 24, '#c9252d') +
      line('M-50-112Q-86-88-70-58', '#c9252d', 26) + c(-70, -50, 14, '#2f7d4f') +
      p('M-62-26Q-72-138 0-146Q72-138 62-26Z', '#dc2f37') + b(-9, -140, 18, 112, '#fff') + b(-66, -38, 132, 19, '#fff', 9) +
      b(-66, -84, 132, 17, '#22242c') + b(-15, -89, 30, 27, '#ffc93c', 5) + b(-7, -82, 14, 13, '#22242c', 2) +
      '<g class="sc-wave" style="transform-origin:46px -118px;transform-box:view-box">' + line('M48-116Q88-132 92-172', '#dc2f37', 26) + line('M82-176L102-172', '#fff', 14) + c(93, -193, 14, '#2f7d4f') + '</g>' +
      c(0, -172, 34, '#f7cba6') + p('M-37-176Q-46-112 0-102Q46-112 37-176Q18-152 0-158Q-18-152-37-176Z', '#fff') + el(-12, -157, 15, 7, '#fff', ' transform="rotate(-12 -12 -157)"') + el(12, -157, 15, 7, '#fff', ' transform="rotate(12 12 -157)"') +
      c(0, -165, 6.5, '#ec8f78') + c(-12, -176, 3.4, '#22242c') + c(12, -176, 3.4, '#22242c') + c(-22, -165, 5, '#f0a08a') + c(22, -165, 5, '#f0a08a') +
      p('M-36-190Q-16-262 60-214Q40-212 36-190Z', '#dc2f37') + c(60, -211, 11, '#fff') + b(-43, -203, 86, 20, '#fff', 10));
  }
  function deer(x, lead) {
    return at(x, 0, 1, line('M-14 8L-26 30M-8 10L-2 32M16 8L30 28M20 6L38 20', '#6d4527', 5) + el(2, 0, 28, 13, '#8a5a34') + p('M-22-4Q-30-22-38-26L-28-32Q-16-18-8-8Z', '#8a5a34') + el(-40, -31, 12, 7.5, '#8a5a34') + c(-51, -31, lead ? 5 : 3, lead ? '#ff4438' : '#22242c') + c(-41, -33, 1.6, '#22242c') + line('M-34-38Q-36-52-44-56M-35-46L-28-54M-31-37Q-26-48-20-52', '#c79a63', 3) + c(30, -6, 5, '#f3e3cf'));
  }
  function sleigh() {
    return '<g class="sc-fly">' + line('M-190-22L60-14', '#e7c07a', 2) + '<g class="sc-gallop">' + deer(-200, true) + '</g><g class="sc-gallop" style="animation-delay:-.2s">' + deer(-115) + '</g><g class="sc-gallop" style="animation-delay:-.4s">' + deer(-30) + '</g>' +
      line('M50 42H150Q172 40 164 22', '#ffd166', 5) + line('M74 28V42M128 28V42', '#ffd166', 4) + p('M52-22Q50 30 84 30H138Q166 26 164-34Q148-32 144-8H92Q72-6 66-26Z', '#dc2f37') + line('M52-22Q50 30 84 30H138Q166 26 164-34', '#ffd166', 3) +
      p('M118-8Q112-48 138-46Q164-44 154-8Z', '#a8743f') + p('M78-8Q76-44 96-44Q114-44 112-8Z', '#dc2f37') + c(94, -52, 11, '#f7cba6') + p('M82-54Q82-32 94-30Q106-32 105-54Q94-46 82-54Z', '#fff') + p('M83-58Q90-80 114-66Q106-64 105-58Z', '#dc2f37') + b(81, -62, 26, 6, '#fff', 3) + c(114, -65, 4, '#fff') + '</g>';
  }
  function xmasTree(x, y) {
    var cols = ['#ff4d4d', '#ffd23f', '#5cc8ff', '#ff8ad1', '#ffffff'], tiers = [[0, 178, 170], [-92, 146, 158], [-180, 112, 146], [-258, 78, 130]];
    var out = b(-20, -6, 40, 52, '#6b4226', 4) + el(0, 48, 160, 16, '#000', ' opacity=".14"');
    tiers.forEach(function (t, i) {
      var w = t[1], yy = t[0], h = t[2];
      out += p('M0 ' + (yy - h) + 'Q' + w * .38 + ' ' + (yy - h * .3) + ' ' + w + ' ' + yy + 'Q' + w * .75 + ' ' + (yy + 20) + ' ' + w * .5 + ' ' + (yy + 6) + 'Q' + w * .25 + ' ' + (yy + 28) + ' 0 ' + (yy + 10) + 'Q' + -w * .25 + ' ' + (yy + 28) + ' ' + -w * .5 + ' ' + (yy + 6) + 'Q' + -w * .75 + ' ' + (yy + 20) + ' ' + -w + ' ' + yy + 'Q' + -w * .38 + ' ' + (yy - h * .3) + ' 0 ' + (yy - h) + 'Z', i % 2 ? '#1f8a55' : '#187447');
      out += line('M' + -w * .62 + ' ' + (yy - h * .2) + 'Q0 ' + (yy + 14) + ' ' + w * .62 + ' ' + (yy - h * .2), '#ffd98a', 3, ' opacity=".8"');
      out += times(7 - i, function (n) { var k = (n + .5) / (7 - i) * 2 - 1, col = cols[(n + i) % 5], cx = (k * w * .62).toFixed(0), cy = (yy + 4 - k * k * h * .2 - 4).toFixed(0); return c(cx, cy, 13, col, ' opacity=".25" class="sc-tw"' + delay(n * .7 + i)) + c(cx, cy, 6, col, ' class="sc-tw"' + delay(n * .7 + i)); });
      if (i < 3) out += c(-w * .4, yy - 8, 11, '#e5383b') + c(w * .36, yy - 4, 11, '#ffc93c') + c(w * .06, yy - h * .42, 9, '#e9f3ff');
    });
    return at(x, y, 1, out + glow(0, -392, 70, '#ffe08a') + star5(0, -394, 30, '#ffd23f', 'sc-tw'));
  }
  function snowman(x, y, s) { return at(x, y, s, el(0, 4, 70, 10, '#000', ' opacity=".12"') + c(0, -44, 48, '#fff') + c(0, -112, 35, '#fff') + c(0, -166, 27, '#fff') + b(-28, -194, 56, 8, '#26324a', 4) + b(-18, -228, 36, 36, '#26324a', 4) + b(-18, -204, 36, 8, '#e5484d') + c(-9, -170, 3.5, '#26324a') + c(9, -170, 3.5, '#26324a') + p('M0-163L-30-156L0-154Z', '#ff9a3c') + b(-28, -146, 56, 13, '#e5484d', 6) + b(10, -142, 13, 36, '#e5484d', 5) + c(0, -116, 4, '#26324a') + c(0, -98, 4, '#26324a') + line('M-32-118L-78-146M-62-136L-70-156', '#7a5236', 5) + line('M32-118L78-150M62-139L74-160', '#7a5236', 5)); }
  function windows(x, y, w, h, col, seed) { var o = ''; for (var i = 0; i < Math.floor(w / 18); i++) for (var j = 0; j < Math.floor(h / 24); j++) if (rnd(seed + i * 9 + j * 31) > .45) o += b(x + 6 + i * 18, y + 10 + j * 24, 8, 11, col, 1, rnd(seed + i + j) > .7 ? ' class="sc-tw"' + delay(rnd(i + j * 3) * 6) : ' opacity=".75"'); return o; }
  function city(col, lit, from) { return times(from ? 20 : 34, function (i) { if (!from) i -= 14; var w = 46 + rnd(i + 5) * 44, h = 60 + rnd(i + 11) * 150, x = (from || 0) + i * 76; if (x < 720) h *= .45; return b(x, 640 - h, w, h, col) + windows(x, 640 - h, w, h, lit, i * 17); }); }
  function landmarks(country, col, lit) {
    if (country === 'GB') return at(1010, 640, 1, b(-26, -300, 52, 300, col) + p('M-32-300H32L22-330H-22Z', col) + p('M-22-330L0-400L22-330Z', col) + c(0, -272, 19, '#fff3cf') + line('M0-272V-285M0-272L9-268', '#333', 2.5) + times(5, function (i) { return b(-14 + (i % 2) * 18, -230 + i * 40, 9, 22, lit, 2); })) + at(1270, 500, 1, times(16, function (i) { return '<g transform="rotate(' + i * 22.5 + ')">' + b(-1, -128, 2, 128, col) + b(-6, -138, 12, 14, lit, 5) + '</g>'; }) + c(0, 0, 128, 'none', ' stroke="' + col + '" stroke-width="7"'), 'sc-spin') + line('M1270 500L1215 640M1270 500L1325 640', col, 9);
    if (country === 'AE') return at(1060, 640, .88, p('M-46 0V-120H-32V-220H-20V-310H-10V-390H-3L0-470L3-390H10V-310H20V-220H32V-120H46V0Z', col) + times(14, function (i) { return b(-6, -30 - i * 25, 12, 5, lit, 1, ' class="sc-tw"' + delay(i * .4)); })) + at(1300, 640, 1, p('M-50 0Q-46-190 34-240Q42-120 40 0Z', col) + line('M34-240V-275M34-120Q-20-110-46-40', col, 5) + times(6, function (i) { return b(-20 + i * 4, -50 - i * 26, 40 - i * 4, 5, lit, 2); }));
    if (country === 'IN') return palm(1010, 650, .85, col, col, 1) + palm(1370, 660, 1, col, col, 3) + fishingNet(1180, 650, 1.1, col);
    return '';
  }
  function fishingNet(x, y, s, col) { return at(x, y, s, line('M-90 0L-10-120L70 0M-10-120L-130-250M-10-120L60-262', col, 8) + '<g class="sc-bob">' + line('M-130-250L60-262M-130-250Q-40-150 60-262M-130-250Q-60-200-20-190M60-262Q10-200-20-190', col, 3) + line('M-100-232L36-242M-76-212L18-220M-52-198L2-204', col, 1.6) + '</g>' + line('M-10-120L110-40', col, 6)); }
  function houseboat(x, y, s) { return at(x, y, s, p('M-190-8Q-226-22-236-58Q-200-30-150-30H150Q200-30 236-62Q226-20 190-6Q170 22 0 22T-190-8Z', '#4a2c1a') + b(-140, -88, 270, 60, '#8d5a2f') + times(6, function (i) { return b(-126 + i * 44, -78, 30, 36, i % 2 ? '#ffdf9e' : '#ffd07a', 4); }) + p('M-164-84Q-150-150-70-152Q-40-190 20-186Q80-184 96-150Q146-146 154-84Q0-104-164-84Z', '#c99a55') + line('M-150-96Q0-116 140-96M-128-120Q0-138 118-120M-78-148Q10-160 96-146', '#a87a3c', 3) + el(0, 26, 200, 8, '#000', ' opacity=".18"'), 'sc-bob'); }
  function snakeBoat(x, y, s) { return at(x, y, s, p('M-290-4Q-330-20-350-110Q-300-40-240-22H250Q310-24 340-60Q322 4 250 16H-230Q-270 16-290-4Z', '#3b1d10') + line('M-240-22H250', '#ffc93c', 4) + times(9, function (i) { var X = -210 + i * 50; return b(X - 8, -54, 17, 34, i % 2 ? '#fff' : '#ffc93c', 7) + c(X, -63, 9, '#7a4a2c') + '<g class="sc-row" style="animation-delay:' + -i * .08 + 's">' + line('M' + X + '-44L' + (X + 28) + ' 26', '#c98b4a', 4) + '</g>'; }), 'sc-bob'); }
  function pumpkin(x, y, s, d) { return at(x, y, s, el(0, 2, 80, 9, '#000', ' opacity=".25"') + el(-34, -44, 34, 44, '#e06a12') + el(34, -44, 34, 44, '#e06a12') + el(0, -46, 36, 48, '#ff8a2b') + b(-6, -108, 13, 22, '#4c7a34', 4) + '<g class="sc-flick"' + delay(d) + '>' + p('M-38-58L-14-58L-26-78ZM14-58L38-58L26-78ZM-44-36Q0 4 44-36L28-34L20-24L10-32L0-22L-10-32L-20-24L-28-34Z', '#ffe27a') + '</g>'); }
  function bat(x, y, s, d) { return at(x, y, s, p('M0 0Q-10-14-22-10Q-50-30-70-8Q-52-12-46 6Q-32-4-24 10Q-10 4 0 16Q10 4 24 10Q32-4 46 6Q52-12 70-8Q50-30 22-10Q10-14 0 0Z', '#120820'), 'sc-bat', 'animation-delay:' + -d + 's'); }
  function flame(x, y, s, d, o, i) { return at(x, y, s, p('M0 0C-22-2-24-30-8-48C-4-56 0-64 0-76C16-56 24-40 20-20C18-6 10 0 0 0Z', o || '#ff9a2b') + p('M0-4C-11-6-11-22-2-34C8-24 11-8 0-4Z', i || '#fff0a8'), 'sc-flick', 'animation-delay:' + -d + 's'); }
  function diya(x, y, s, d) { return at(x, y, s, glow(0, -40, 70, '#ffb636') + el(0, 4, 56, 7, '#000', ' opacity=".25"')) + flame(x, y - 18 * s, s * .7, d) + at(x, y, s, p('M-50-22Q0-8 50-22Q42 4 0 4T-50-22Z', '#c2542d') + el(0, -22, 50, 7, '#8a3218') + times(5, function (i) { return c(-28 + i * 14, -9 + (i % 2 ? 0 : -1), 3, '#ffd166'); })); }
  function lantern(x, len, s, col, lit, d) { return '<g transform="translate(' + x + ' 0)">' + line('M0-400V1', col, 2) + '<g class="sc-swing" style="animation-delay:' + -d + 's">' + line('M0 0V' + len, col, 2) + at(0, len, s, glow(0, 52, 60, lit) + p('M-16 14Q0-16 16 14Z', col) + p('M-22 16H22L32 60L18 96H-18L-32 60Z', col) + p('M-14 24H14L21 60L12 88H-12L-21 60Z', lit, ' class="sc-flick"') + line('M0 24V88M-21 60H21', col, 2.5) + b(-14, 96, 28, 7, col, 2) + line('M0 103V124', col, 2.5)) + '</g></g>'; }
  function paperLantern(x, len, s, d) { return '<g transform="translate(' + x + ' 0)">' + line('M0-400V1', '#ffd166', 2) + '<g class="sc-swing" style="animation-delay:' + -d + 's">' + line('M0 0V' + len, '#ffd166', 2) + at(0, len, s, glow(0, 48, 90, '#ff8a5c') + el(0, 48, 62, 46, '#ef3b3b') + el(0, 48, 36, 46, '#ff5b4d') + el(0, 48, 12, 46, '#ff8066') + b(-24, -4, 48, 10, '#ffd166', 3) + b(-24, 90, 48, 10, '#ffd166', 3) + line('M-10 100V142M0 100V150M10 100V142', '#ffd166', 3)) + '</g></g>'; }
  function mosque(x, y, s, col, lit) { return at(x, y, s, b(-150, -110, 300, 110, col) + p('M-84-110Q-104-190 0-240Q104-190 84-110Z', col) + line('M0-240V-272', col, 5) + at(0, -284, 12, p('M.35-.94A1 1 0 1 0 .94 .35A.8 .8 0 1 1 .35-.94Z', lit)) + [-190, 190].map(function (X) { return b(X - 15, -260, 30, 260, col) + b(X - 22, -200, 44, 9, col) + p('M' + (X - 18) + '-260Q' + X + '-312 ' + (X + 18) + '-260Z', col) + b(X - 5, -245, 10, 24, lit, 5); }).join('') + [-100, 0, 100].map(function (X) { return p('M' + (X - 24) + ' 0V-46Q' + X + '-92 ' + (X + 24) + '-46V0Z', lit, ' class="sc-flick"' + delay(X / 50 + 3)); }).join('')); }
  function camel(x, y, s, col) { return at(x, y, s, line('M-34-40L-38 0M-22-40L-20 0M26-40L22 0M38-40L42 0', col, 7) + p('M-46-52Q-44-76-26-80Q-14-108 0-82Q14-108 26-80Q46-78 46-50Q30-32-34-36Q-46-40-46-52Z', col) + p('M-42-52Q-66-50-66-92L-84-90Q-90-98-78-104Q-60-108-56-96Q-54-68-34-70Z', col) + line('M46-58Q54-46 50-32', col, 3)); }
  function poppy(x, y, s, d) { return at(x, y, s, line('M0 0Q6-50 0-96', '#5c7a4a', 5) + p('M0-30Q26-54 40-46Q28-28 2-22Z', '#5c7a4a') + '<g transform="translate(0 -104)">' + c(-16, -6, 22, '#c4262e') + c(16, -6, 22, '#c4262e') + c(0, -18, 22, '#dd3a40') + c(0, 6, 22, '#dd3a40') + c(0, -4, 10, '#1a1518') + '</g>', 'sc-sway', 'animation-delay:' + -d + 's'); }
  function roundTree(x, y, s, cols) { return at(x, y, s, p('M-14 0Q-8-80-6-150H8Q8-80 18 0Z', '#5f3d2a') + line('M0-110L-44-170M2-100L46-160', '#5f3d2a', 9) + '<g class="sc-sway">' + c(-62, -200, 58, cols[0]) + c(60, -196, 60, cols[1]) + c(0, -250, 76, cols[2]) + c(-24, -190, 50, cols[1]) + c(30, -220, 46, cols[0]) + '</g>'); }
  function bunting(y, cols) { return '<g class="sc-bob">' + line('M640 ' + y + 'Q1040 ' + (y + 130) + ' 1440 ' + (y - 10), '#fff', 2) + times(18, function (i) { var k = (i + .5) / 18, x = 640 + 800 * k, yy = y + 260 * k * (1 - k) - 10 * k * k; return p('M' + (x - 17) + ' ' + yy + 'h34l-17 40Z', cols[i % cols.length]); }) + '</g>'; }
  function pookalam(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ' ' + s * .34 + ')">' + [['#fff4cf', 200, 28], ['#ff8a1f', 172, 24], ['#ffd23f', 142, 20], ['#c81e4a', 112, 18], ['#ffffff', 82, 14], ['#ff8a1f', 54, 10]].map(function (r) { return c(0, 0, r[1] - 10, r[0]) + times(r[2], function (i) { var a = i / r[2] * 6.283; return c((Math.cos(a) * (r[1] - 10)).toFixed(0), (Math.sin(a) * (r[1] - 10)).toFixed(0), r[1] * .115, r[0]); }); }).join('') + c(0, 0, 24, '#2f8f4e') + '</g>'; }

  // ── A garland across the top of every hero, closing section and the footer ──
  // Each piece hangs from 0,0 and is about 24 units tall. [shape, colours]
  var PIECE = {
    bulb: function (k) { return b(-3, 0, 6, 6, '#1b2433', 1) + p('M-3 5Q-10 13 0 25Q10 13 3 5Z', k, ' class="sc-tw"'); },
    flag: function (k) { return p('M-15 0H15L0 26Z', k); },
    icicle: function (k, i) { return p('M-9 0H9L0 ' + (16 + rnd(i) * 22) + 'Z', k); },
    drop: function (k) { return line('M0 0V7', k, 1.5) + p('M0 6Q-10 20 0 26Q10 20 0 6Z', k); },
    leaf: function (k, i) { return p('M0 0Q-13 13 0 30Q13 13 0 0Z', k, ' transform="rotate(' + (rnd(i) * 50 - 25).toFixed(0) + ')"') + line('M0 0V20', '#00000040', 1.2); },
    flower: function (k) { return [0, 72, 144, 216, 288].map(function (a) { return '<ellipse cx="0" cy="-7" rx="5.5" ry="7.5" fill="' + k + '" transform="translate(0 13) rotate(' + a + ')"/>'; }).join('') + c(0, 13, 4, '#d98a1c'); },
    marigold: function (k) { return c(0, 9, 11, k) + c(0, 9, 7, '#00000022') + c(0, 9, 3.5, k); },
    star: function (k) { return line('M0 0V8', k, 1.5) + star5(0, 18, 11, k); },
    moon: function (k, i) { return line('M0 0V8', k, 1.5) + (i % 2 ? star5(0, 18, 9, k) : at(0, 19, 11, p('M.35-.94A1 1 0 1 0 .94 .35A.8 .8 0 1 1 .35-.94Z', k))); },
    lamp: function (k) { return line('M0 0V6', k, 1.5) + p('M-8 9H8L10 18L6 28H-6L-10 18Z', k, ' class="sc-tw"') + p('M-5 9Q0 0 5 9Z', k); },
    lantern: function (k) { return line('M0 0V5M0 26V34', '#ffd166', 1.5) + el(0, 16, 14, 10.5, k) + b(-6, 4, 12, 3, '#ffd166') + b(-6, 25, 12, 3, '#ffd166'); },
    heart: function (k) { return p('M0 28C-20 14-15 1-6 3Q-1 4 0 9Q1 4 6 3C15 1 20 14 0 28Z', k); },
    bat: function (k, i) { return i % 2 ? at(0, 12, .28, p('M0 0Q-10-14-22-10Q-50-30-70-8Q-52-12-46 6Q-32-4-24 10Q-10 4 0 16Q10 4 24 10Q32-4 46 6Q52-12 70-8Q50-30 22-10Q10-14 0 0Z', '#0b0514')) : el(0, 14, 11, 9, k) + b(-1.5, 1, 3, 6, '#6aa04a'); }
  };
  var TRIM = { xmas: 'bulb', festive: 'star', newyear: 'flag', winter: 'icicle', monsoon: 'drop', kerala: 'leaf', autumn: 'leaf', thanksgiving: 'leaf', earth: 'leaf', 'st-patrick': 'leaf', spring: 'flower', summer: 'flag', dunes: 'lamp', onam: 'marigold', vishu: 'marigold', diwali: 'lamp', holi: 'flag', ramadan: 'moon', eid: 'moon', lunar: 'lantern', halloween: 'bat', bonfire: 'star', valentine: 'heart', national: 'flag', football: 'flag' };
  function garland() {
    var kind = TRIM[T.theme], k = T.colors, cols = [k.a, k.b, k.c];
    if (!kind) return '';
    if (kind === 'marigold') cols = ['#ffc21f', '#ff8a1f', '#ffe27a'];
    if (T.theme === 'xmas') cols = ['#ff5f5f', '#ffcf5c', '#62d48f', '#7cc7ff'];
    var gap = kind === 'marigold' ? 20 : 40, flat = kind === 'icicle';
    function y(x) { var q = (x % 240) / 240; return flat ? 0 : 3 + 72 * q * (1 - q); }
    return '<svg width="3840" height="62" viewBox="0 0 3840 62" focusable="false">' +
      (flat ? '' : line('M0 3' + times(16, function () { return 'q120 36 240 0'; }), kind === 'marigold' ? '#5f8f3a' : k.c, 1.6, ' opacity=".7"')) +
      times(Math.floor(3840 / gap), function (i) { var x = (i + .5) * gap; return '<g transform="translate(' + x + ' ' + y(x).toFixed(1) + ')">' + PIECE[kind](cols[i % cols.length], i) + '</g>'; }) + '</svg>';
  }

  // ── The scenes ──
  var year = T.year;
  var SCENE = {
    xmas: function () { return stars(60, '#fff', 480) + moon(1010, 150, 62, '#fff4d6') + sleigh() + hill('M0 610Q360 560 760 606T1440 560', '#a9c6ea') + pine(866, 606, .55, '#2c6b5c', 1) + pine(1400, 590, 1.1, '#256052', 1) + hill('M0 660Q420 606 860 640T1440 616', '#dceafb') + xmasTree(1080, 600) + gift(930, 668, 70, 54, '#e5383b', '#ffd23f') + gift(1010, 680, 54, 74, '#3a7bd5', '#fff') + gift(1130, 676, 84, 48, '#7b3fb5', '#ffd23f') + santa(1300, 668, 1.02) + hill('M0 690Q500 660 940 676T1440 684', '#fff'); },
    festive: function () { return stars(80, '#fff', 520) + moon(1180, 170, 58, '#fff4d6') + hill('M0 620Q400 570 800 610T1440 560', '#5b74b8') + pine(860, 610, .9, '#2b3f7c', 1) + pine(1000, 602, 1.3, '#25386f', 1) + pine(1350, 590, 1.5, '#25386f', 1) + pine(1220, 596, 1, '#2b3f7c', 1) + hill('M0 664Q420 616 860 646T1440 622', '#e3ebff') + lantern(840, 90, .9, '#ffd27a', '#fff0b8', 1) + lantern(1330, 60, 1, '#ffd27a', '#fff0b8', 2.4); },
    newyear: function () { return stars(50, '#fff', 400) + '<text x="1100" y="188" text-anchor="middle" class="sc-year">' + year + '</text>' + city('#1b1750', '#ffd98a') + landmarks(T.country, '#0e0b33', '#ffe3a1') + b(-1600, 640, 3040, 80, '#0b0929') + times(26, function (i) { return b(rnd(i) * 1400, 650 + rnd(i + 9) * 60, 20 + rnd(i + 4) * 60, 3, ['#ffd166', '#ff7fae', '#7fe0ff'][i % 3], 1.5, ' opacity=".6" class="sc-ripple"' + delay(rnd(i) * 6)); }); },
    winter: function () { return cloud(900, 120, 1.1, '#fff', .16, 10) + cloud(1300, 190, .9, '#fff', .12, 40) + p('M620 620L860 330L960 440L1110 250L1440 620Z', '#5b8bb5') + p('M860 330L804 398L850 384L876 408L906 380ZM1110 250L1034 346L1080 330L1116 368L1150 334L1196 350Z', '#fff') + hill('M0 620Q380 580 780 612T1440 570', '#bcd7ee') + pine(880, 616, .7, '#2a5d74', 1) + pine(965, 614, 1.05, '#235167', 1) + pine(1390, 600, 1.4, '#235167', 1) + at(1040, 622, 1, b(-62, -78, 124, 80, '#8a4b32') + p('M-84-74L0-146L84-74Z', '#fff') + b(-12, -40, 26, 42, '#4d2719') + b(-46, -56, 24, 24, '#ffd67a', 2) + b(26, -56, 24, 24, '#ffd67a', 2) + b(30, -140, 18, 40, '#6d3a27') + times(3, function (i) { return c(40, -156, 10, '#fff', ' class="sc-smoke"' + delay(i * 1.6)); })) + hill('M0 666Q420 620 860 648T1440 630', '#eef6fd') + snowman(1230, 668, 1); },
    summer: function () { return sun(1190, 190, 74, '#ffd23f') + cloud(860, 130, .9, '#fff', .85, 6) + cloud(1350, 280, .8, '#fff', .8, 30) + water(560, '#0a6aa8', '#8fdcff') + at(930, 590, 1, p('M-60-10H64L44 18H-40Z', '#fff') + p('M0-16V-170L72-26Z', '#ff8a5c') + p('M-8-22V-140L-58-26Z', '#fff'), 'sc-bob') + p('M780 720Q1000 610 1440 612V720Z', '#f6d694') + palm(1330, 660, 1.05, '#8a5a34', '#2f9e5c', 1) + palm(1230, 676, .8, '#7a4e2c', '#268a4e', 3) + at(1080, 684, 1, line('M0 0L14-108', '#fff', 5) + p('M-60-92Q14-164 88-84Q14-108-60-92Z', '#ff5c5c') + p('M-14-101Q14-140 40-97Q14-108-14-101Z', '#fff')); },
    autumn: function () { return sun(1010, 210, 56, '#ffb45e') + cloud(1290, 140, .9, '#ffd9b0', .3, 12) + hill('M0 610Q380 560 780 600T1440 540', '#a4501f') + roundTree(925, 616, .6, ['#e2583e', '#f08a3a', '#ffb24a']) + roundTree(1030, 612, .45, ['#ffb24a', '#e2583e', '#f08a3a']) + hill('M0 664Q420 612 860 640T1440 606', '#7f3a14') + roundTree(1270, 660, 1.55, ['#f08a3a', '#d9432f', '#ffab4a']) + times(16, function (i) { return el(820 + rnd(i) * 600, 664 + rnd(i + 5) * 46, 11, 5, ['#ffab4a', '#e2583e', '#f6c65b'][i % 3], ' transform="rotate(' + rnd(i) * 60 + ' ' + (820 + rnd(i) * 600) + ' 680)"'); }) + at(1090, 676, .8, b(-70, -40, 140, 9, '#c98b56', 3) + b(-70, -62, 140, 9, '#c98b56', 3) + b(-56, -32, 9, 32, '#55301c') + b(47, -32, 9, 32, '#55301c')); },
    spring: function () { return sun(980, 190, 58, '#ffe08a') + cloud(1260, 150, 1, '#fff', .3, 20) + hill('M0 616Q380 570 780 606T1440 560', '#5f9e5a') + roundTree(1230, 640, 1.6, ['#ffb3cf', '#ff94bd', '#ffd0e2']) + roundTree(935, 616, .55, ['#ff94bd', '#ffd0e2', '#ffb3cf']) + hill('M0 666Q420 620 860 646T1440 622', '#3f7f49') + times(24, function (i) { var x = 640 + rnd(i) * 790, y = 676 + rnd(i + 8) * 34; return line('M' + x + ' ' + y + 'v-20', '#a6dd8c', 3) + c(x, y - 24, 8, ['#ffe08a', '#ff94bd', '#fff'][i % 3]) + c(x, y - 24, 3, '#e08a2f'); }); },
    monsoon: function () { return '<rect class="sc-flash" x="-1600" width="3040" height="720" fill="#dffcff"/>' + cloud(820, 100, 1.5, '#9cc4c8', .55, 5) + cloud(1110, 70, 1.9, '#b7d6d8', .6, 25) + cloud(1380, 120, 1.5, '#8fb7bc', .6, 45) + hill('M0 600Q420 560 800 590T1440 540', '#145a52') + palm(1390, 600, .95, '#17413c', '#1f7a5c', 2) + palm(925, 596, .66, '#17413c', '#1f7a5c', 4) + palm(995, 598, .5, '#17413c', '#28906c', 1) + water(596, '#1b6e78', '#a4e8ec') + houseboat(1150, 650, .95); },
    kerala: function () { return sun(1120, 330, 88, '#ffcb52') + cloud(880, 150, .9, '#ffe9b0', .28, 15) + hill('M0 590Q420 550 800 580T1440 520', '#1c5c2e') + palm(905, 594, .72, '#2b2a17', '#2f8f45', 1) + palm(975, 598, .52, '#2b2a17', '#3aa353', 3) + palm(1400, 600, 1.15, '#2b2a17', '#2f8f45', 2) + palm(1310, 596, .8, '#2b2a17', '#3aa353', 5) + water(592, '#176a5c', '#ffdf8a') + houseboat(1110, 652, 1); },
    dunes: function () { return sun(980, 240, 66, '#ffd08a') + city('#6d3520', '#ffd9a0', 640) + landmarks('AE', '#54261a', '#ffd9a0') + hill('M0 640Q300 580 640 618Q900 648 1130 590T1440 600', '#c4743d') + camel(860, 640, .9, '#5a2a18') + camel(960, 636, .8, '#5a2a18') + hill('M0 690Q380 610 760 664Q1080 706 1440 636', '#e39a58') + palm(1370, 690, .8, '#5a2f18', '#4f7d3a', 2); },
    onam: function () { return sun(1150, 270, 80, '#ffc93c') + hill('M0 570Q420 536 800 560T1440 500', '#5e7a1e') + palm(850, 572, .8, '#4a2412', '#3f8f3a', 1) + palm(1395, 580, 1.05, '#4a2412', '#3f8f3a', 3) + palm(1290, 572, .7, '#4a2412', '#56a344', 5) + water(566, '#1f7a78', '#ffe09a') + snakeBoat(1100, 620, .8) + p('M620 720Q1000 640 1440 668V720Z', '#8a3a10') + pookalam(1080, 694, .72); },
    diwali: function () { return stars(50, '#ffe9a8', 420) + lantern(820, 80, .9, '#ffb636', '#fff0a8', 1) + lantern(1010, 40, .75, '#ff7f56', '#ffe27a', 2) + lantern(1360, 90, 1, '#ffb636', '#fff0a8', 3) + city('#2a0a30', '#ffcf6b', 830) + b(-1600, 636, 3040, 84, '#1f0724') + times(9, function (i) { return diya(690 + i * 88, 668 + (i % 2) * 26, i % 2 ? 1 : .78, i * .37); }); },
    vishu: function () { return sun(1130, 330, 90, '#ffe27a') + times(9, function (i) { var x = 760 + i * 82, n = 7 + Math.round(rnd(i) * 6); return '<g transform="translate(' + x + ' 0)">' + line('M0-400V1', '#6d8f2f', 3) + '<g class="sc-swing" style="animation-delay:' + -i * .7 + 's">' + line('M0 0V' + n * 24, '#6d8f2f', 3) + times(n, function (k) { return c((k % 2 ? 11 : -11) * (1.2 - k / n * .7), 18 + k * 23, 14 - k * .5, k % 3 ? '#ffd43b' : '#ffe98a') + c((k % 2 ? 11 : -11) * (1.2 - k / n * .7), 18 + k * 23, 4, '#e09a10'); }) + '</g></g>'; }) + hill('M0 650Q500 606 900 634T1440 610', '#4f7d22') + at(1110, 672, 1, el(0, 6, 160, 16, '#000', ' opacity=".2"') + p('M-130-34Q0-14 130-34Q110 6 0 6T-130-34Z', '#d9982b') + el(0, -34, 130, 17, '#a8701a') + c(-66, -58, 28, '#ffc13b') + c(-16, -66, 32, '#7dbb42') + c(40, -58, 26, '#ff8a3c') + el(82, -52, 26, 17, '#ffe27a') + c(8, -96, 18, '#ffd43b')) + at(1310, 672, 1, p('M-46 0Q0-20 46 0ZM-7-6V-150H7V-6Z', '#d9982b') + p('M-40-150Q0-124 40-150Z', '#d9982b')) + flame(1282, 516, .5, .3) + flame(1310, 512, .62, .8) + flame(1338, 516, .5, 1.3); },
    ramadan: function () { return stars(80, '#fdf3d0', 480) + crescent(1120, 170, 74, '#ffe6a3') + lantern(870, 110, .9, '#e0b552', '#fff0b8', 1) + lantern(975, 50, .7, '#e0b552', '#fff0b8', 2) + lantern(1370, 150, 1.1, '#e0b552', '#fff0b8', 3) + hill('M0 640Q500 600 900 630T1440 610', '#0b2340') + mosque(1130, 640, 1.05, '#081a31', '#ffd98a') + hill('M0 690Q500 640 900 664T1440 650', '#061427'); },
    eid: function () { return stars(50, '#fffbe8', 400) + crescent(1040, 160, 66, '#ffe9a0') + bunting(60, ['#f7cf62', '#a9ecd0', '#fff', '#ff9f6b']) + hill('M0 640Q500 600 900 630T1440 610', '#0a3d37') + mosque(1150, 640, 1.1, '#fff3d0', '#e0a53a') + hill('M0 690Q500 640 900 664T1440 650', '#072f2a') + lantern(790, 150, .9, '#f7cf62', '#fff6cf', 1) + lantern(1400, 170, 1, '#f7cf62', '#fff6cf', 3); },
    lunar: function () { return moon(1130, 220, 78, '#ffe9b8') + city('#560a16', '#ffcf7a', 830) + b(-1600, 636, 3040, 84, '#45070f') + paperLantern(780, 120, .8, 1) + paperLantern(920, 50, 1, 2) + paperLantern(1240, 90, 1.1, 3) + paperLantern(1390, 180, .85, 4); },
    halloween: function () { return stars(40, '#e8d8ff', 380) + moon(1130, 220, 120, '#ffd58a') + bat(980, 170, .8, 0) + bat(1240, 130, 1, 1.4) + bat(1340, 260, .6, .7) + hill('M0 620Q420 560 820 600T1440 520', '#2a1445') + at(1160, 592, 1, b(-90, -120, 180, 124, '#150829') + p('M-106-116L-40-196L26-116ZM10-116V-210L50-262L90-210V-116Z', '#150829') + b(30, -200, 36, 90, '#150829') + b(-66, -90, 26, 34, '#ffb53f', 3, ' class="sc-flick"') + b(36, -196, 24, 32, '#ffb53f', 10, ' class="sc-flick"') + p('M-16 4V-46Q2-66 20-46V4Z', '#ffb53f')) + line('M860 610Q850 520 880 440M868 540L820 480M872 510L930 460M880 440L850 400M880 440L914 396', '#150829', 11) + hill('M0 676Q420 620 860 648T1440 616', '#180a2c') + pumpkin(900, 694, .9, 0) + pumpkin(1040, 704, 1.15, 1) + pumpkin(1330, 690, 1, 2); },
    bonfire: function () { return stars(50, '#fff', 380) + hill('M0 630Q420 590 820 616T1440 580', '#120d22') + glow(1110, 600, 260, '#ff8a2b') + line('M1010 668L1200 610M1210 668L1020 612M1110 674L1110 580', '#5a3420', 26) + flame(1060, 640, 2.2, 0, '#ff5a2b', '#ffb03a') + flame(1165, 640, 2.3, .5, '#ff5a2b', '#ffb03a') + flame(1112, 644, 3.4, .9, '#ff8a2b', '#ffe27a') + hill('M0 700Q500 660 900 676T1440 664', '#0a0716') + [820, 880, 1330, 1390].map(function (x, i) { return c(x, 588 + i % 2 * 12, 15, '#070510') + p('M' + (x - 22) + ' 680Q' + (x - 24) + ' 606 ' + x + ' 604Q' + (x + 24) + ' 606 ' + (x + 22) + ' 680Z', '#070510'); }).join(''); },
    remembrance: function () { return hill('M0 610Q420 570 820 596T1440 560', '#34363a') + hill('M0 660Q420 610 860 634T1440 606', '#2a2c2f') + times(26, function (i) { return poppy(640 + i * 31 + rnd(i) * 14, 712 - rnd(i + 3) * 60, .55 + rnd(i + 6) * .55, rnd(i) * 5); }); },
    valentine: function () { return [[900, 230, 60, 0], [1050, 330, 95, 2], [1220, 200, 125, 1], [1360, 360, 70, 3]].map(function (h, i) { return '<g transform="translate(' + h[0] + ' ' + h[1] + ')"><g class="sc-bob" style="animation-delay:' + -h[3] + 's">' + line('M0 ' + h[2] * .1 + 'Q-20 ' + h[2] * 1.4 + ' 8 ' + (560 - h[1]), '#ffd9e2', 2) + '<g transform="scale(' + h[2] + ')">' + p('M0 .1C-.3-.2-1-.55-.9-1.15C-.8-1.62-.2-1.6 0-1.15C.2-1.6 .8-1.62 .9-1.15C1-.55 .3-.2 0 .1Z', ['#ff6f8f', '#ff9fb8', '#ff4d74', '#ffc2d0'][i]) + '</g></g></g>'; }).join('') + hill('M0 640Q420 590 860 624T1440 590', '#7a1a42') + hill('M0 690Q420 640 860 666T1440 640', '#4a0c27'); },
    'st-patrick': function () { return ['#ff6b6b', '#ffb347', '#ffe66d', '#6bd47a', '#5ab8ff', '#a78bfa'].map(function (k, i) { return '<path d="M' + (810 + i * 18) + ' 640A' + (285 - i * 18) + ' ' + (330 - i * 18) + ' 0 0 1 ' + (1380 - i * 18) + ' 640" fill="none" stroke="' + k + '" stroke-width="19" opacity=".85"/>'; }).join('') + cloud(1340, 190, .8, '#fff', .8, 20) + hill('M0 610Q420 560 820 596T1440 550', '#2c9a4c') + hill('M0 660Q420 606 860 636T1440 606', '#1e7a3a') + at(1320, 676, 1, p('M-66-84H66Q92 0 0 0T-66-84Z', '#22242c') + b(-76, -98, 152, 18, '#22242c', 9) + times(11, function (i) { return c(-56 + i * 11, -102 - (i % 3) * 12, 14, i % 2 ? '#ffc93c' : '#ffdf70'); })) + times(12, function (i) { return at(700 + i * 50, 700 - rnd(i) * 26, .5 + rnd(i + 2) * .4, line('M0 0Q4-20 0-40', '#8fe07a', 5) + [0, 120, 240].map(function (a) { return '<path d="M0 0C-8-10-26-18-22-32C-18-44-4-42 0-32C4-42 18-44 22-32C26-18 8-10 0 0Z" fill="#8fe07a" transform="translate(0 -42) rotate(' + a + ')"/>'; }).join('')); }); },
    holi: function () { return [['#ff4fa0', 900, 300, 130], ['#ffd43b', 1130, 200, 160], ['#3ddbd9', 1330, 340, 140], ['#7ee05a', 1070, 440, 120], ['#ff8a3c', 1270, 480, 110]].map(function (k, i) { return '<g class="sc-puff" style="animation-delay:' + -i * 1.3 + 's">' + times(9, function (n) { var a = n / 9 * 6.283; return c((k[1] + Math.cos(a) * k[3] * .55).toFixed(0), (k[2] + Math.sin(a) * k[3] * .5).toFixed(0), k[3] * (.32 + rnd(n + i) * .2), k[0], ' opacity=".6"'); }) + c(k[1], k[2], k[3] * .55, k[0], ' opacity=".9"') + '</g>'; }).join('') + b(-1600, 660, 3040, 60, '#2a0f50') + [['#ff4fa0', 860], ['#ffd43b', 1000], ['#3ddbd9', 1140], ['#7ee05a', 1280], ['#ff8a3c', 1400]].map(function (k) { return at(k[1], 690, 1, p('M-46-34Q0-116 46-34Z', k[0]) + p('M-54-36H54Q46 6 0 6T-54-36Z', '#d9a35a')); }).join(''); },
    thanksgiving: function () { return SCENE.autumn() + pumpkin(900, 704, .8, 0).replace(/<g class="sc-flick".*?<\/g>/, '') + pumpkin(990, 710, .6, 0).replace(/<g class="sc-flick".*?<\/g>/, ''); },
    national: function () { var k = T.colors; return bunting(50, [k.a, k.b, k.c]) + city(k.bg, k.a, 0) + landmarks(T.country, k.bg, k.a) + b(-1600, 638, 3040, 82, k.bg); },
    earth: function () { return stars(40, '#fff', 420) + glow(1130, 340, 250, '#6fd0e0') + '<clipPath id="sc-globe"><circle cx="1130" cy="340" r="190"/></clipPath>' + c(1130, 340, 190, '#2a93b8') + '<g clip-path="url(#sc-globe)"><g class="sc-globe">' + [0, 520].map(function (x) { return '<g transform="translate(' + x + ' 0)">' + p('M960 230Q1040 180 1090 230Q1100 290 1050 310Q1040 380 1000 420Q960 380 970 320Q930 280 960 230ZM1190 220Q1290 170 1370 230Q1380 300 1310 310Q1320 380 1260 440Q1200 400 1210 340Q1170 290 1190 220ZM1060 470Q1120 450 1170 480Q1140 520 1080 510Z', '#7fcf5f') + '</g>'; }).join('') + '</g></g>' + cloud(1010, 270, .6, '#fff', .8, 8) + cloud(1290, 430, .7, '#fff', .8, 30) + hill('M0 670Q420 620 860 646T1440 622', '#1d6a45') + roundTree(860, 656, .55, ['#8bd45f', '#6fbf4f', '#a8e06c']) + roundTree(1390, 640, .7, ['#8bd45f', '#6fbf4f', '#a8e06c']); },
    football: function () { return [840, 1400].map(function (x) { return b(x - 5, 200, 10, 400, '#0a3519') + b(x - 50, 150, 100, 56, '#0a3519', 6) + times(8, function (i) { return c(x - 36 + (i % 4) * 24, 166 + (i > 3 ? 24 : 0), 8, '#fffbd0'); }) + glow(x, 178, 120, '#fffbd0'); }).join('') + p('M640 600Q1040 420 1440 600V640H640Z', '#0c3f1f') + times(90, function (i) { return c(690 + rnd(i) * 720, 540 + rnd(i + 5) * 60, 5, ['#d8ff5a', '#fff', '#8ee6a8', '#ff9f6b'][i % 4], ' opacity=".8"'); }) + b(-1600, 610, 3040, 110, '#1f9a4c') + times(8, function (i) { return b(i * 200, 610, 100, 110, '#23a854'); }) + line('M950 650V470H1290V650', '#fff', 9) + times(12, function (i) { return line('M' + (950 + i * 28) + ' 474V646M954 ' + (480 + i * 15) + 'H1286', '#fff', 1, ' opacity=".5"'); }) + at(1100, 640, 1, c(0, 0, 38, '#fff') + p('M0-15L14-5L9 12H-9L-14-5ZM0-38L12-32L0-24L-12-32ZM36-12L38 6L28-2ZM-36-12L-28-2L-38 6ZM22 31L10 26L20 18ZM-22 31L-20 18L-10 26Z', '#1b1f2a'), 'sc-kick'); }
  };

  // ── Moving weather, drawn on a canvas over the hero ──
  // [kind, how many on a wide screen, colours]
  var WEATHER = {
    xmas: ['snow', 130, ['#fff']], winter: ['snow', 150, ['#fff']], festive: ['snow', 110, ['#fff', '#ffe7b0']],
    monsoon: ['rain', 220, ['rgba(205,245,250,.55)']],
    newyear: ['fireworks', 0, ['#ffd166', '#ff7fae', '#7fe0ff', '#fff', '#b6ff8a']], national: ['fireworks', 0, null], diwali: ['fireworks', 0, ['#ffb636', '#ff7f56', '#ffe9a8', '#ff6fb1']], bonfire: ['fireworks', 0, ['#ff9f45', '#7fe0ff', '#ffe082', '#ff6b74']], eid: ['fireworks', 0, ['#f7cf62', '#a9ecd0', '#fff']], lunar: ['fireworks', 0, ['#ffd166', '#ff8f6b', '#fff']],
    autumn: ['fall', 34, ['#ffab4a', '#e2583e', '#f6c65b']], thanksgiving: ['fall', 34, ['#ffbe55', '#d9532c', '#f7e3b0']], spring: ['fall', 40, ['#ffb3cf', '#ffd9e8', '#fff']], onam: ['fall', 34, ['#ffc93c', '#ff8a1f', '#fff4cf']], vishu: ['fall', 36, ['#ffd43b', '#ffe98a']], remembrance: ['fall', 9, ['#c4262e']], earth: ['fall', 20, ['#a8e06c', '#7fcf5f']], kerala: ['rise', 26, ['#ffe08a']],
    valentine: ['hearts', 26, ['#ff6f8f', '#ffb3c6', '#ffe3ea']], holi: ['rise', 60, ['#ffd43b', '#ff4fa0', '#3ddbd9', '#7ee05a']], football: ['confetti', 60, ['#d8ff5a', '#fff', '#8ee6a8']], 'st-patrick': ['fall', 24, ['#b9ea5a', '#8fe07a']],
    summer: ['rise', 18, ['#fff']], dunes: ['rise', 30, ['#ffdca8']], ramadan: ['rise', 26, ['#ffe6a3']], halloween: ['rise', 26, ['#b48cff', '#ff9a42']], 'default': ['rise', 24, ['#ffc21a', '#43d493']]
  };
  function weather(host) {
    var cv = document.createElement('canvas'); cv.className = 'weather'; cv.setAttribute('aria-hidden', 'true'); host.appendChild(cv);
    var g = cv.getContext('2d'), W, H, dots = [], sparks = [], next = 0, kind, cols, raf = 0, seen = true, last = 0, home = host.classList.contains('home-hero');
    function R(a, z) { return a + Math.random() * (z - a); }
    function any() { return cols[Math.floor(Math.random() * cols.length)]; }
    function make(fresh) {
      var o = { x: R(-40, W + 40), y: fresh ? R(0, H) : -20, r: 1, c: any(), a: R(.5, 1), t: R(0, 6.3), v: 0, w: R(.4, 1.4) };
      if (kind === 'snow') { o.r = R(1.2, 4.6); o.v = 18 + o.r * 13; }
      if (kind === 'rain') { o.v = R(720, 1050); o.r = R(12, 24); }
      if (kind === 'fall') { o.r = R(5, 11); o.v = R(28, 62); }
      if (kind === 'confetti') { o.r = R(4, 8); o.v = R(50, 100); }
      if (kind === 'rise' || kind === 'hearts') { o.r = kind === 'rise' ? R(1.2, 3.4) : R(6, 15); o.v = -R(12, 38); if (!fresh) o.y = H + 20; }
      return o;
    }
    function setup() {
      var w = WEATHER[T.theme] || WEATHER['default'], k = T.colors, s = Math.min(devicePixelRatio || 1, 1.5);
      kind = w[0]; cols = w[2] || [k.a, k.b, k.c]; W = host.clientWidth; H = host.clientHeight; cv.width = W * s; cv.height = H * s; g.setTransform(s, 0, 0, s, 0, 0);
      dots = []; sparks = []; for (var i = 0, n = Math.round(w[1] * Math.min(1, Math.max(.35, W * H / 9e5))); i < n; i++) dots.push(make(true));
      if (still) { if (kind === 'fireworks') { burst(); burst(); step(.35); } else step(0); }
    }
    function burst() {
      var wide = W > 900, x = wide ? R(W * .56, W * .95) : R(W * .15, W * .85), y = wide || !home ? R(H * .12, H * .42) : R(H * .6, H * .74), col = any(), n = 56, pw = R(110, 210) * (wide ? 1 : .6);
      for (var i = 0; i < n; i++) { var a = i / n * 6.283, v = pw * (i % 2 ? 1 : .62); sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: i % 2 ? col : '#fff' }); }
    }
    function heart(r) { g.beginPath(); g.moveTo(0, r * .9); g.bezierCurveTo(-r * 1.5, -r * .2, -r * .7, -r * 1.2, 0, -r * .35); g.bezierCurveTo(r * .7, -r * 1.2, r * 1.5, -r * .2, 0, r * .9); g.fill(); }
    function step(dt) {
      g.clearRect(0, 0, W, H);
      if (kind === 'fireworks') {
        next -= dt; if (next <= 0 && !still) { burst(); next = R(.5, 1.3); }
        g.lineWidth = 2.2; g.lineCap = 'round';
        sparks = sparks.filter(function (s) { s.l -= dt * .62; s.vx *= 1 - dt * 1.3; s.vy = s.vy * (1 - dt * 1.3) + 46 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.l <= 0) return false; g.globalAlpha = Math.min(1, s.l * 1.3); g.strokeStyle = s.c; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x - s.vx * .09, s.y - s.vy * .09); g.stroke(); return true; });
      }
      dots.forEach(function (o, i) {
        o.t += dt * o.w; o.y += o.v * dt;
        if (kind === 'rain') { o.x -= o.v * .16 * dt; g.globalAlpha = o.a; g.strokeStyle = o.c; g.lineWidth = 1.4; g.beginPath(); g.moveTo(o.x, o.y); g.lineTo(o.x + o.r * .16, o.y - o.r); g.stroke(); }
        else {
          o.x += Math.sin(o.t) * (kind === 'fall' ? 34 : 14) * dt; g.globalAlpha = kind === 'rise' ? o.a * (.45 + .4 * Math.sin(o.t * 2)) : o.a * .9; g.fillStyle = o.c;
          if (kind === 'snow' || kind === 'rise') { g.beginPath(); g.arc(o.x, o.y, o.r, 0, 6.3); g.fill(); }
          else { g.save(); g.translate(o.x, o.y); g.rotate(kind === 'hearts' ? Math.sin(o.t) * .3 : o.t * 1.3); if (kind === 'hearts') heart(o.r); else if (kind === 'confetti') { g.scale(1, Math.cos(o.t * 4)); g.fillRect(-o.r / 2, -o.r, o.r, o.r * 1.6); } else { g.scale(1, .35 + .65 * Math.abs(Math.cos(o.t * 1.7))); g.beginPath(); g.moveTo(0, -o.r); g.quadraticCurveTo(o.r * .95, 0, 0, o.r); g.quadraticCurveTo(-o.r * .95, 0, 0, -o.r); g.fill(); } g.restore(); }
        }
        if (o.y > H + 30 || o.y < -30) dots[i] = make(false);
      });
      g.globalAlpha = 1;
    }
    function loop(t) { raf = 0; var dt = Math.min((t - last) / 1000, .05); last = t; step(dt); run(); }
    function run() { if (!still && !raf && seen && !document.hidden) raf = requestAnimationFrame(loop); }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(); }).observe(host);
    document.addEventListener('visibilitychange', run);
    var wait; addEventListener('resize', function () { clearTimeout(wait); wait = setTimeout(function () { if (Math.abs(host.clientWidth - W) > 2 || Math.abs(host.clientHeight - H) > 80) setup(); }, 150); });
    setup(); run();
    return setup;
  }

  // ── Put it on the page ──
  function layer(host, cls) { var d = document.createElement('div'); d.className = cls; d.setAttribute('aria-hidden', 'true'); host.insertBefore(d, host.firstChild); return d; }
  var watch = window.IntersectionObserver && new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('resting', !e.isIntersecting); }); });
  var scenes = [], trims = [], canvases = [];
  document.querySelectorAll('.home-hero,.page-hero,.product-hero,.cta-section').forEach(function (h) { scenes.push([h, layer(h, 'scene')]); });
  document.querySelectorAll('.page-hero,.product-hero,.cta-section,.site-footer').forEach(function (h) { trims.push([h, layer(h, 'trim')]); });
  function draw() {
    var make = SCENE[T.theme], art = make ? '<svg viewBox="0 0 1440 720" focusable="false">' + make() + '</svg>' : '', string = garland();
    scenes.forEach(function (x) { x[0].classList.toggle('has-scene', !!make); x[1].innerHTML = art; });
    trims.forEach(function (x) { x[0].classList.toggle('has-trim', !!string); x[1].innerHTML = string; });
  }
  // The same scene as one still picture behind every product card
  var still_url;
  function picture() {
    var make = SCENE[T.theme], root = document.documentElement;
    if (still_url) { URL.revokeObjectURL(still_url); still_url = ''; }
    root.style.removeProperty('--scene');
    if (!make || !document.querySelector('.screen')) return;
    still_url = URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="640 240 800 480"><style>.sc-fly,.sc-flash,.sc-year{display:none}</style>' + make() + '</svg>'], { type: 'image/svg+xml' }));
    root.style.setProperty('--scene', 'url(' + still_url + ')');
  }
  draw(); picture();
  if (watch) scenes.concat(trims).forEach(function (x) { watch.observe(x[0]); }); // nothing moves off screen
  document.querySelectorAll('.home-hero,.page-hero,.product-hero').forEach(function (h) { canvases.push(weather(h)); });
  document.addEventListener('themechange', function () { draw(); picture(); canvases.forEach(function (f) { f(); }); });
})();
