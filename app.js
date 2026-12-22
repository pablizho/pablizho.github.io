// Собирает страницу из content.js, переключает язык и запускает плейблы.
// Каждый блок рисуется отдельно: ошибка в одном не оставляет пустой всю страницу.

var MONTHS = {
  ru: ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
var SHOWN = 5; // сколько пунктов опыта видно сразу

var lang = 'ru';
var current = 0;

function $(sel) { return document.querySelector(sel); }
function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
function safe(name, fn) {
  try { fn(); } catch (e) { console.error('Блок «' + name + '» не отрисован:', e); }
}

// ---------- Даты ----------
function month(s) { var p = s.split('-'); return { y: +p[0], m: +p[1] - 1 }; }
function ruPlural(n, one, few, many) {
  var a = n % 10, b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 10 || b >= 20)) return few;
  return many;
}
// Считается включительно: «февраль — декабрь» = 11 месяцев.
function duration(from, to) {
  var a = month(from), d = new Date(), b = to ? month(to) : { y: d.getFullYear(), m: d.getMonth() };
  var total = (b.y - a.y) * 12 + b.m - a.m + 1, y = Math.floor(total / 12), m = total % 12, out = [];
  if (lang === 'ru') {
    if (y) out.push(y + ' ' + ruPlural(y, 'год', 'года', 'лет'));
    if (m) out.push(m + ' ' + ruPlural(m, 'месяц', 'месяца', 'месяцев'));
  } else {
    if (y) out.push(y + (y === 1 ? ' year' : ' years'));
    if (m) out.push(m + (m === 1 ? ' month' : ' months'));
  }
  return out.join(' ');
}
function monthName(s) {
  var p = month(s), n = MONTHS[lang][p.m];
  return n.charAt(0).toUpperCase() + n.slice(1) + '\u00a0' + p.y;
}

// Работа закончилась, а месяц ухода не указан (ended без to): пишем только начало.
function period(job, t) {
  if (job.ended && !job.to) return monthName(job.from);
  return monthName(job.from) + '\u00a0– ' + (job.to ? monthName(job.to) : t.ui.now) + '<span>' + duration(job.from, job.to) + '</span>';
}

// ---------- Разделы ----------
function renderFacts(t) {
  $('[data-facts]').innerHTML = t.facts.map(function (f) {
    return '<li>' + f + '</li>';
  }).join('');
}

function renderJobs(t) {
  $('[data-jobs]').innerHTML = t.jobs.map(function (job) {
    var name = job.url ? '<a href="' + job.url + '" target="_blank" rel="noopener">' + job.company + '</a>' : job.company;
    var extra = job.items.length - SHOWN;
    return '<article class="job"><p class="job-when">' + period(job, t) + '</p>' +
      '<div><h3>' + name + '</h3><p class="job-role">' + job.role + '</p><ul>' +
      job.items.map(function (item, i) { return '<li' + (extra > 1 && i >= SHOWN ? ' class="is-extra"' : '') + '>' + item + '</li>'; }).join('') +
      '</ul>' + (extra > 1 ? '<button type="button" class="textbtn" data-more aria-expanded="false">' + t.ui.more + '</button>' : '') +
      '</div></article>';
  }).join('');
}

function renderGames() {
  $('[data-games]').innerHTML = GAMES.map(function (g) {
    var body = '<img src="' + g.image + '" alt="" width="166" height="296" loading="lazy"><b>' + g.name + '</b><span>' + g.downloads[lang] + '</span>';
    return '<li>' + (g.link ? '<a href="' + g.link + '" target="_blank" rel="noopener">' + body + '</a>' : '<div>' + body + '</div>') + '</li>';
  }).join('');
}

function renderTools(t) {
  $('[data-tools]').innerHTML = t.tools.map(function (x) {
    return '<li><div><h3><a href="https://github.com/pablizho/' + (x.repo || x.name) + '" target="_blank" rel="noopener">' + x.name +
      '</a></h3><p class="stack">' + x.stack + '</p></div><p>' + x.text + '</p></li>';
  }).join('');
}

function renderSkills(t) {
  $('[data-skills]').innerHTML = t.skills.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('');
}

// ---------- Плейблы ----------
// Игра грузится только по нажатию: страница остаётся лёгкой, звук и WebGL
// не включаются сами. Одновременно живёт одна игра.
function renderPicker() {
  $('[data-picker]').innerHTML = PLAYABLES.map(function (p, i) {
    return '<button type="button" data-game="' + i + '" aria-pressed="' + (i === current) + '">' +
      '<img src="Image/icon-' + p.id + '.webp" alt="" width="56" height="56"><span>' + p.name + '</span></button>';
  }).join('');
}

function renderGameText() {
  var p = PLAYABLES[current], ui = CONTENT[lang].ui;
  $('[data-game-text]').textContent = p.text[lang];
  $('[data-game-links]').innerHTML =
    '<a href="projects/' + p.id + '/" target="_blank">' + ui.full + '</a>' +
    (p.extra ? '<a href="' + p.extra + '" target="_blank">' + p.extraText[lang] + '</a>' : '') +
    '<a href="' + p.store + '" target="_blank" rel="noopener">' + ui.store + '</a>';
  var start = $('[data-start]');
  if (start) start.setAttribute('aria-label', ui.play + ': ' + p.name);
}

function showPoster() {
  var p = PLAYABLES[current], ui = CONTENT[lang].ui;
  $('[data-screen]').innerHTML =
    '<button type="button" class="poster" data-start><img src="Image/playable-' + p.id + '.jpg" alt="" width="720" height="1280">' +
    '<span class="poster-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg><span data-t="play">' + ui.play + '</span></span></button>';
  $('[data-stop]').hidden = true;
  renderGameText();
}

function startGame() {
  var p = PLAYABLES[current], frame = document.createElement('iframe');
  frame.src = 'projects/' + p.id + '/index.html';
  frame.title = p.name;
  frame.allow = 'autoplay; fullscreen';
  $('[data-screen]').innerHTML = '';
  $('[data-screen]').appendChild(frame);
  $('[data-stop]').hidden = false;
}

// ---------- Язык ----------
function pickLang() {
  var q = new URLSearchParams(location.search).get('lang');
  if (CONTENT[q]) return q;
  try { var s = localStorage.getItem('lang'); if (CONTENT[s]) return s; } catch (e) {}
  return /^(ru|be|uk|kk)/i.test(navigator.language || 'ru') ? 'ru' : 'en';
}

function setLang(next) {
  lang = next;
  var t = CONTENT[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  $('meta[name="description"]').setAttribute('content', t.description);
  all('[data-t]').forEach(function (el) { el.textContent = t.ui[el.getAttribute('data-t')]; });
  all('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); });
  safe('факты', function () { renderFacts(t); });
  safe('плейблы', renderGameText);
  safe('опыт', function () { renderJobs(t); });
  safe('игры', renderGames);
  safe('инструменты', function () { renderTools(t); });
  safe('навыки', function () { renderSkills(t); });
}

document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-lang')) {
    setLang(b.getAttribute('data-lang'));
    try { localStorage.setItem('lang', lang); } catch (err) {}
    history.replaceState(null, '', '?lang=' + lang + location.hash);
  } else if (b.hasAttribute('data-game')) {
    current = +b.getAttribute('data-game');
    all('[data-game]').forEach(function (x, i) { x.setAttribute('aria-pressed', i === current); });
    showPoster();
  } else if (b.hasAttribute('data-start')) {
    startGame();
  } else if (b.hasAttribute('data-stop')) {
    showPoster();
    $('[data-start]').focus({ preventScroll: true });
  } else if (b.hasAttribute('data-more')) {
    var open = b.closest('.job').classList.toggle('is-open');
    b.setAttribute('aria-expanded', open);
    b.textContent = CONTENT[lang].ui[open ? 'less' : 'more'];
  }
});

safe('выбор игры', renderPicker);
safe('экран', showPoster);
setLang(pickLang());
