---
---
// Seasonal + country themes. All content and dates live in _data/themes.yml.
// Loaded in <head> before the page paints, so there is no flash of the wrong theme.
(function () {
  'use strict';
  var DATA = {{ site.data.themes | jsonify }};
  var ZONES = {{ site.data.timezones | jsonify }};
  var STORE = 'ssoulss-region';
  var DAY = 864e5;
  var root = document.documentElement;
  var query = new URLSearchParams(location.search);

  // What is being previewed: `occasion` from the menu, or country/date/theme from
  // the address bar. Kept for this tab only, so it follows the visitor from page
  // to page and is gone when the tab closes.
  var VIEW = 'ssoulss-view', view = {};
  function keep(v) {
    view = v;
    try { Object.keys(v).length ? sessionStorage.setItem(VIEW, JSON.stringify(v)) : sessionStorage.removeItem(VIEW); } catch (e) {}
  }
  try { view = JSON.parse(sessionStorage.getItem(VIEW)) || {}; } catch (e) {}
  var asked = {};
  ['country', 'date', 'theme'].forEach(function (k) { if (query.get(k)) asked[k] = query.get(k); });
  if (Object.keys(asked).length) keep(asked);
  // A choice in the menu replaces whatever the address asked for
  function choice(v) { keep(v); if (location.search) history.replaceState(null, '', location.pathname + location.hash); }

  // ── Country ──────────────────────────────────────────────────────────────
  function saved() { try { return localStorage.getItem(STORE) || ''; } catch (e) { return ''; } }
  function fromTimeZone() {
    var tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    for (var c in ZONES) if (ZONES[c].indexOf(tz) > -1) return c;
    return '';
  }
  function fromLanguage() { // only when the time zone names no country, e.g. "UTC"
    var m = /[-_]([A-Z]{2})\b/.exec(navigator.language || '');
    return m && ZONES[m[1]] ? m[1] : '';
  }
  function valid(c) { c = (c || '').toUpperCase(); return ZONES[c] ? c : ''; }
  function findCountry() {
    return valid(view.country) || valid(saved()) || fromTimeZone() || fromLanguage();
  }

  // ── Dates (always the visitor's local calendar day) ───────────────────────
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function today() {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(view.date || '');
    var d = p ? new Date(+p[1], p[2] - 1, +p[3]) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12);
  }
  function within(md, from, to) { return from <= to ? md >= from && md <= to : md >= from || md <= to; }
  function near(d, target, before, after) {
    var diff = Math.round((d - target) / DAY);
    return diff >= -(before || 0) && diff <= (after || 0);
  }
  function hijri(d) {
    try {
      var f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', day: 'numeric' });
      if (f.resolvedOptions().calendar.indexOf('islamic') !== 0) return '';
      var o = {};
      f.formatToParts(d).forEach(function (p) { o[p.type] = +p.value; });
      return pad(o.month) + '-' + pad(o.day);
    } catch (e) { return ''; }
  }
  function onDate(ev, d) {
    if (ev.from) return within(pad(d.getMonth() + 1) + '-' + pad(d.getDate()), ev.from, ev.to);
    if (ev.hijri) { var h = hijri(d); return !!h && within(h, ev.hijri.from, ev.hijri.to); }
    if (ev.dates) return ev.dates.some(function (s) {
      var p = s.split('-');
      return near(d, new Date(+p[0], p[1] - 1, +p[2], 12), ev.before, ev.after);
    });
    if (ev.weekday) {
      var w = ev.weekday, first = new Date(d.getFullYear(), w.month - 1, 1, 12);
      var day = 1 + (w.day - first.getDay() + 7) % 7 + (w.nth - 1) * 7;
      return near(d, new Date(d.getFullYear(), w.month - 1, day, 12), ev.before, ev.after);
    }
    return false;
  }

  // ── Pick ─────────────────────────────────────────────────────────────────
  function listed(list, c) {
    return list.some(function (x) { return x === c || (DATA.groups[x] || []).indexOf(c) > -1; });
  }
  function season(c, d) {
    var climate = c ? 'north' : 'unknown';
    for (var k in DATA.climate_countries) if (DATA.climate_countries[k].indexOf(c) > -1) climate = k;
    return DATA.climates[climate][d.getMonth()];
  }
  function pick(c, d) {
    var forced = view.theme || DATA.force;
    if (forced && DATA.themes[forced]) return { theme: forced };
    for (var i = 0; i < DATA.events.length; i++) {
      var ev = DATA.events[i];
      if (ev.countries && !listed(ev.countries, c)) continue;
      if (ev.except && listed(ev.except, c)) continue;
      if (onDate(ev, d)) return ev;
    }
    return { theme: season(c, d) };
  }

  // ── Rosette: one generated emblem, a different pattern per theme ──────────
  // Each shape is one unit tall, points up, and grows from its base at 0,0.
  var SHAPE = {
    petal: 'M0 0C-.42-.3-.4-.82 0-1C.4-.82 .42-.3 0 0Z',
    round: 'M0 0C-.75-.2-.65-1 0-1S.75-.2 0 0Z',
    leaf: 'M0 0C-.3-.25-.3-.7 0-1C.3-.7 .3-.25 0 0Z',
    notch: 'M0 0C-.6-.25-.62-.95-.2-1Q-.08-.98 0-.84Q.08-.98 .2-1C.62-.95 .6-.25 0 0Z',
    heart: 'M0 0C-.25-.35-.62-.5-.52-.82C-.42-1.06-.1-1.02 0-.76C.1-1.02 .42-1.06 .52-.82C.62-.5 .25-.35 0 0Z',
    flame: 'M0 0C-.42-.04-.44-.4-.22-.6C-.1-.72-.04-.85 0-1C.08-.8 .16-.72 .24-.58C.42-.36 .4-.04 0 0Z',
    drop: 'M0 0C-.36 0-.4-.42 0-1C.4-.42 .36 0 0 0Z',
    dot: 'M0 0A.5.5 0 1 1 .001 0Z',
    kite: 'M0 0L-.34-.6L0-1L.34-.6Z',
    diamond: 'M0 0L-.3-.5L0-1L.3-.5Z',
    ray: 'M-.05 0L-.02-1H.02L.05 0Z',
    tri: 'M-.42 0L0-1L.42 0Z',
    spark: 'M0-1Q.07-.57 .4-.5Q.07-.43 0 0Q-.07-.43-.4-.5Q-.07-.57 0-1Z',
    scallop: 'M-.5 0A.5.5 0 0 1 .5 0Z',
    arm: 'M-.022 0V-1H.022V0ZM0-.42L-.2-.62L-.17-.66L0-.49L.17-.66L.2-.62ZM0-.62L-.17-.79L-.14-.83L0-.69L.14-.83L.17-.79ZM0-.22L-.13-.35L-.1-.39L0-.29L.1-.39L.13-.35Z',
    penta: 'M0 0L-.48-.35L-.3-.9H.3L.48-.35Z'
  };
  // Rings, outside in: [shape, how many, distance from centre, size, colour, opacity]
  var ART = {
    'default': [['ray', 72, 400, 60, 'b', .5], ['petal', 24, 290, 120, 'b', .35], ['petal', 24, 215, 120, 'a', 1], ['dot', 24, 200, 16, 'c', 1], ['round', 12, 90, 105, 'b', 1], ['petal', 12, 60, 80, 'c', 1]],
    winter: [['spark', 24, 420, 46, 'b', .6], ['arm', 6, 60, 370, 'b', 1], ['arm', 6, 50, 250, 'a', .9, 30], ['diamond', 12, 300, 60, 'c', .8, 15], ['kite', 6, 40, 110, 'a', 1], ['dot', 18, 150, 14, 'b', 1]],
    spring: [['dot', 40, 430, 14, 'c', .8], ['notch', 10, 235, 190, 'a', .35, 18], ['notch', 10, 160, 190, 'a', 1], ['leaf', 10, 270, 120, 'c', .9, 18], ['notch', 5, 40, 125, 'b', 1], ['dot', 15, 60, 18, 'c', 1]],
    summer: [['ray', 48, 330, 140, 'a', .6], ['tri', 24, 290, 90, 'a', 1], ['scallop', 24, 262, 66, 'b', 1], ['petal', 16, 130, 120, 'c', .9], ['round', 16, 70, 80, 'a', 1]],
    autumn: [['leaf', 18, 330, 135, 'b', .55, 10], ['leaf', 18, 235, 145, 'a', 1], ['dot', 18, 385, 22, 'c', .9], ['leaf', 12, 130, 120, 'b', 1, 15], ['leaf', 12, 60, 95, 'c', 1]],
    monsoon: [['drop', 36, 385, 70, 'b', .45], ['drop', 24, 290, 95, 'a', .8], ['scallop', 24, 262, 70, 'b', .9], ['drop', 18, 160, 85, 'c', 1], ['scallop', 12, 118, 62, 'a', 1], ['drop', 8, 40, 65, 'b', 1]],
    kerala: [['dot', 60, 432, 14, 'a', .9], ['leaf', 28, 300, 145, 'b', .55], ['leaf', 14, 195, 175, 'b', 1], ['petal', 14, 215, 90, 'a', 1, 12.86], ['scallop', 14, 150, 66, 'c', 1], ['round', 10, 60, 88, 'a', 1], ['petal', 10, 34, 56, 'c', 1]],
    dunes: [['spark', 24, 415, 42, 'c', .7], ['scallop', 16, 330, 132, 'b', .4], ['scallop', 16, 270, 110, 'b', .75, 11.25], ['scallop', 16, 215, 88, 'a', 1], ['kite', 16, 110, 95, 'c', 1], ['tri', 8, 34, 80, 'a', 1]],
    xmas: [['dot', 36, 420, 20, 'a', .8], ['leaf', 36, 290, 110, 'c', .18], ['kite', 16, 250, 130, 'a', 1], ['dot', 16, 262, 34, 'b', 1, 11.25], ['arm', 8, 60, 190, 'c', 1], ['kite', 8, 40, 95, 'b', 1, 22.5]],
    newyear: [['ray', 60, 260, 210, 'a', .7], ['ray', 60, 200, 190, 'b', .6, 3], ['spark', 20, 400, 62, 'c', 1], ['spark', 12, 270, 80, 'a', 1], ['ray', 36, 90, 130, 'c', .9], ['dot', 24, 170, 14, 'b', 1], ['spark', 8, 40, 90, 'a', 1]],
    festive: [['dot', 48, 430, 14, 'a', .8], ['spark', 24, 350, 74, 'b', .8], ['kite', 12, 215, 160, 'a', 1], ['spark', 12, 250, 74, 'c', 1, 15], ['petal', 12, 110, 110, 'b', 1], ['spark', 12, 40, 80, 'a', 1]],
    earth: [['dot', 48, 430, 14, 'b', .8], ['leaf', 24, 300, 130, 'a', .45], ['leaf', 12, 185, 170, 'a', 1], ['drop', 12, 215, 100, 'b', 1, 15], ['leaf', 12, 80, 105, 'c', 1], ['dot', 12, 60, 18, 'b', 1]],
    valentine: [['dot', 48, 430, 12, 'a', .7], ['heart', 16, 300, 110, 'b', .55], ['heart', 12, 180, 125, 'a', 1], ['dot', 12, 200, 18, 'c', 1, 15], ['heart', 8, 70, 100, 'b', 1], ['heart', 6, 24, 56, 'c', 1]],
    'st-patrick': [['dot', 36, 430, 14, 'b', .8], ['heart', 12, 300, 125, 'a', .4], ['heart', 9, 190, 150, 'a', 1], ['spark', 9, 270, 70, 'b', 1, 20], ['heart', 3, 20, 160, 'c', 1]],
    holi: [['dot', 24, 400, 52, 'b', .75], ['dot', 24, 340, 40, 'c', .9, 7.5], ['round', 12, 215, 135, 'a', 1], ['round', 12, 150, 120, 'b', 1, 15], ['round', 10, 85, 95, 'c', 1], ['dot', 10, 50, 26, 'a', 1]],
    vishu: [['dot', 48, 425, 18, 'a', .7], ['petal', 30, 310, 105, 'b', .45], ['petal', 20, 215, 125, 'a', 1], ['dot', 20, 225, 22, 'c', 1, 9], ['round', 14, 120, 100, 'b', 1], ['petal', 10, 45, 80, 'a', 1]],
    onam: [['dot', 60, 432, 22, 'a', .9], ['round', 36, 345, 78, 'c', .95], ['petal', 24, 255, 105, 'b', 1], ['round', 24, 200, 70, 'a', 1], ['petal', 16, 120, 95, 'c', 1], ['round', 12, 62, 72, 'b', 1]],
    diwali: [['dot', 48, 432, 12, 'c', .9], ['flame', 16, 335, 92, 'a', 1], ['scallop', 16, 318, 92, 'b', 1], ['petal', 32, 215, 100, 'c', .5], ['petal', 16, 170, 120, 'b', 1], ['kite', 16, 100, 95, 'a', 1], ['round', 8, 34, 72, 'c', 1]],
    ramadan: [['ray', 64, 405, 50, 'b', .6], ['kite', 16, 270, 150, 'a', .9], ['kite', 16, 215, 130, 'b', .8, 11.25], ['diamond', 16, 170, 80, 'c', 1], ['tri', 8, 70, 120, 'a', 1], ['kite', 8, 30, 85, 'c', 1, 22.5]],
    eid: [['spark', 16, 400, 70, 'a', 1], ['kite', 16, 270, 135, 'b', .85, 11.25], ['tri', 16, 200, 120, 'a', 1], ['diamond', 16, 170, 70, 'c', 1, 11.25], ['tri', 8, 60, 120, 'b', 1], ['kite', 8, 30, 80, 'a', 1, 22.5]],
    lunar: [['dot', 40, 430, 16, 'a', .9], ['scallop', 20, 350, 112, 'b', .5], ['scallop', 20, 305, 98, 'a', 1], ['notch', 5, 90, 210, 'c', 1], ['notch', 5, 60, 140, 'b', 1, 36], ['ray', 15, 40, 95, 'a', 1], ['dot', 15, 130, 14, 'a', 1]],
    halloween: [['spark', 18, 415, 52, 'b', .8], ['ray', 16, 60, 360, 'b', .7], ['scallop', 16, 330, 130, 'b', .35], ['scallop', 16, 232, 92, 'b', .5], ['round', 10, 135, 125, 'a', 1], ['round', 10, 70, 80, 'c', .95, 18]],
    bonfire: [['ray', 72, 330, 140, 'a', .6], ['spark', 18, 385, 64, 'c', 1], ['flame', 24, 235, 120, 'b', .9], ['flame', 16, 160, 120, 'a', 1], ['flame', 10, 70, 100, 'c', 1]],
    remembrance: [['round', 4, 20, 330, 'b', 1, 45], ['round', 4, 10, 300, 'a', 1], ['dot', 24, 105, 12, 'c', 1], ['ray', 24, 40, 75, 'c', 1], ['dot', 1, -50, 100, 'c', 1]],
    thanksgiving: [['leaf', 24, 330, 130, 'b', .5], ['drop', 24, 250, 110, 'a', 1, 7.5], ['leaf', 16, 160, 120, 'b', 1], ['dot', 16, 185, 22, 'c', 1, 11.25], ['leaf', 12, 60, 105, 'c', 1]],
    national: [['tri', 40, 385, 62, 'a', .9], ['tri', 40, 325, 50, 'c', .9, 4.5], ['ray', 24, 110, 200, 'b', 1], ['dot', 24, 298, 16, 'a', 1], ['spark', 12, 200, 70, 'c', 1, 7.5], ['petal', 12, 40, 80, 'a', 1]],
    football: [['ray', 60, 405, 55, 'b', .5], ['penta', 10, 300, 105, 'c', .4, 18], ['penta', 10, 205, 105, 'a', 1], ['penta', 5, 105, 105, 'b', 1, 36], ['penta', 5, 20, 92, 'a', 1]]
  };
  function rosette(name) {
    var out = '<svg viewBox="-500 -500 1000 1000" aria-hidden="true" focusable="false">';
    (ART[name] || ART['default']).forEach(function (r, i) {
      out += '<g class="ring ring-' + (i % 2 ? 'b' : 'a') + '" fill="var(--' + r[4] + ')" opacity="' + r[5] + '">';
      for (var n = 0; n < r[1]; n++) {
        out += '<path d="' + SHAPE[r[0]] + '" transform="rotate(' + (n * 360 / r[1] + (r[6] || 0)).toFixed(2) + ')translate(0 ' + -r[2] + ')scale(' + r[3] + ')"/>';
      }
      out += '</g>';
    });
    return out + '</svg>';
  }

  // ── Apply ────────────────────────────────────────────────────────────────
  var country, chosen, theme;
  function choose() {
    country = findCountry();
    chosen = null;
    if (view.occasion) occasions(country).forEach(function (l) { l.forEach(function (x) { if (x[0] === view.occasion) chosen = x[1]; }); });
    chosen = chosen || pick(country, today());
    theme = DATA.themes[chosen.theme];
    root.setAttribute('data-theme', chosen.theme);
    root.setAttribute('data-country', country);
    ['bg', 'bg2', 'a', 'b', 'c', 'd'].forEach(function (k) {
      root.style.setProperty('--' + k, (chosen.colors && chosen.colors[k]) || theme[k]);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = (chosen.colors && chosen.colors.bg) || theme.bg;
  }
  function text(sel, value) {
    document.querySelectorAll(sel).forEach(function (el) { el.textContent = value; el.hidden = !value; });
  }
  // [words, language code]: the festival's own greeting, or a welcome in the
  // visitor's language
  function greeting() {
    var own = chosen.native || theme.native, g = DATA.greetings, t = chosen.theme;
    if (t === 'remembrance') return ['', 'en'];
    if (own) return own;
    for (var l in g) if (g[l].countries.indexOf(country) > -1) return [g[l][t === 'lunar' ? 'newyear' : t] || g[l].welcome, l];
    return [Object.keys(chosen).length > 1 ? '' : 'Welcome', 'en']; // English festivals already greet in English
  }
  function paint() {
    var hello = greeting();
    text('[data-hero="native"]', hello[0]);
    document.querySelectorAll('[data-hero="native"]').forEach(function (el) { el.lang = hello[1]; el.dir = /^(ar|fa|he|ur)$/.test(hello[1]) ? 'rtl' : 'ltr'; });
    document.querySelectorAll('[data-rosette]').forEach(function (el) { el.innerHTML = rosette(chosen.theme); });
    text('[data-hero="label"]', chosen.label || theme.label);
    text('[data-hero="wish"]', Object.keys(chosen).length > 1 ? chosen.label || theme.label : ''); // festivals only
    text('[data-hero="title"]', (chosen.title || theme.title)[0]);
    text('[data-hero="accent"]', (chosen.title || theme.title)[1]);
    text('[data-hero="text"]', chosen.text || theme.text);
    text('[data-hero="cta"]', theme.cta);
  }
  // Everything this country sees in a year: its festivals, then its seasons
  function occasions(c) {
    var seen = {}, list = [];
    DATA.events.forEach(function (ev) {
      if ((ev.countries && !listed(ev.countries, c)) || (ev.except && listed(ev.except, c))) return;
      var name = (ev.label || DATA.themes[ev.theme].label).replace(/^Happy /, '');
      if (!seen[name]) { seen[name] = 1; list.push([name, ev]); }
    });
    if (seen['Merry Christmas']) list = list.filter(function (x) { return x[1].theme !== 'festive'; });
    var seasons = {};
    for (var m = 0; m < 12; m++) seasons[season(c, new Date(2027, m, 1, 12))] = 1;
    return [list, Object.keys(seasons).map(function (t) { return [t === 'kerala' ? 'Kerala' : DATA.themes[t].label || 'All year', { theme: t }]; })];
  }
  function regionPicker() {
    var sel = document.getElementById('region'), occ = document.getElementById('occasion');
    if (!sel) return;
    var menu = document.getElementById('region-menu'), panel = document.getElementById('region-panel'), button = menu.querySelector('button');
    var names = null;
    try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}
    function name(c) { return names ? names.of(c) : c; }
    function group(label, items) {
      var g = document.createElement('optgroup'); g.label = label;
      items.forEach(function (x) { g.appendChild(new Option(x[0], x[1])); });
      return g;
    }
    function open(yes) { panel.hidden = !yes; button.setAttribute('aria-expanded', yes); }
    function refresh() {
      var label = document.getElementById('region-name');
      label.textContent = country ? name(country) : 'Country';
      label.setAttribute('data-code', country); // phones show the short code
      button.setAttribute('aria-label', 'Country: ' + (country ? name(country) : 'not known') + '. Change country or theme');
      var o = occasions(country); 
      occ.textContent = '';
      occ.add(new Option('Today', ''));
      occ.add(group('Festivals and events', o[0].map(function (x) { return [x[0], x[0]]; })));
      occ.add(group('Seasons', o[1].map(function (x) { return [x[0], x[0]]; })));
      occ.value = view.occasion || '';
      if (occ.selectedIndex < 0) occ.value = '';
    }
    function show() { choose(); paint(); document.dispatchEvent(new Event('themechange')); }
    var auto = fromTimeZone() || fromLanguage();
    if (auto) sel.options[0].textContent = 'My country (' + name(auto) + ')';
    sel.add(group('Popular', ['IN', 'AE', 'GB'].map(function (c) { return [name(c), c]; })));
    sel.add(group('All countries', Object.keys(ZONES).map(function (c) { return [name(c), c]; })
      .sort(function (x, y) { return x[0].localeCompare(y[0]); })));
    sel.value = valid(view.country) || valid(saved());
    refresh();
    menu.hidden = false;
    button.addEventListener('click', function () { open(panel.hidden); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) open(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { open(false); button.focus(); } });
    sel.addEventListener('change', function () {
      try { sel.value ? localStorage.setItem(STORE, sel.value) : localStorage.removeItem(STORE); } catch (e) {}
      choice({});
      show(); refresh();
    });
    occ.addEventListener('change', function () {
      var v = {};
      if (view.country) v.country = view.country;
      if (occ.value) v.occasion = occ.value;
      choice(v);
      show();
    });
  }

  choose();
  window.SoulTheme = {
    paint: paint,
    // For checking the calendar from the console: SoulTheme.at('IN', '2027-10-29')
    at: function (c, iso) { var p = iso.split('-'); return pick(c, new Date(+p[0], p[1] - 1, +p[2], 12)).theme; },
    get country() { return country; },
    get theme() { return chosen.theme; },
    get colors() { var o = {}; ['bg', 'bg2', 'a', 'b', 'c', 'd'].forEach(function (k) { o[k] = (chosen.colors && chosen.colors[k]) || theme[k]; }); return o; },
    get year() { var d = today(); return d.getFullYear() + (d.getMonth() ? 1 : 0); }
  };
  document.addEventListener('DOMContentLoaded', function () { paint(); regionPicker(); });
})();
