// NLP Mastery Academy Application Engine — offline file:// & web compatible
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));
const icon = (name, size = 20) => '<svg aria-hidden="true" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">' + (icons[name] || icons.bookmark) + '</svg>';
const go = path => { if (location.hash === '#' + path) render(); else location.hash = path; };
const link = (to, title, style = '', ic = '') => '<a class="btn ' + style + '" href="#' + to + '">' + (ic ? icon(ic, 18) : '') + title + '</a>';
const btn = (fn, title, style = '', ic = '') => '<button type="button" class="' + style + '" onclick="' + esc(fn) + '">' + (ic ? icon(ic, 18) : '') + title + '</button>';
const opts = (data, v) => Object.entries(data).map(([k, s]) => '<option value="' + esc(k) + '" ' + (String(k) === String(v) ? 'selected' : '') + '>' + esc(s) + '</option>').join('');
const picker = (m, id = 'filterM', change = 'filterBank()') => '<select aria-label="الوحدة" id="' + id + '" onchange="' + change + '">' + opts(['كل الوحدات', ...modules.slice(1)], m) + '</select>';
const percent = (a, b) => (b ? Math.round(a / b * 100) : 0);
const bar = p => '<div class="bar"><i style="width:' + Math.min(100, Math.max(0, p)) + '%"></i></div>';
const tag = (s, cls = '') => '<span class="tag ' + cls + '">' + s + '</span>';
const badge = (ic, n = 0) => '<span class="badge color' + (n % 5) + '">' + icon(ic) + '</span>';

const dayKey = () => new Date(Date.now() + 7200000).toISOString().slice(0, 10);
const examTime = Date.parse('2026-12-27T11:00:00+02:00');
const dateNow = () => {
  try {
    return new Date().toLocaleDateString('ar-EG-u-nu-latn', { timeZone: 'Africa/Cairo', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return new Date().toDateString();
  }
};

let S = { done: {}, answers: {}, tasks: {}, history: [], marks: {}, daily: {}, master: {}, n: {}, active: null, dark: false, resetAt: 0, updatedAt: 0 };
try { Object.assign(S, JSON.parse(localStorage.getItem('nlp26_v2') || '{}')); } catch {}

// --- Online Cloud Progress Sync (PC <-> Mobile) ---
const DEFAULT_SYNC_ROOM = 'ahmed_nlp26_sync_f8k3m9x2p7q4';
function getSyncRoom() {
  try {
    const qParam = new URLSearchParams(location.search).get('sync');
    if (qParam && /^[A-Za-z0-9_-]{6,64}$/.test(qParam)) {
      localStorage.setItem('nlp26_sync_room', qParam);
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash);
    }
    return localStorage.getItem('nlp26_sync_room') || DEFAULT_SYNC_ROOM;
  } catch { return DEFAULT_SYNC_ROOM; }
}
let syncRoom = getSyncRoom();
const syncEndpoint = () => 'https://textdb.dev/api/data/' + encodeURIComponent(syncRoom);
let syncStatus = '☁️ جاري الربط...';
let syncLastTime = 0;
let syncTimer = null;
let lastPushAt = 0;
let syncDirty = false;
let hasPulledOnce = false;
let syncInFlight = false;

function updateSyncBadge() {
  const b = $('syncBadge');
  if (b) {
    b.textContent = syncStatus;
    b.classList.toggle('err', syncStatus.includes('محلي') || syncStatus.includes('تعذر'));
  }
  const st = $('cloudStatusText');
  if (st) st.textContent = syncStatus + (syncLastTime ? ' · آخر تحديث: ' + new Date(syncLastTime).toLocaleTimeString('ar-EG-u-nu-latn') : '');
}

function mergeState(local, remote) {
  if (!remote || typeof remote !== 'object') return local;
  const lReset = +(local.resetAt || 0), rReset = +(remote.resetAt || 0);
  const resetAt = Math.max(lReset, rReset);
  const empty = { done: {}, answers: {}, tasks: {}, history: [], marks: {}, daily: {}, master: {}, n: {}, active: null, dark: false, resetAt, updatedAt: 0 };
  const a = rReset > +(local.updatedAt || 0) ? empty : (local || empty);
  const b = lReset > +(remote.updatedAt || 0) ? empty : (remote || empty);

  const done = { ...(a.done || {}) };
  for (const [k, v] of Object.entries(b.done || {})) if (!done[k] || v > done[k]) done[k] = v;
  const tasks = { ...(a.tasks || {}), ...(b.tasks || {}) };

  const answers = { ...(a.answers || {}) };
  for (const [id, rv] of Object.entries(b.answers || {})) {
    const lv = answers[id];
    if (!lv || (rv.total || 0) > (lv.total || 0) || ((rv.total || 0) === (lv.total || 0) && (rv.time || 0) > (lv.time || 0))) {
      answers[id] = rv;
    }
  }

  const daily = { ...(a.daily || {}) };
  for (const [d, cnt] of Object.entries(b.daily || {})) daily[d] = Math.max(daily[d] || 0, cnt || 0);

  const seen = new Set();
  const history = [...(a.history || []), ...(b.history || [])]
    .filter(h => h && h.date && !seen.has(h.date + '|' + h.k) && seen.add(h.date + '|' + h.k))
    .sort((x, y) => (y.date || 0) - (x.date || 0))
    .slice(0, 25);

  const remoteNewer = +(b.updatedAt || 0) > +(a.updatedAt || 0);
  const newer = remoteNewer ? b : a;
  return {
    done, answers, tasks, history, daily,
    marks: newer.marks || a.marks || b.marks || {},
    master: remoteNewer ? { ...(a.master || {}), ...(b.master || {}) } : { ...(b.master || {}), ...(a.master || {}) },
    n: { ...(a.n || {}), ...(b.n || {}) },
    active: a.active || b.active || null,
    dark: typeof newer.dark === 'boolean' ? newer.dark : !!a.dark,
    resetAt,
    updatedAt: Math.max(+(a.updatedAt || 0), +(b.updatedAt || 0))
  };
}

function saveLocalOnly() {
  try { localStorage.setItem('nlp26_v2', JSON.stringify(S)); }
  catch { toast('التخزين المحلي ممتلئ أو مقفول؛ تقدر تصدّر تقدمك من تقرير الأداء.'); }
}

function scheduleCloudPush(delay = 1900) {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => { pushCloud(false); }, delay);
}

async function pullCloud(manual = false) {
  if (syncInFlight) return false;
  syncInFlight = true;
  syncStatus = '↻ جاري السحب...';
  updateSyncBadge();
  try {
    const res = await fetch(syncEndpoint() + '?_t=' + Date.now(), { cache: 'no-store' });
    hasPulledOnce = true;
    const raw = res.ok ? (await res.text()).trim() : '';
    if (raw && raw.startsWith('{')) {
      const remote = JSON.parse(raw);
      const beforeJson = JSON.stringify({ d: S.done, a: S.answers, t: S.tasks, h: S.history?.length, mk: S.marks, m: S.master });
      S = mergeState(S, remote);
      saveLocalOnly();
      const afterJson = JSON.stringify({ d: S.done, a: S.answers, t: S.tasks, h: S.history?.length, mk: S.marks, m: S.master });
      const remoteDiff = JSON.stringify({ d: remote.done, a: remote.answers, t: remote.tasks, h: remote.history?.length, mk: remote.marks, m: remote.master });
      if (afterJson !== beforeJson && $('main')) render(false);
      syncLastTime = Date.now();
      syncStatus = '☁️ متزامن أونلاين';
      updateSyncBadge();
      if (afterJson !== remoteDiff || syncDirty) {
        syncInFlight = false;
        return await pushCloud(true);
      }
      if (manual) toast('تم تحديث التقدم من السحابة ✓');
    } else {
      syncStatus = '☁️ متزامن أونلاين';
      syncLastTime = Date.now();
      updateSyncBadge();
      if (Object.keys(S.done).length || Object.keys(S.answers).length || S.history.length || S.resetAt) {
        syncInFlight = false;
        return await pushCloud(true);
      }
    }
    syncInFlight = false;
    return true;
  } catch {
    syncStatus = '⚠ محلي فقط';
    updateSyncBadge();
    syncInFlight = false;
    if (manual) toast('تعذر الاتصال بالسحابة حالياً — التقدم محفوظ محلياً.');
    return false;
  }
}

async function pushCloud(force = false) {
  if (!hasPulledOnce && !force) return pullCloud(false);
  const gap = Date.now() - lastPushAt;
  if (gap < 1800 && !force) { scheduleCloudPush(1900 - gap); return false; }
  if (syncInFlight) { scheduleCloudPush(2200); return false; }
  syncInFlight = true;
  syncStatus = '↻ جاري الحفظ أونلاين...';
  updateSyncBadge();
  try {
    const payload = JSON.stringify({ ...S, history: (S.history || []).slice(0, 25) });
    const res = await fetch(syncEndpoint(), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: payload });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    syncDirty = false;
    lastPushAt = Date.now();
    syncLastTime = Date.now();
    syncStatus = '☁️ متزامن أونلاين';
    updateSyncBadge();
    syncInFlight = false;
    return true;
  } catch {
    syncStatus = '⚠ محلي (سيعاد الحفظ)';
    updateSyncBadge();
    syncInFlight = false;
    if (!force) scheduleCloudPush(4000);
    return false;
  }
}

function syncNow(manual = true) {
  if (syncDirty) return pushCloud(true);
  return pullCloud(manual);
}

function setSyncRoom(newRoom) {
  const clean = String(newRoom || '').trim().replace(/[^A-Za-z0-9_-]/g, '');
  if (clean.length < 6) { toast('اكتب كود مزامنة لا يقل عن 6 حروف أو أرقام إنجليزية'); return; }
  syncRoom = clean;
  try { localStorage.setItem('nlp26_sync_room', clean); } catch {}
  hasPulledOnce = false;
  syncDirty = true;
  toast('تم تغيير كود المزامنة إلى: ' + clean);
  pullCloud(true);
}

function copyMobileSyncLink() {
  const base = location.origin && location.origin !== 'null' ? (location.origin + location.pathname) : 'https://ahmed121030.github.io/nlp-study-academy/';
  const url = base + '?sync=' + encodeURIComponent(syncRoom) + (location.hash || '#home');
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(url).then(() => toast('تم نسخ رابط الموبايل بالمزامنة ✓'), () => prompt('انسخ الرابط ده على الموبايل:', url));
  } else {
    prompt('انسخ الرابط ده على الموبايل:', url);
  }
}

function resetAllProgress() {
  if (!confirm('امسح كل الإحصائيات المسجلة من الجهاز والسحابة؟')) return;
  S = { done: {}, answers: {}, tasks: {}, history: [], marks: {}, daily: {}, master: {}, n: {}, active: null, dark: S.dark, resetAt: Date.now(), updatedAt: Date.now() };
  saveLocalOnly();
  syncDirty = true;
  pushCloud(true).finally(() => render());
  toast('تم تصفير التقدم ✓');
}

let toastTimer;
function toast(t) {
  const el = $('toast');
  if (!el) return;
  el.textContent = t;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 2600);
}

function save() {
  S.updatedAt = Date.now();
  saveLocalOnly();
  syncDirty = true;
  scheduleCloudPush(1800);
}

function record(q, ok) {
  if (!q || q.ungraded) return;
  const z = S.answers[q.id] || { hits: 0, total: 0 };
  z.total++;
  z.hits += ok ? 1 : 0;
  z.ok = !!ok;
  z.time = Date.now();
  S.answers[q.id] = z;
  const dk = dayKey();
  S.daily[dk] = (S.daily[dk] || 0) + 1;
  if (q.n) S.n[q.id] = q.n;
  save();
}

function stats(qs = bank) {
  const a = qs.map(q => S.answers[q.id]).filter(Boolean);
  const n = a.reduce((s, v) => s + v.total, 0);
  const good = a.reduce((s, v) => s + v.hits, 0);
  return { n, good, count: a.length, p: n ? percent(good, n) : 0, bad: a.filter(v => !v.ok).length };
}

function weak() {
  return modules.map((name, m) => ({ name, m, ...stats(scope(m)) })).filter(v => v.n && v.m).sort((a, b) => a.p - b.p || b.bad - a.bad);
}

function nextTopic() {
  const w = weak().find(x => x.p < 80);
  const errQ = bank.find(q => S.answers[q.id]?.ok === false && q.m === w?.m);
  if (errQ) return errQ.l;
  const idx = lessons.findIndex((_, j) => !S.done[j]);
  return idx >= 0 ? idx : 0;
}

const navs = [
  ['home', 'house', 'لوحة المذاكرة'],
  ['atrack', 'target', 'مسار الـ A'],
  ['learn', 'book-open', 'المنهج الدراسي'],
  ['plan', 'calendar-days', 'خطة ليلة الامتحان'],
  ['labs', 'flask-conical', 'معمل الحسابات'],
  ['visual', 'network', 'الرسوم التفاعلية'],
  ['bank', 'files', 'بنك الأسئلة'],
  ['exams', 'timer', 'الامتحانات والشيتات'],
  ['mistakes', 'notebook-pen', 'دفتر الأخطاء'],
  ['library', 'library', 'مكتبة المراجعة'],
  ['slides', 'book-open', 'تصفح السلايدات'],
  ['analytics', 'chart-column', 'تقرير الأداء والنسخ']
];

function shell(page) {
  document.body.classList.remove('open');
  document.body.classList.toggle('dark', !!S.dark);
  const section = ({ lesson: 'learn', quiz: 'exams', result: 'exams', study: 'bank', flash: 'library' })[page] || page;
  $('nav').innerHTML =
    '<a class="brand" dir="ltr" href="#home"><img src="brand.svg" alt=""><b>NLP Mastery<small>FINAL 2026</small></b></a>' +
    navs.map(([path, ic, t], j) =>
      ([0, 4, 6, 9].includes(j) ? '<small class="label">' + ({ 0: 'الأساسيات والمنهج', 4: 'التطبيق العملي', 6: 'التدريب والامتحانات', 9: 'المراجعة والتحليل' })[j] + '</small>' : '') +
      '<a href="#' + path + '" ' + (section === path ? 'class="selected" aria-current="page"' : '') + '>' +
      icon(ic) + t + (path === 'mistakes' && stats().bad ? tag(stats().bad, 'err') : '') + '</a>'
    ).join('') +
    '<div class="sidebottom">' + icon('graduation-cap', 24) + '<div>جامعة الإسكندرية الأهلية<small>د. كريستين بسطا · شامل الفاينل</small></div></div>';

  $('top').innerHTML =
    '<div class="row"><button type="button" class="mobile plain" aria-label="القائمة" onclick="document.body.classList.add(\'open\')">' + icon('menu') + '</button>' +
    '<b class="crumb">Natural Language Processing</b><span class="desktop muted">' + icon('chevron-left', 15) + '</span>' +
    '<span class="desktop">' + (navs.find(n => n[0] === section)?.[2] || 'البحث') + '</span></div>' +
    '<form class="search" onsubmit="event.preventDefault();go(\'search/\'+encodeURIComponent(this.elements.query.value))">' +
    icon('search', 18) + '<input id="globalSearch" name="query" aria-label="بحث شامل" placeholder="ابحث في الدروس والأسئلة…" required><kbd>/</kbd></form>' +
    '<button type="button" id="syncBadge" class="sync-pill" title="اضغط لمزامنة التقدم مع السحابة" onclick="syncNow(true)">' + esc(syncStatus) + '</button>' +
    '<button type="button" aria-label="تغيير المظهر" class="mode" onclick="S.dark=!S.dark;save();shell(\'' + page.replace(/[^a-z]/g, '') + '\')">' + icon(S.dark ? 'sun' : 'moon', 19) + '</button>';
  updateSyncBadge();
}

const title = (a, b = '', actions = '') => '<div class="title"><div><h1>' + a + '</h1>' + (b ? '<div class="muted">' + b + '</div>' : '') + '</div><div class="row">' + actions + '</div></div>';
function metric(ic, label, v, t, n) { return '<div class="card metric">' + badge(ic, n) + '<div><small>' + label + '</small><strong dir="ltr">' + v + '</strong><small>' + t + '</small></div></div>'; }
function moduleRow(m) {
  const a = byModule(m), d = a.filter(i => S.done[i]).length, p = percent(d, a.length);
  return '<a class="moduleRow" href="#learn/' + m + '">' + badge(symbols[m], m) + '<div class="grow"><div class="spread"><b>' + m + '. ' + modules[m] + '</b><small>' + d + ' من ' + a.length + '</small></div>' + bar(p) + '</div>' + icon('chevron-left', 16) + '</a>';
}

function tick() {
  const d = Math.floor((examTime - Date.now()) / 1000);
  if ($('counter')) {
    $('counter').innerHTML = d <= 0
      ? (d > -9000 ? '<div style="width:100%;padding:12px"><b>بالتوفيق في اللجنة الآن!</b></div>' : '<div style="width:100%;padding:12px"><b>انتهى موعد الامتحان</b></div>')
      : [Math.floor(d / 86400), Math.floor(d / 3600) % 24, Math.floor(d / 60) % 60, d % 60].map((v, j) => '<div><b>' + String(v).padStart(2, '0') + '</b><small>' + ['يوم', 'ساعة', 'دقيقة', 'ثانية'][j] + '</small></div>').join('<i>:</i>');
  }
  if (S.active && !S.active.untimed) {
    const s = Math.ceil((S.active.end - Date.now()) / 1000);
    if (s <= 0) { finish(true); return; }
    if ($('timer')) $('timer').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
}

function sourceLinks(s) {
  return esc(s).replace(/L(8–9|8-9|8b|[1-7])(?:\s*p\.(\d+))?/g, (all, k, p) => {
    const key = k.replace(/[–-]/g, '');
    return slides[key] ? '<a class="source" href="#slides/' + key + '/' + (p || 1) + '">' + all + '</a>' : all;
  });
}

function home() {
  const t = stats(), d = Object.keys(S.done).length, p = percent(d, lessons.length), j = nextTopic(), m = lessons[j]?.m || 1;
  const startFlag = !!(t.n || d), w = weak()[0], today = dayKey().slice(-2);
  const a = schedule().filter(v => v.day === today), left = a.filter(v => !S.tasks[v.id]);
  return title('لوحة المذاكرة', 'شامل كل المحاضرات والسكاشن والشيتات والكويزات لفاينل بكرة', '<span class="muted row">' + icon('calendar-days', 18) + dateNow() + '</span>') +
    '<div class="duo intro"><div class="hero"><div class="heroText"><span class="eyebrow">' + icon('graduation-cap', 20) + ' NLP Final Exam Bootcamp</span>' +
    '<h2>' + (S.active ? 'كمّل امتحانك المفتوح' : !startFlag ? 'جاهز تقفّل الفاينل بكرة؟' : modules[m]) + '</h2>' +
    '<p>' + (S.active ? 'إجاباتك محفوظة في الاختبار الشغال.' : !startFlag ? 'كل درس مشروح بالمصري البلدي كأنك بتفهمه لأول مرة + جمل الامتحان الإنجليزية + أسئلته تحت كل درس + كل الشيتات والكويزات.' : 'الدرس المقترح ليك دلوقتي · ' + lessons[j].title) + '</p>' +
    '<div class="row">' + link(S.active ? 'quiz' : 'lesson/' + j, S.active ? 'رجوع للامتحان' : !startFlag ? 'ابدأ بالدرس الأول' : 'كمّل: ' + lessons[j].title, 'white', 'circle-play') + '<a class="btn white" href="NLP_All_Problems_Master_Guide.pdf" target="_blank" rel="noopener">' + icon('download', 18) + ' تحميل PDF شرح كل المسائل</a></div>' +
    '</div><img src="book.svg" alt=""></div>' +
    '<div class="card countdown"><div class="spread"><b class="row">' + icon('alarm-clock') + ' فاضل على الفاينال</b>' + tag('توقيت القاهرة') + '</div>' +
    '<div id="counter" dir="ltr"></div>' +
    '<div class="examdate">' + icon('calendar-days', 17) + ' الأحد 27 ديسمبر 2026 <span dir="ltr">11:00 AM</span></div></div></div>' +
    '<div class="metrics">' +
    metric('book-open', 'تقدّم الدروس', p + '%', d + ' من ' + lessons.length + ' درس', 0) +
    metric('clipboard-check', 'أسئلة اتحلّت', t.count, 'من أصل ' + bank.length + ' سؤال', 1) +
    metric('target', 'دقة الحل', t.n ? t.p + '%' : '—', t.n ? t.good + ' صح من ' + t.n + ' محاولة' : 'ابدأ حل تحت الدروس', 2) +
    metric('notebook-pen', 'محتاج مراجعة', t.bad, 'سؤال في دفتر الأخطاء', 3) +
    '</div>' +
    '<section class="card"><div class="spread"><h2>امتحانات كاملة بضغطة واحدة (كل مصادر الكلية)</h2>' + link('exams', 'كل النماذج والاختيارات ←', 'plain') + '</div>' +
    '<div class="row">' +
    link('exams/rs1', 'شيت المراجعة ١ (RS1)', 'primary', 'files') +
    link('exams/revcases', 'شيت الـ 16 حالة (R1–113)', '', 'messages-square') +
    link('exams/sheet2', 'الشيت التاني (Sheet 2)', '', 'files') +
    link('exams/sheet3', 'الشيت التالت (Sheet 3)', '', 'files') +
    link('exams/mid', 'الميدتيرم الأصلي (32 سؤال)', '', 'timer') +
    link('exams/anuquizzes', 'كويزات (1·2·5·6·8)', '', 'clipboard-check') +
    link('exams/quiz2', 'كويز ٢ (الـ 12 نموذج / 208 سؤال)', 'primary', 'target') +
    link('exams/orig', 'أسئلة متوقعة ومن عندنا (32)', '', 'brain-circuit') +
    link('exams/final', 'فاينال تجريبي كامل', '', 'timer') +
    '</div></section>' +
    atrackBanner() +
    '<div class="duo"><section class="card"><div class="spread"><h2>وحدات المنهج (10 وحدات · 87 درس)</h2>' + link('learn', 'تصفّح الكل', 'plain') + '</div>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(moduleRow).join('') + '</section>' +
    '<div><section class="card"><div class="spread"><h2>خطة ليلة الامتحان والنهارده</h2>' + link('plan', 'الخطة الكاملة', 'plain') + '</div><div class="spread"><small>' + (a.length - left.length) + ' من ' + a.length + ' مهام</small><small>' + (S.daily[dayKey()] || 0) + ' محاولة النهارده</small></div>' + bar(percent(a.length - left.length, a.length)) + (left.slice(0, 5).map(taskRow).join('') || '<p>عاش! خلّصت مهام اليوم ده.</p>') + '</section>' +
    '<section class="card"><h2>أولوية المراجعة</h2>' + (w ? '<p>أقل وحدة في الدقة: <b>' + w.name + '</b> (' + w.p + '% من ' + w.n + ' محاولة)</p>' + link('bank/' + w.m, 'اتدرب على الوحدة', 'primary') : '<p>ابدأ بكويز تحديد المستوى أو اختر أهم الدروس اللي بعد الميدتيرم:</p><div class="row">' + link('lesson/58', 'Scaled Dot-Product', 'primary') + link('lesson/86', 'Wide/Narrow MHA', '') + link('lesson/72', 'Beam Search', '') + '</div>') + '</section>' +
    '<section class="card"><h2>وصول سريع للامتحان</h2><div class="row">' + link('library/last', 'ملخص آخر ليلة', 'primary', 'flame') + link('library/formula', 'ورقة القوانين', '', 'sigma') + link('library/trap', 'فخاخ الامتحان', '', 'shield-alert') + link('flash', 'بطاقات المراجعة', '', 'files') + '</div></section></div></div>';
}

function learn(m) {
  m = +m || 0;
  if (!m) {
    return title('المنهج الدراسي', '10 وحدات · ' + lessons.length + ' درس (بما فيهم Sec 2 و Sec 7 Code و Sec 8 v1/v2) · كل درس فيه شرح عيل صغير + جمل الامتحان الإنجليزية + أسئلته تحت الشرح', link('library/summary', 'ملخّص المنهج كله للطباعة', '', 'book-open')) +
      '<div class="grid">' + modules.slice(1).map((s, j) => {
        const i = j + 1;
        return '<div class="card">' + moduleRow(i) + '<p dir="ltr" class="muted">' + english[i] + '</p><div class="spread">' + tag(byModule(i).length + ' دروس · ' + scope(i).length + ' سؤال') + link('exams/chapter/' + i, 'اختبر نفسك في الوحدة', 'plain', 'timer') + '</div></div>';
      }).join('') + '</div>';
  }
  return title(m + '. ' + modules[m], english[m], link('learn', 'كل الوحدات') + link('library/summary/' + m, 'ملخص للطباعة', '', 'printer')) +
    '<section class="card">' + byModule(m).map(i => {
      const qCount = linkedQuestions(i).filter(q => q.kind !== 'P').length;
      return '<a href="#lesson/' + i + '" class="moduleRow">' + badge(S.done[i] ? 'circle-check' : 'book-open', S.done[i] ? 0 : 1) +
        '<div class="grow"><bdi>' + lessons[i].title + '</bdi><small>' + lessons[i].ref + ' · ' + qCount + ' سؤال حقيقي + 2 تدريب</small></div>' +
        tag(mastery(i)) + icon('chevron-left', 16) + '</a>';
    }).join('') + '</section>' +
    '<div class="row">' + link('exams/chapter/' + m, 'امتحان الوحدة الكامل', 'primary', 'timer') + '</div>';
}

function mastery(i) {
  const t = stats(bank.filter(q => q.l === i));
  return t.n ? (t.p >= 80 && t.count >= 2 ? 'متقن · ' : 'دقة ') + t.p + '%' : (S.done[i] ? 'اتذاكر' : 'جديد');
}

// Per-lesson embedded interactive quiz state across tabs in session
let lqFilter = 'all';
const lqSaved = {}; // qid -> { val, ok, revealed }

function lesson(i) {
  const l = lessons[i];
  if (!l) return learn(0);
  const allLinked = linkedQuestions(i);
  const lab = labFor[i];
  const vis = visualIndexFor(i);

  const filterLists = {
    all: allLinked,
    sheets: allLinked.filter(q => ['R', 'RS', 'S2', 'S3'].includes(q.kind)),
    exams: allLinked.filter(q => ['M', 'AQ', 'Z2'].includes(q.kind)),
    orig: allLinked.filter(q => ['O', 'T', 'N', 'C', 'P'].includes(q.kind))
  };
  if (!filterLists[lqFilter]?.length) lqFilter = 'all';
  const visibleQs = filterLists[lqFilter] || allLinked;

  const lqHtml = '<section class="lesson-quiz" id="lessonQuizSection">' +
    '<div class="spread"><h2>اختبر نفسك في «<bdi>' + esc(l.title) + '</bdi>» فورًا (' + allLinked.length + ' سؤال)</h2>' +
    (allLinked.length ? btn("startLessonExam(" + i + ")", 'امتحن كل أسئلة الدرس بالوقت', 'primary', 'timer') : '') + '</div>' +
    '<p class="muted">حلّ على طول هنا وهيتصحح فوراً مع شرح ليه الإجابة صح وليه كل اختيار تاني غلط:</p>' +
    '<div class="row tabs">' +
    [['all', 'الكل (' + filterLists.all.length + ')'],
     ['sheets', 'شيتات ومراجعة (' + filterLists.sheets.length + ')'],
     ['exams', 'كويزات وميدتيرم (' + filterLists.exams.length + ')'],
     ['orig', 'من عندنا ومسائل (' + filterLists.orig.length + ')']].map(([k, lbl]) =>
      '<button type="button" class="pill ' + (lqFilter === k ? 'active' : '') + '" onclick="lqFilter=\'' + k + '\';render(false)">' + lbl + '</button>'
    ).join('') + '</div>' +
    visibleQs.map(q => renderEmbeddedQ(q)).join('') +
    '</section>';

  return title('<bdi>' + l.title + '</bdi>', link('learn/' + l.m, modules[l.m], 'plain') + ' · <bdi>' + sourceLinks(l.ref) + '</bdi>', btn('toggleDone(' + i + ')', S.done[i] ? 'تمت المذاكرة ✓' : 'علّم الدرس كمكتمل', 'primary', 'check')) +
    '<div class="duo lesson"><article class="card">' +
    '<div class="kid-box"><b>' + icon('lightbulb', 19) + ' الشرح بالمصري البلدي (كأنك عيل صغير)</b><p>' + esc(l.kid) + '</p></div>' +
    '<h2>بيشتغل إزاي خطوة بخطوة؟</h2><p style="white-space:pre-line">' + esc(l.steps) + '</p>' +
    '<pre>' + esc(l.eq) + '</pre>' +
    '<h2>مثال محلول عشان الفهم يثبت</h2><p style="white-space:pre-line">' + esc(l.ex) + '</p>' +
    '<div class="exam-en-box"><b>' + icon('globe', 19) + ' بتيجي في السؤال إزاي بالإنجليزي؟ (الالفاظ اللي تصطادها)</b><p class="english" dir="auto">' + esc(l.exam_en) + '</p></div>' +
    '<div class="note warn"><b>فخاخ الامتحان وقواعد التصحيح</b><p style="white-space:pre-line">' + esc(l.trap) + '</p></div>' +
    '<h3>نموذج الإجابة بالإنجليزي (لأسئلة Essay / Case Study)</h3><p class="english" dir="ltr">' + esc(l.en) + '</p>' +
    '<details><summary>اختبر ذاكرتك بسرعة · <span dir="ltr">' + esc((window.RECALL_EN || [])[i] || l.recall) + '</span></summary>' + (window.RECALL_EN?.[i] ? '<p class="q-ar" dir="rtl">' + esc(l.recall) + '</p>' : '') + '<p>' + esc(l.steps) + '</p><p><b>الفخ:</b> ' + esc(l.trap) + '</p></details>' +
    lqHtml +
    '<div class="row" style="margin-top:24px;justify-content:space-between">' +
    (i ? link('lesson/' + (i - 1), '← الدرس السابق: ' + lessons[i - 1].title) : '<span></span>') +
    (i < lessons.length - 1 ? link('lesson/' + (i + 1), 'الدرس التالي: ' + lessons[i + 1].title + ' →', 'primary') : link('exams/final', 'فاينال تجريبي شامل →', 'primary')) +
    '</div></article>' +
    '<div><section class="card"><h2>تطبيق وإتقان الدرس</h2>' + tag(mastery(i)) +
    '<p>الدرس ده عليه <b>' + allLinked.length + ' سؤال</b> من مصادر الكلية والتوقعات. اضغط على معمل الحسابات أو الرسم التفاعلي لو حابب تشوف الأرقام بتتحرك.</p>' +
    '<div class="stack">' +
    link('bank/' + l.m + '/L/' + i, 'افتح أسئلة الدرس في البنك (' + allLinked.length + ')', 'primary', 'files') +
    (lab != null ? link('labs/' + lab, 'افتح معمل الحسابات: ' + labs[lab][0], '', 'calculator') : '') +
    (vis != null ? link('visual/' + vis, 'افتح الرسم التفاعلي بالخطوات', '', 'network') : '') +
    '</div></section>' +
    '<section class="card"><h3>تنقّل سريع لأسئلة الدرس</h3><div class="row">' + allLinked.slice(0, 28).map(q => link('study/' + q.id, q.id, 'mini' + (S.answers[q.id]?.ok === true ? ' opt-ok' : S.answers[q.id]?.ok === false ? ' opt-bad' : ''))).join('') + '</div></section>' +
    (l.m === 4 ? '<section class="card"><h3>أبحاث المرجع</h3>' + references(4) + '</section>' : '') +
    '</div></div>';
}

function renderEmbeddedQ(q) {
  const saved = lqSaved[q.id];
  const prevAnswer = S.answers[q.id];
  const statusTag = prevAnswer ? tag(prevAnswer.ok ? 'اتحل صح ✓' : 'غلطت فيه قبل كده ✗', prevAnswer.ok ? 'ok' : 'err') : '';
  const cardCls = saved ? (written(q) ? 'lq-card' : saved.ok ? 'lq-card ok-card' : 'lq-card bad-card') : 'lq-card';
  return '<div class="' + cardCls + '" id="lq_' + esc(q.id) + '">' +
    '<div class="spread">' + qmeta(q, false) + statusTag + '</div>' +
    (q.context ? '<details class="case" ' + (q.context.length < 700 ? 'open' : '') + '><summary>بيانات الحالة والسياق</summary><div class="english" dir="ltr">' + esc(q.context) + '</div></details>' : '') +
    '<h3 class="question" dir="ltr">' + esc(q.q) + '</h3>' +
    (q.q_ar ? '<p class="q-ar" dir="rtl">' + esc(q.q_ar) + '</p>' : '') +
    '<form onsubmit="submitEmbeddedQ(event,\'' + esc(q.id) + '\')">' +
    renderInputs(q, saved ? saved.val : '', !!saved) +
    (!saved
      ? '<div class="row" style="margin-top:12px"><button type="submit" class="primary">' + (written(q) ? 'اعرض الإجابة النموذجية' : 'صحّح وشوف الشرح') + '</button></div>'
      : '') +
    '</form>' +
    (saved ? solution(q, saved.val, false) +
      (written(q) ? '<div class="row" style="margin-top:10px">' + btn("rateEmbedded('" + esc(q.id) + "',1)", 'غطّيت النقط الصح ✓', 'primary') + btn("rateEmbedded('" + esc(q.id) + "',0)", 'هراجعها تاني') + '</div>' : '') +
      '<div class="row" style="margin-top:8px">' + btn("resetEmbedded('" + esc(q.id) + "')", 'حلّ السؤال ده تاني', 'plain', 'rotate-ccw') + '</div>'
    : '') +
    '</div>';
}

function submitEmbeddedQ(e, id) {
  e.preventDefault();
  const q = lookup[id];
  if (!q) return;
  const val = new FormData(e.target).get('answer');
  if (!written(q) && (val === null || String(val).trim() === '')) {
    toast('اختار إجابة أو اكتب الرقم الأول');
    return;
  }
  const ok = !written(q) && correct(q, val);
  if (!written(q)) record(q, ok);
  lqSaved[id] = { val: val ?? '', ok, revealed: true };
  const host = $('lq_' + id);
  if (host) host.outerHTML = renderEmbeddedQ(q);
  fixDir();
}

function resetEmbedded(id) {
  delete lqSaved[id];
  const host = $('lq_' + id);
  if (host && lookup[id]) host.outerHTML = renderEmbeddedQ(lookup[id]);
  fixDir();
}

function rateEmbedded(id, n) {
  const q = lookup[id];
  if (q) record(q, !!n);
  toast(n ? 'اتسجّل إنك أتقنت الحالة ✓' : 'اتضافت لدفتر المراجعة');
  render(false);
}

function toggleDone(i) {
  if (S.done[i]) delete S.done[i]; else S.done[i] = Date.now();
  save(); render(false); toast('اتحدّث تقدّم الدرس');
}

function qmeta(q, show = true) {
  const kName = kinds[q.kind] || kinds[q.id[0]] || 'سؤال';
  const fileStr = exactSourceFile(q);
  return '<div class="row meta">' + tag(q.id, ['AQ', 'Z2', 'M'].includes(q.kind) ? 'blue' : '') +
    '<small>' + kName + (q.page ? ' · ص ' + q.page : '') + '</small>' +
    (fileStr ? '<span class="src-file" title="اسم الملف المصدر">' + icon('files', 13) + '<bdi dir="ltr">' + esc(fileStr) + '</bdi></span>' : '') +
    (show ? '<bdi>' + esc(q.topic) + '</bdi>' : '') +
    tag(q.diff) + (q.ungraded ? tag('للمناقشة فقط', 'warn') : '') + '</div>';
}

function qrow(q) {
  return '<a class="qrow" href="#study/' + q.id + '">' + qmeta(q, false) + '<div dir="ltr">' + esc(q.q) + '</div>' +
    (q.q_ar ? '<small class="q-ar" dir="rtl">' + esc(q.q_ar) + '</small>' : '') +
    (S.answers[q.id] ? tag(S.answers[q.id].ok ? 'آخر حل صح ✓' : 'راجع السؤال ✗', S.answers[q.id].ok ? 'ok' : 'err') : '') + '</a>';
}

let filtered = [], limit = 25, lessonFilter = -1;
function bankPage(m = 0, k = '', i = -1) {
  lessonFilter = +i;
  limit = 25;
  return title(k === 'E' ? 'دفتر الأخطاء والمراجعة' : 'بنك الأسئلة الشامل (' + bank.length + ' سؤال)',
    k === 'L' && lessons[i] ? lessons[i].title : 'كل أسئلة الشيتات (1, 2, 3) + الميدتيرم + الكويزات (1,2,5,6,8 وكويز 2) + مسار الـ A + أسئلة من عندنا.',
    link('exams', 'ابدأ امتحان', 'primary', 'timer')) +
    '<div class="controls"><input id="term" type="search" placeholder="اكتب رقم السؤال (مثلاً QZ2 أو S2 أو M5) أو كلمة مفتاحية…" aria-label="البحث في الأسئلة" oninput="filterBank()">' +
    picker(m) +
    '<select id="kind" aria-label="المصدر" onchange="filterBank()">' + opts({ '': 'كل المصادر (' + bank.length + ')', ...kinds, H: 'الأعلى أهمية للفاينل', E: 'أخطائي للمراجعة', D: 'أسئلة بتنبيه/تريكة', B: 'الأسئلة المحفوظة', A: 'أسئلة الحالات التطبيقية (MCQ)', ...(+i >= 0 ? { L: 'أسئلة الدرس الحالي' } : {}) }, k) + '</select>' +
    '<select aria-label="الصعوبة" id="level" onchange="filterBank()">' + opts({ '': 'كل المستويات', أساسي: 'أساسي', متوسط: 'متوسط', متقدم: 'متقدم' }, '') + '</select></div>' +
    '<section class="card" id="list"></section>';
}

function matches(q, t) {
  return [q.id, q.topic, q.q, q.q_ar, exactSourceFile(q), q.context, q.why, ...(q.opts || [])].join(' ').toLowerCase().includes(t.toLowerCase());
}

function filterBank(more = false) {
  const m = +$('filterM').value, k = $('kind').value, d = $('level').value, t = $('term').value.trim();
  if (!more) limit = 25;
  const base = k === 'L' ? linkedQuestions(lessonFilter) : scope(m);
  filtered = base.filter(q =>
    (!d || q.diff === d) &&
    matches(q, t) &&
    (!k || k === q.kind || ({
      H: priority(q),
      E: S.answers[q.id]?.ok === false,
      D: (q.why || '').includes('⚠') || (q.why || '').includes('فخ') || (q.why || '').includes('قاعدة'),
      B: S.marks[q.id],
      A: q.kind === 'C' || /_C\d+$/.test(q.id) || (q.kind === 'R' && +q.id.slice(1) >= 94) || /^AQ\d+_5$/.test(q.id),
      L: true
    })[k])
  );
  $('list').innerHTML =
    '<div class="spread"><b>' + filtered.length + ' سؤال مطابق</b>' +
    (filtered.length ? btn("startCustomFromFilter()", 'امتحن في النتائج دي · حتى 25 سؤال', 'plain', 'shuffle') : '') + '</div>' +
    filtered.slice(0, limit).map(qrow).join('') +
    (filtered.length > limit ? btn('limit+=25;filterBank(true)', 'عرض 25 سؤال إضافي') : '') +
    (!filtered.length ? '<p>مفيش أسئلة مطابقة هنا؛ غيّر الفلتر أو جرّب تدريب تاني.</p>' : '');
  fixDir();
}

function startCustomFromFilter() {
  start('custom', Math.max(10, Math.min(filtered.length, 25) * 2), 1, false);
}

function written(q) { return (!q.opts || !q.opts.length) && q.kind !== 'N'; }
function correct(q, v) {
  if (q.kind === 'N') return closeEnough(v, q.a);
  if (v === undefined || v === null || String(v).trim() === '') return false;
  return String(q.a) === String(v);
}

function renderInputs(q, v = '', disabled = false, savedOk = null) {
  if (q.opts && q.opts.length) {
    return q.opts.map((o, i) => {
      const checked = String(v) === String(i);
      let cls = 'option';
      if (disabled) {
        if (i === q.a) cls += ' opt-ok';
        else if (checked && i !== q.a) cls += ' opt-bad';
      }
      return '<label class="' + cls + '" dir="auto"><input type="radio" name="answer" value="' + i + '" ' + (checked ? 'checked' : '') + ' ' + (disabled ? 'disabled' : '') + '><b>' + String.fromCharCode(65 + i) + '</b> <span dir="auto">' + esc(o) + '</span></label>';
    }).join('');
  }
  if (written(q)) {
    return '<textarea dir="auto" rows="4" aria-label="إجابتك" name="answer" ' + (disabled ? 'disabled ' : '') + 'placeholder="اكتب عناصر إجابتك أو حل المسألة وبعدين قارنها بالنموذج…">' + esc(v) + '</textarea>';
  }
  return '<input dir="ltr" type="number" name="answer" step="any" aria-label="ناتج المسألة" ' + (disabled ? 'disabled ' : '') + 'placeholder="الناتج العددي" value="' + esc(v) + '"><small>اكتب 4 أرقام معنوية على الأقل لو فيه كسور.</small>';
}

function question(q, v = '', exam = false, disabled = false) {
  const context = q.context ? '<details class="case" ' + (q.context.length < 850 || q.kind === 'R' ? 'open' : '') + '><summary>بيانات الحالة والسياق</summary><div class="english" dir="ltr">' + esc(q.context) + '</div></details>' : '';
  return qmeta(q, false) + context + '<h3 class="question" dir="ltr">' + esc(q.q) + '</h3>' +
    (q.q_ar ? '<p class="q-ar" dir="rtl">' + esc(q.q_ar) + '</p>' : '') + renderInputs(q, v, disabled);
}

function solution(q, v, showLessonLink = true) {
  const z = written(q), ok = correct(q, v);
  const ansText = q.opts && q.opts.length ? (String.fromCharCode(65 + q.a) + ' · ' + esc(q.opts[q.a])) : esc(typeof q.a === 'number' ? fmt(q.a) : q.a);
  return '<div class="solution"><div class="note ' + (!z && !ok && !q.ungraded ? 'warn' : '') + '"><b>' +
    (q.ungraded ? 'السؤال للمناقشة' : z ? 'نموذج الحل الرسمي' : ok ? 'إجابة صح ✓' : 'إجابة غلط ✗ · الصح هو:') + '</b>' +
    (z ? '' : '<p dir="auto"><b>' + ansText + '</b></p>') +
    '<p style="white-space:pre-line">' + esc(q.why) + '</p>' +
    (q.en ? '<p dir="ltr" class="english">' + esc(q.en) + '</p>' : '') + '</div>' +
    (q.opts && q.opts.length && q.wrong && q.wrong.some((w, idx) => idx !== q.a && w)
      ? '<details open><summary>ليه باقي الاختيارات غلط؟</summary>' + q.wrong.map((reason, i) => i === q.a ? '' : '<p><b>' + String.fromCharCode(65 + i) + ' · </b>' + esc(reason || 'غير مطابق للقاعدة.') + '</p>').join('') + '</details>'
      : '') +
    '<details><summary>القاعدة والفخ من الدرس · <bdi>' + esc(q.topic) + '</bdi></summary><pre>' + esc(lessons[q.l]?.eq || '') + '</pre><p>' + esc(lessons[q.l]?.trap || '') + '</p><p><small><b>الملف المصدر:</b> <bdi dir="ltr">' + esc(exactSourceFile(q)) + '</bdi>' + (q.page ? ' · صفحة ' + q.page : '') + '</small></p><small>' + sourceLinks(q.ref || '') + '</small></details>' +
    (showLessonLink ? '<div class="row" style="margin-top:8px">' + link('lesson/' + q.l, 'افتح شرح الدرس (' + lessons[q.l]?.title + ')', 'plain', 'book-open') + (q.related ? '<small>مقارنة: ' + esc(q.related) + '</small>' : '') + '</div>' : '') +
    '</div>';
}

let current;
function study(id, fresh = false) {
  if (!lookup[id]) return bankPage();
  const baseQ = lookup[id];
  const nVal = baseQ.kind === 'N' ? (fresh || S.answers[id]?.ok === false ? 2 + ((S.n[id] || current?.n || baseQ.n) - 1) % 8 : baseQ.n) : null;
  const q = current = variant(id, nVal);
  const seq = filtered.includes(baseQ) ? filtered : bank;
  const next = seq[(seq.indexOf(baseQ) + 1) % seq.length];
  return title('تدريب فردي · ' + q.id, modules[q.m] + ' — ' + link('lesson/' + q.l, lessons[q.l].title, 'plain'),
    btn('bookmarkQ(this,"' + q.id + '")', S.marks[q.id] ? 'محفوظ ✓' : 'حفظ السؤال', '', 'bookmark') + link('bank', 'بنك الأسئلة')) +
    '<section class="card reading"><form id="single" onsubmit="gradeOne(event)">' + question(q) +
    '<div class="row"><button type="submit" class="primary">' + (written(q) ? 'اعرض النموذج' : 'صحّح الإجابة') + '</button>' + link('study/' + next.id, 'السؤال التالي →') + '</div></form><div id="answerArea"></div></section>';
}

function bookmarkQ(b, id) { S.marks[id] = !S.marks[id]; b.textContent = S.marks[id] ? 'محفوظ ✓' : 'حفظ السؤال'; save(); }

function gradeOne(e) {
  e.preventDefault();
  const q = current, v = new FormData(e.target).get('answer');
  if ((v === null || !String(v).trim()) && !written(q)) { toast('اختار أو اكتب الإجابة الأول'); return; }
  e.target.querySelectorAll('input,textarea,button').forEach(b => b.disabled = true);
  if (!written(q)) record(q, correct(q, v));
  $('answerArea').innerHTML = solution(q, v) +
    (written(q) ? '<div class="row">' + btn('rateOne(1)', 'غطّيت العناصر ✓', 'primary') + btn('rateOne(0)', 'محتاج أراجع') + '</div>' : '') +
    (q.kind === 'N' ? btn('newNum()', 'جرّب المسألة بأرقام تانية', '', 'rotate-ccw') : '');
  fixDir();
  $('answerArea').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function rateOne(n) { record(current, !!n); $('answerArea').lastElementChild.innerHTML = tag('اتحفظ تقييمك الذاتي'); }
function newNum() { const id = current.id; S.n[id] = current.n; $('main').innerHTML = study(id, true); fixDir(); scrollTo(0, 0); }

// Full Exam Catalog
const examTypes = {
  rs1: ['شيت المراجعة الأول كامل (RS1)', 45, '36 سؤال رسمي من Revision Sheet 1 + Sec 5 + تمرين RNN', 'sheet'],
  revmcq: ['شيت المراجعة (93 سؤال اختياري R1–93)', 90, 'كل الـ 93 اختياري بتوع الـ 16 Case Study بتصحيح فوري وتفسير كل غلط', 'sheet'],
  revcases: ['شيت الـ 16 حالة كاملة (R1–113 · كلها MCQ)', 120, 'كل الـ 113 سؤال للشيت بالكامل اختياري من متعدد بتصحيح فوري وشرح كل غلط', 'sheet'],
  sheet2: ['الشيت التاني كامل (Sheet 2 · كله MCQ)', 50, '21 اختياري + 10 مسائل RNN/LSTM + 7 حالات تطبيقية (الكل اختياري بتصحيح فوري)', 'sheet'],
  sheet3: ['الشيت التالت كامل (Sheet 3 · كله MCQ)', 50, '19 اختياري + 12 سؤال Attention/Transformer + 6 حالات تلخيص طبي (الكل MCQ)', 'sheet'],
  mid: ['الميدتيرم الأصلي (M1–M32)', 60, 'الـ 32 سؤال الرسميين بتوع امتحان الميدتيرم', 'anu'],
  anuquizzes: ['كويزات قبل الميدتيرم (1 · 2 · 5 · 6 · 8)', 50, '30 سؤال وحساب Naive Bayes و TF-IDF وحالات الكويزات الرسمية الخمسة', 'anu'],
  quiz2all: ['كويز ٢ شامل (كل الـ 208 سؤال فريد)', 150, 'كل أسئلة نماذج كويز 2 الـ 12 بدون تكرار (من RNN لـ Transformers و BERT و GPT)', 'anu'],
  orig: ['امتحان الأسئلة المتوقعة ومن عندنا (ORIG 1–32)', 45, '32 سؤال عالي المستوى على Sec 2 و Sec 7 Code و Sec 8 v1/v2 و Beam/BLEU/BERT/GPT', 'extra'],
  final: ['فاينال تجريبي أ (شامل 60 سؤال)', 120, '46 اختياري من الـ 10 وحدات + 8 مسائل حسابية + 6 حالات تطبيقية', 'extra'],
  final2: ['فاينال تجريبي ب (تركيز ما بعد الميدتيرم)', 120, 'تركيز مكثف على RNN / LSTM / Seq2Seq / Transformers / Sec 8 / MT / BERT / GPT', 'extra'],
  atrack: ['امتحان مسار الـ A الكامل (T1–T36)', 60, '36 سؤال (12 حساب يدوي + 12 تشخيص أخطاء + 12 اختيار موديل)', 'extra'],
  chapter: ['اختبار وحدة محددة', 30, 'لحد 20 سؤال في الوحدة اللي تختارها من الـ 10 وحدات', 'extra'],
  diagnostic: ['اختبار تحديد المستوى السريع', 15, 'سؤال من كل وحدة (10 أسئلة) عشان تعرف نقط ضعفك فوراً', 'extra'],
  math: ['تحدّي المسائل والحسابات (N)', 60, '20 مسألة حسابية بأرقام بتتغير في كل محاولة', 'extra'],
  cases: ['امتحان الحالات التطبيقية (20 حالة MCQ)', 45, 'كل الـ 20 حالة تطبيقية على الـ 10 وحدات كاختيار من متعدد وتصحيح فوري', 'extra'],
  errors: ['إعادة حل أخطائي السابقة', 30, 'يجمع لحد 25 سؤال غلطت فيهم قبل كده عشان تثبّتهم', 'extra'],
  custom: ['تدريب من نتائج البحث / الدرس', 30, 'مجموعة أسئلة مخصصة', 'hidden']
};

for (let n = 1; n <= 12; n++) {
  examTypes['quiz2m' + n] = ['كويز ٢ · نموذج ' + n + ' (Model ' + n + ')', 30, 'الـ 21 سؤال الرسميين في Model ' + n + ' من NLPQuiz2.pdf بالترتيب الحقيقي', 'q2m'];
}

function examPage(k, m = 1) {
  const activeHtml = S.active ? '<section class="card spread warn"><b>عندك امتحان شغّال دلوقتي (' + esc(examTypes[S.active.k]?.[0] || '') + ')</b><div class="row">' + link('quiz', 'كمّل الامتحان', 'primary') + btn('abandonExam()', 'إلغاء الامتحان الحالي') + '</div></section>' : '';

  if (k === 'quiz2') {
    return title('نماذج كويز ٢ كاملة (Models 1–12)', 'كل نموذج فيه 21 سؤال بالظبط زي PDF الكلية (أو امتحن الـ 208 سؤال كلهم بدون تكرار)', link('exams', '← رجوع لكل الامتحانات')) +
      activeHtml +
      '<section class="card"><div class="spread"><h2>الشامل: كل الـ 208 سؤال الفريد</h2>' + link('exams/quiz2all', 'امتحن الـ 208 سؤال', 'primary', 'target') + '</div><p>يجمع كل الأسئلة الفريدة عبر الـ 12 نموذج بدون ما يعيد عليك سؤال مكرر.</p></section>' +
      '<div class="grid3">' + Array.from({ length: 12 }, (_, idx) => {
        const n = idx + 1;
        return '<a href="#exams/quiz2m' + n + '" class="card item"><div class="spread">' + badge('files', n) + tag('21 سؤال', 'blue') + '</div><h3>Model ' + n + '</h3><small>كويز ٢ الرسمي نموذج ' + n + '</small></a>';
      }).join('') + '</div>';
  }

  let setupCard = '';
  if (examTypes[k]) {
    setupCard = '<section class="card"><h2>' + examTypes[k][0] + '</h2><p>' + examTypes[k][2] + '</p>' +
      '<form class="controls" onsubmit="event.preventDefault();start(\'' + k + '\',+this.minutes.value,' + (k === 'chapter' ? '+this.unit.value' : 1) + ',this.instant.checked)">' +
      (k === 'chapter' ? '<select aria-label="الوحدة" name="unit">' + opts(Object.fromEntries(modules.map((v, i) => [i, v]).slice(1)), m) + '</select>' : '') +
      '<label>المدة بالدقايق <input name="minutes" type="number" required min="1" max="300" value="' + examTypes[k][1] + '"></label>' +
      '<label class="row" style="cursor:pointer"><input type="checkbox" name="instant" checked> <span>تصحيح فوري سؤال بسؤال (ورّيني الصح والغلط وليه على طول)</span></label>' +
      '<button type="submit" class="primary">ابدأ الامتحان دلوقتي</button></form>' +
      '<small>لو لغيت «التصحيح الفوري»، هتحل كأنه امتحان حقيقي بالمؤقت وتستلم النتيجة الكاملة بعد التسليم.</small></section>';
  }

  const renderGroup = (heading, cat) => {
    const entries = Object.entries(examTypes).filter(([, v]) => v[3] === cat);
    return '<h2 style="margin:24px 0 12px">' + heading + '</h2><div class="grid3">' + entries.map(([id, [n, t, p]], j) =>
      '<a href="#exams/' + id + '" class="card item"><div class="spread">' + badge(cat === 'sheet' ? 'files' : cat === 'anu' ? 'clipboard-check' : 'target', j) + tag(t + ' دقيقة') + '</div><h3>' + n + '</h3><small>' + p + '</small></a>'
    ).join('') + '</div>';
  };

  const q2ModelsBanner = '<section class="card"><div class="spread"><h2>نماذج كويز ٢ الفردية (Model 1 .. Model 12)</h2>' + link('exams/quiz2', 'اختار أي نموذج (1–12) ←', 'primary') + '</div><div class="row">' +
    Array.from({ length: 12 }, (_, idx) => link('exams/quiz2m' + (idx + 1), 'Model ' + (idx + 1), 'mini')).join('') + '</div></section>';

  return title('الامتحانات والشيتات الكاملة', 'امتحن أي شيت أو كويز أو ميدتيرم أو أسئلة من عندنا، وشوف كل غلط سببه إيه وصح ليه') +
    activeHtml + setupCard +
    renderGroup('1. الشيتات الرسمية وشيتات المراجعة', 'sheet') +
    renderGroup('2. الامتحانات والكويزات الرسمية', 'anu') +
    q2ModelsBanner +
    renderGroup('3. أسئلة من عندنا · مسار الـ A · محاكاة الفاينل', 'extra');
}

function buildTest(k, m = 1) {
  const pool = bank.filter(q => !q.ungraded);
  const mc = pool.filter(q => q.opts && q.opts.length);
  const math = pool.filter(q => q.kind === 'N');
  const openCases = pool.filter(written);
  const pick = (a, n) => shuffle(a).slice(0, n);

  if (k.startsWith('quiz2m')) {
    const modelNum = k.slice(6);
    const ids = (window.quiz2Models || {})[modelNum] || [];
    return ids.map(id => lookup[id]).filter(Boolean);
  }
  switch (k) {
    case 'rs1': return bank.filter(q => q.kind === 'RS');
    case 'revmcq': return bank.filter(q => q.kind === 'R' && q.opts && q.opts.length);
    case 'revcases': return bank.filter(q => q.kind === 'R');
    case 'sheet2': return bank.filter(q => q.kind === 'S2');
    case 'sheet3': return bank.filter(q => q.kind === 'S3');
    case 'mid': return bank.filter(q => q.kind === 'M');
    case 'anuquizzes': return bank.filter(q => q.kind === 'AQ');
    case 'quiz2all': return bank.filter(q => q.kind === 'Z2');
    case 'orig': return bank.filter(q => q.kind === 'O');
    case 'diagnostic': return modules.slice(1).map((_, j) => pick(mc.filter(q => q.m === j + 1), 1)[0]).filter(Boolean);
    case 'chapter': return pick(pool.filter(q => q.m === +m), 20);
    case 'final': return [...shuffle(modules.slice(1).flatMap((_, j) => pick(mc.filter(q => q.m === j + 1 && q.kind !== 'P' && q.kind !== 'C'), 5))), ...pick(math, 6), ...pick(mc.filter(q => q.kind === 'C'), 4)].slice(0, 60);
    case 'final2': {
      const post = mc.filter(q => q.m >= 6 && q.kind !== 'P');
      const secPre = mc.filter(q => q.l === 84 || q.kind === 'O');
      return [...shuffle([...pick(post, 40), ...pick(secPre, 10)]), ...pick(math.filter(q => q.m >= 6), 6), ...pick(mc.filter(q => ['S2', 'S3'].includes(q.kind) && /_C\d+$/.test(q.id)), 4)];
    }
    case 'math': return pick(math, 20);
    case 'cases': return pick(mc.filter(q => q.kind === 'C'), 20);
    case 'errors': return pick(pool.filter(q => S.answers[q.id]?.ok === false), 25);
    case 'atrack': return shuffle(bank.filter(q => q.kind === 'T'));
    case 'lesson': return linkedQuestions(+m).slice(0, 25);
    default: return pick(filtered, 25);
  }
}

function startLessonExam(lessonIdx) {
  start('lesson', 25, lessonIdx, true);
}

function abandonExam() {
  if (!confirm('متأكد عايز تقفل الامتحان المفتوح من غير تسليم؟')) return;
  S.active = null; save(); render();
}

function start(k, min = 30, m = 1, instant = true) {
  if (S.active) { toast('عندك امتحان شغّال دلوقتي — كمّله أو الغيه الأول'); go('quiz'); return; }
  const a = buildTest(k, m);
  if (!a.length) { toast('مفيش أسئلة متاحة في الاختيار ده'); return; }
  const customTitle = k === 'lesson' && lessons[m] ? 'اختبار درس: ' + lessons[m].title : (examTypes[k]?.[0] || 'اختبار مخصص');
  const test = S.active = {
    k, title: customTitle, ids: a.map(q => q.id),
    values: {}, flags: {}, ratings: {}, checked: {}, nums: {},
    pos: 0, instant: !!instant, end: Date.now() + min * 60000
  };
  for (const q of a) if (q.kind === 'N') test.nums[q.id] = 2 + (((S.n[q.id] ?? q.n) - 2 + 1 + Math.floor(Math.random() * 7)) % 8);
  save();
  go('quiz');
}

function quiz() {
  const t = S.active;
  if (!t) return examPage();
  const id = t.ids[t.pos];
  const q = variant(id, t.nums[id]);
  if (!q) return examPage();
  const isChecked = !!t.checked?.[id];
  const curVal = t.values[id] ?? '';

  return title(t.title || examTypes[t.k]?.[0] || 'الامتحان',
    'سؤال ' + (t.pos + 1) + ' من ' + t.ids.length + (t.instant ? ' · تصحيح فوري مفعّل' : ''),
    '<strong class="timer" dir="ltr" id="timer"></strong>' + btn('abandonExam()', 'إنهاء وإلغاء', 'plain')) +
    '<div class="duo"><section class="card">' +
    '<form id="examForm" onsubmit="return false" oninput="cacheExam(event)">' + question(q, curVal, true, isChecked) + '</form>' +
    (t.instant && !isChecked ? '<div class="row" style="margin-bottom:14px">' + btn('checkCurrentInstant()', 'تأكيد وتصحيح السؤال ده فوراً ✓', 'primary', 'check') + '</div>' : '') +
    (isChecked ? '<div id="instantSol">' + solution(q, curVal, true) + '</div>' : '') +
    '<div class="spread">' +
    '<div class="row">' + btn('move(-1)', '← السابق') + btn('flag()', 'للمراجعة', t.flags[id] ? 'warn' : '', 'flag') + '</div>' +
    '<div class="row">' + (t.pos < t.ids.length - 1 ? btn('move(1)', 'التالي →', isChecked || !t.instant ? 'primary' : '') : btn('finish()', 'تسليم الامتحان وعرض النتيجة', 'primary')) + '</div>' +
    '</div></section>' +
    '<section class="card"><h3>التنقّل السريع</h3><div class="row nums">' + t.ids.map((x, j) => {
      let cls = '';
      if (t.flags[x]) cls += 'warn ';
      else if (t.checked?.[x]) cls += (correct(variant(x, t.nums[x]), t.values[x]) ? 'opt-ok ' : 'opt-bad ');
      else if (t.values[x] !== undefined && String(t.values[x]).trim() !== '') cls += 'answered ';
      if (t.pos === j) cls += 'focus';
      return btn('jump(' + j + ')', j + 1, cls);
    }).join('') + '</div><p style="margin-top:10px"><small>أخضر غامق: متجاوب · أحمر/أخضر: متصحّح · برتقالي: علامة للمراجعة</small></p>' +
    btn('finish()', 'تسليم الامتحان', 'primary') + '</section></div>';
}

function checkCurrentInstant() {
  const t = S.active;
  if (!t) return;
  const id = t.ids[t.pos], q = variant(id, t.nums[id]), v = t.values[id];
  if (!written(q) && (v === undefined || String(v).trim() === '')) { toast('اختار أو اكتب الإجابة الأول'); return; }
  t.checked = t.checked || {};
  t.checked[id] = true;
  if (!written(q)) record(q, correct(q, v));
  save(); render(false);
}

function cacheExam(e) {
  const t = S.active;
  if (!t) return;
  const id = t.ids[t.pos];
  if (t.checked?.[id]) return;
  t.values[id] = e.target.value;
  save();
  const b = document.querySelector('.nums .focus');
  if (b) b.classList.toggle('answered', !!String(e.target.value).trim());
}

function jump(j) { S.active.pos = j; save(); render(); }
function move(n) { jump(Math.max(0, Math.min(S.active.pos + n, S.active.ids.length - 1))); }
function flag() { const t = S.active, id = t.ids[t.pos]; t.flags[id] = !t.flags[id]; save(); render(false); }

function finish(auto = false) {
  const t = S.active;
  if (!t) return;
  const blank = t.ids.filter(id => !String(t.values[id] ?? '').trim()).length;
  if (!auto && blank > 0 && !confirm('فاضل ' + blank + ' سؤال من غير إجابة. عايز تسلّم الامتحان دلوقتي؟')) return;
  S.active = null;
  t.date = Date.now();
  t.auto = auto;
  S.history.unshift(t);
  S.history = S.history.slice(0, 50);
  for (const id of t.ids) {
    if (!t.checked?.[id]) {
      const q = variant(id, t.nums[id]);
      if (q && !written(q)) record(q, correct(q, t.values[id]));
    }
  }
  save();
  go('result/0');
}

function result(i) {
  const t = S.history[i];
  if (!t) return examPage();
  const qs = t.ids.map(id => variant(id, t.nums[id])).filter(Boolean);
  const graded = qs.filter(q => !written(q) && !q.ungraded);
  const good = graded.filter(q => correct(q, t.values[q.id]));
  const wr = qs.filter(written);
  const bad = graded.filter(q => !good.includes(q));

  return title(t.title || examTypes[t.k]?.[0] || 'النتيجة', t.auto ? 'الوقت خلص واتسلّمت إجاباتك تلقائياً' : 'نتيجة المحاولة والتفسير الكامل', link('analytics', 'كل المحاولات') + link('mistakes', 'دفتر الأخطاء')) +
    '<section class="card"><h2>' + (graded.length ? 'الدرجة الآلية: ' + good.length + ' من ' + graded.length + ' (' + percent(good.length, graded.length) + '%)' : 'تقييم ذاتي للأسئلة المقالية') + '</h2>' +
    bar(percent(good.length, graded.length)) +
    (wr.length ? '<p>الأسئلة الكتابية: ' + wr.filter(q => t.ratings[q.id]).length + ' مكتملة من ' + wr.length + '، باقي ' + wr.filter(q => t.ratings[q.id] == null).length + ' للتقييم.</p>' : '') +
    (bad.length ? '<p>الوحدات اللي ظهر فيها غلطات:</p><div class="row">' + [...new Set(bad.map(q => q.m))].map(m => link('learn/' + m, 'راجع ' + modules[m], 'plain')).join('') + '</div>' : '<p>عاش يا بطل! مفيش ولا غلطة في الأسئلة الآلية!</p>') +
    '</section>' +
    qs.map((q, j) => {
      const isOk = good.includes(q);
      return '<details class="card review" ' + (!isOk || written(q) ? 'open' : '') + '><summary>' +
        tag(q.id) + ' ' +
        (q.ungraded ? tag('للمناقشة', 'warn') : written(q) ? (t.ratings[q.id] == null ? tag('قيّم نفسك') : t.ratings[q.id] ? tag('صح ✓', 'ok') : tag('محتاج مراجعة', 'err')) : isOk ? tag('صح ✓', 'ok') : tag('خطأ ✗', 'err')) +
        ' · <bdi>' + esc(q.topic) + '</bdi></summary>' +
        (q.context ? '<p class="english" dir="ltr">' + esc(q.context) + '</p>' : '') +
        '<h3 dir="ltr">' + esc(q.q) + '</h3>' +
        (q.q_ar ? '<p class="q-ar" dir="rtl">' + esc(q.q_ar) + '</p>' : '') +
        (q.opts || []).map((s, k) => '<div dir="auto"><b>' + String.fromCharCode(65 + k) + '</b> · ' + esc(s) + '</div>').join('') +
        '<p>إجابتك: <bdi>' + esc((q.opts || [])[t.values[q.id]] ?? (t.values[q.id] || 'لم يتم الإجابة')) + '</bdi></p>' +
        solution(q, t.values[q.id]) +
        (written(q) && t.ratings[q.id] == null ? '<div class="row" style="margin-top:10px">' + btn('selfRate(' + i + ',' + j + ',1)', 'غطّيت النقط ✓', 'primary') + btn('selfRate(' + i + ',' + j + ',0)', 'محتاج أراجعها') + '</div>' : '') +
        '</details>';
    }).join('');
}

function selfRate(i, j, v) {
  const t = S.history[i];
  if (!t) return;
  const id = t.ids[j];
  t.ratings[id] = v;
  if (lookup[id]) record(lookup[id], !!v);
  render(false);
}

function labPage(i, practice) {
  i = Math.max(0, Math.min(labs.length - 1, +i || 0));
  const [name, labels, vals, calc, out] = labs[i];
  return title('معمل الحسابات (20 أداة تفاعلية)', 'غيّر الأرقام وشوف خطوات الحل بإيدك. التقريب للعرض بعد الحساب.', link('library/formula', 'ورقة القوانين', '', 'sigma')) +
    '<div class="controls"><select aria-label="اختيار الحاسبة" dir="ltr" onchange="go(\'labs/\'+this.value+\'/' + (practice ? 1 : 0) + '\')">' + opts(labs.map(l => l[0]), i) + '</select>' +
    link('labs/' + i + '/0', 'حل بالخطوات', !practice ? 'primary' : '') +
    link('labs/' + i + '/1', 'اختبر نفسك في الرقم', practice ? 'primary' : '') + '</div>' +
    '<div class="duo reverse"><form id="labForm" class="card stack" onsubmit="runLab(event,' + i + ',' + (practice ? 'true' : 'false') + ')">' +
    '<h2 dir="ltr">' + name + '</h2><small>افصل الأرقام بمسافة، وصفوف المصفوفة بـ <bdi>;</bdi> واستخدم النقطة العشرية.</small>' +
    labels.split('|').map((l, j) => '<label>' + l + (String(vals[j]).length > 45 ? '<textarea dir="ltr" rows="5" name="v' + j + '" required>' + esc(vals[j]) + '</textarea>' : '<input required dir="ltr" name="v' + j + '" value="' + esc(vals[j]) + '">') + '</label>').join('') +
    (practice ? '<label>اكتب ' + out + '<input name="guess" required dir="ltr"></label><small>لو متجه اكتب القيم بالترتيب بمسافات.</small>' : '') +
    '<button type="submit" class="primary">' + (practice ? 'صحّح إجابتي' : 'احسب بالخطوات') + '</button></form>' +
    '<section class="card"><h2>طريقة الحل والناتج</h2><div id="labResult" aria-live="polite">المطلوب · ' + out + '</div></section></div>';
}

function schedule() {
  const rows = [], w = weak().find(v => v.p < 80)?.m || 8;
  const add = (day, slot, label, to, m = 0) => {
    const id = String(day) + '_' + slot;
    if (m && byModule(m).every(i => S.done[i]) && !S.tasks[id]) {
      label = 'اختبار استرجاع سريع · ' + modules[m]; to = 'exams/chapter/' + m;
    }
    rows.push({ day: String(day), slot, label, to, id });
  };
  // Tonight & Tomorrow morning Final Cram Plan (26 Evening & 27 Morning)
  add(26, '18:00', 'الأساسيات + Preprocessing + Sec 2 NN Basics + حل كويزات (1,2,5,6,8)', 'exams/anuquizzes');
  add(26, '19:00', 'Embeddings + Language Modeling + PPL (المقارنة وتريكات L3-L4)', 'learn/4');
  add(26, '19:45', 'RNN/BPTT/Vanishing-Clipping/LSTM/GRU + كود PyTorch Sec 7', 'lesson/85');
  add(26, '20:30', 'قلب الفاينل: Transformers + Sec 8 v1/v2 + Wide/Narrow + Decoder Wiring', 'lesson/86');
  add(26, '21:15', 'امتحن الشيت التاني كامل (Sheet 2) والشيت التالت (Sheet 3) وشيت المراجعة 1', 'exams/sheet2');
  add(26, '22:00', 'Beam Search (k=2) + BLEU BP + BERT (MLM 80/10/10, ELECTRA) + GPT/T5', 'learn/9');
  add(26, '22:45', 'كويز ٢: امتحن على الأقل نموذجين أو امتحان الـ 208 سؤال', 'exams/quiz2');
  add(26, '23:30', 'الأسئلة المتوقعة ومن عندنا (ORIG 1–32) + مراجعة الفخاخ', 'exams/orig');
  add(27, '08:00', 'فطار كويس وتجهيز حاجات اللجنة', '');
  add(27, '08:30', 'مراجعة ورقة القوانين + معمل الحسابات بالورقة والقلم', 'library/formula');
  add(27, '09:15', 'تصفّح دفتر الأخطاء وملخص آخر ليلة', 'library/last');
  add(27, '10:00', 'اقفل الشاشات وريح ذهنك وانطلق للكلية بدري', '');
  add(27, '11:00', 'امتحان الفاينل — بالتوفيق يا بشمهندس!', '');
  return rows;
}

function taskRow(t) {
  return '<div class="task"><input type="checkbox" aria-label="' + esc(t.label) + '" ' + (S.tasks[t.id] ? 'checked' : '') + ' onchange="S.tasks[\'' + t.id + '\']=this.checked;save();render(false)"><div><small><bdi>' + t.slot + '</bdi></small>' + (t.to ? '<a href="#' + t.to + '">' + t.label + '</a>' : t.label) + '</div></div>';
}

function plan() {
  return title('خطة ليلة الامتحان (26–27 ديسمبر)', 'الامتحان بكرة الأحد 27 ديسمبر الساعة 11:00 صباحاً بتوقيت القاهرة') +
    '<div class="card"><p>خطة مركّزة على قد الساعات الباقية لحد بكرة الساعة 11 ص: ركّز في البداية على الدروس اللي بتتلخبط فيها، وحلّ بعد كل جزئية أسئلتها جوه صفحة الدرس نفسها، وبعدين خد امتحانات الشيت التاني والتالت والمراجعة 1 وكويز 2 والأسئلة المتوقعة.</p>' +
    '<div class="row">' + link('library/last', 'ملخص الساعات الأخيرة', 'primary', 'flame') + link('library/trap', 'ورقة الفخاخ', '', 'shield-alert') + link('exams/sheet2', 'ابدأ بـ Sheet 2', '', 'files') + '</div></div>' +
    '<div class="grid"><section class="card"><h2>النهارده بالليل · السبت 26 ديسمبر</h2>' + schedule().filter(t => t.day === '26').map(taskRow).join('') + '</section>' +
    '<section class="card"><h2>بكرة الصبح · الأحد 27 ديسمبر (قبل 11:00)</h2>' + schedule().filter(t => t.day === '27').map(taskRow).join('') + '</section></div>';
}

const atrackSections = {
  calc: {
    name: 'حسابات بإيدك', en: 'Hand calculations', icon: 'calculator', goal: '85%+',
    desc: 'Cosine similarity · Scaled Dot-Product QKV · Attention weights و context vector · Perplexity · Naive Bayes + Laplace · Beam k=2 · BLEU BP · SGNS.',
    cheat: 'cos = (u·v)/(‖u‖‖v‖) · att = softmax(QKᵀ/√d_k)V · context = Σ αᵢvᵢ · PPL = exp(avg NLL) · NB = P(c)∏(cnt+1)/(N_c+|V|) · BLEU BP = min(1, e^{1−r/c})',
    trap: 'أشهر 4 فخاخ: نسيان √d_k، نسيان تشيل ! و OOV في Naive Bayes، ضرب exp مرتين، وعكس البسط والمقام في BLEU BP!'
  },
  diag: {
    name: 'إيه سبب المشكلة؟', en: 'Diagnosis', icon: 'brain-circuit', goal: '80%+',
    desc: 'أسئلة تشخيص الأخطاء: Bidirectional في التوليد، نسيان Shifted target، Data leakage، Exposure bias، Vanishing vs Exploding، Softmax saturation [10,20,30,40]، Overfitting 98 pairs.',
    cheat: 'اسأل: هل المستقبل اتسرب؟ هل الهدف اتزاح؟ هل فيه OOV/<PAD> متجاهل بالخطأ؟ هل التوزيع وقت الاختبار اتغير عن Teacher Forcing؟ هل الإشارة بتختفي (LSTM) ولا بتنفجر (Clip)؟',
    trap: 'Gradient clipping عمره ما بيحل Vanishing gradients! ومقارنة Perplexity بقاموسين مختلفين غلط!'
  },
  case: {
    name: 'Case Study: اختار الموديل', en: 'Model selection', icon: 'messages-square', goal: '80%+',
    desc: 'لكل سيناريو طبي/تجارى/إخبارى: اختار التمثيل والموديل (TF-IDF/NB vs Embeddings vs Seq2Seq+Attn vs Transformer vs BERT vs GPT) مع التبرير والتقييم.',
    cheat: 'قيد السرعة والشفافية + داتا قليلة → TF-IDF + NB/LogReg | توليد نص أو إكمال → GPT Causal Decoder | فهم وتصنيف واستخراج Span → BERT Bidirectional Encoder | ترجمة وتلخيص Seq2Seq → Encoder-Decoder + Attention.',
    trap: 'BERT مش بيولّد جمل حرة! GPT مش بيبص على يمين الكلمة! والملف الطبي أو القانوني لازم يتقيّم غير الـ Accuracy المجردة.'
  }
};

function atrackStats(s) { return stats(bank.filter(q => q.s === s)); }

function atrackBanner() {
  const all = bank.filter(q => q.kind === 'T'), t = stats(all);
  return '<section class="card atrackBanner"><div class="spread"><h2>' + icon('target') + ' مسار الـ A · Final A-Track</h2>' + tag(t.count + ' من ' + all.length + ' اتحلّت') + '</div>' +
    '<p>مقسّم لـ 3 أجزاء على أسلوب الأسئلة الصعبة: <b>12 حساب يدوي + 12 تشخيص «إيه سبب المشكلة؟» + 12 حالة اختيار موديل</b>.</p>' +
    bar(percent(t.count, all.length)) +
    '<div class="row">' + link('atrack', 'افتح مسار الـ A', 'primary', 'target') + link('exams/atrack', 'امتحان 36 سؤال', '', 'timer') + link('exams/mid', 'الميدتيرم الأصلي M1–M32', '', 'files') + '</div></section>';
}

function atrackPage(section) {
  const all = bank.filter(q => q.kind === 'T'), midT = stats(bank.filter(q => q.kind === 'M'));
  const head = title('مسار الـ A (T1–T36)', 'Final A-Track · تركيز على أعلى درجات المسائل والتشخيص والحالات', link('exams/atrack', 'امتحان المسار كامل', 'primary', 'timer') + link('library/formula', 'ورقة القوانين', '', 'sigma'));
  const gates = '<section class="card"><h2>مؤشرات جاهزيتك</h2><div class="grid gates">' +
    Object.entries(atrackSections).map(([k, v]) => { const s = atrackStats(k); return '<div class="gate"><b>' + v.name + '</b><strong dir="ltr">' + (s.n ? s.p + '%' : '—') + '</strong><small>الهدف ' + v.goal + ' · اتحل ' + s.count + ' من 12</small>' + bar(s.p) + '</div>'; }).join('') +
    '<div class="gate"><b>الميدتيرم الأصلي</b><strong dir="ltr">' + (midT.n ? midT.p + '%' : '—') + '</strong><small>الهدف 28/32 في ساعة</small>' + bar(midT.p) + '</div></div></section>';
  const cards = '<div class="grid3">' + Object.entries(atrackSections).map(([k, v], idx) => {
    const s = atrackStats(k);
    return '<section class="card item"><div class="spread">' + badge(v.icon, idx) + tag('هدف ' + v.goal) + '</div><h3>' + v.name + '</h3><small dir="ltr">' + v.en + '</small><p>' + v.desc + '</p>' + bar(percent(s.count, 12)) + '<div class="row">' + link('atrack/' + k, 'ابدأ التدريب', 'primary', 'circle-play') + '</div></section>';
  }).join('') + '</div>';

  if (!atrackSections[section]) return head + gates + cards;
  const v = atrackSections[section], qs = all.filter(q => q.s === section), s = atrackStats(section);
  return head + '<div class="row tabs">' + link('atrack', 'المسار كله') + Object.entries(atrackSections).map(([k, x]) => link('atrack/' + k, x.name, k === section ? 'primary' : '')).join('') + '</div>' +
    '<section class="card"><div class="spread"><h2>' + v.name + '</h2>' + tag('دقة: ' + (s.n ? s.p + '%' : 'لسه')) + '</div><p>' + v.desc + '</p><pre dir="auto">' + esc(v.cheat) + '</pre><div class="note warn"><b>خد بالك</b><p>' + v.trap + '</p></div></section>' +
    '<section class="card"><h2>الأسئلة (' + qs.length + ')</h2>' + qs.map(qrow).join('') + '</section>';
}

function atrackSheet() {
  return '<div class="controls">' + btn('print()', 'اطبع الورقة', '', 'printer') + link('atrack', 'مسار الـ A', 'primary', 'target') + '</div>' +
    Object.values(atrackSections).map(v => '<article class="card summary"><h2>' + v.name + ' <small dir="ltr">' + v.en + '</small></h2><p>' + v.desc + '</p><pre dir="auto">' + esc(v.cheat) + '</pre><p><b>الفخ:</b> ' + v.trap + '</p></article>').join('');
}

function references(n = refs.length) {
  return '<div class="row" dir="ltr">' + refs.slice(0, n).map(([name, url]) => '<a class="source" target="_blank" rel="noopener" href="' + url + '">' + name + '</a>').join('') + '</div>';
}

const resources = {
  summary: 'ملخّص المنهج',
  last: 'أهم دروس آخر ليلة',
  formula: 'ورقة القوانين',
  compare: 'مقارنات متشابهة',
  trap: 'فخاخ الامتحان',
  arch: 'خريطة المعماريات',
  atrack: 'ورقة مسار الـ A',
  gloss: 'قاموس بالبلدي',
  slides: 'تصفح السلايدات',
  sources: 'المصادر والأرقام'
};

const comparisons = [
  [11, 12], [13, 14], [17, 20], [21, 23], [25, 26], [28, 29], [30, 31], [35, 36],
  [38, 39], [42, 43], [45, 46], [47, 48], [50, 51], [53, 54], [55, 56], [58, 86],
  [60, 61], [64, 65], [66, 67], [68, 70], [71, 72], [75, 81], [78, 82]
];

function compare() {
  return comparisons.map(([i1, i2]) => '<div class="grid">' + [i1, i2].map(i => {
    const l = lessons[i];
    return '<article class="card"><h3 dir="ltr">' + esc(l.title) + '</h3><p><b>بالبلدي:</b> ' + esc(l.kid) + '</p><p><b>الفخ:</b> ' + esc(l.trap) + '</p>' + link('lesson/' + i, 'افتح الدرس كامل', 'plain') + '</article>';
  }).join('') + '</div>').join('');
}

function slidesView(docKey = '1', focusPage = 1) {
  const docList = Object.entries(slides || {});
  if (!slides[docKey]) docKey = docList[0]?.[0] || '1';
  const [fname, pages] = slides[docKey] || ['—', []];
  return title('تصفح محتوى السلايدات والمحاضرات', 'ملف: ' + fname + ' (' + pages.length + ' صفحة)', link('learn', 'رجوع للمنهج')) +
    '<div class="row tabs">' + docList.map(([k, [fn]]) => '<a href="#slides/' + k + '/1" class="pill ' + (k === docKey ? 'active' : '') + '">' + esc(fn.replace('.pdf', '')) + '</a>').join('') + '</div>' +
    '<div class="card"><p class="muted">المسار الأصلي للـ PDF على جهازك: <code dir="ltr">D:\\universty courses\\4\\1\\NLP\\Lectures\\' + esc(fname) + '</code></p></div>' +
    pages.map((txt, idx) => {
      const pNum = idx + 1;
      return '<article class="card summary ' + (+focusPage === pNum ? 'verify' : '') + '" id="slide_p_' + pNum + '"><div class="spread"><b>صفحة ' + pNum + ' من ' + pages.length + '</b>' + tag(fname, 'blue') + '</div><p class="english" dir="auto" style="margin-top:8px;white-space:pre-line">' + esc(txt || '(صفحة غلاف أو رسم توضيحي)') + '</p></article>';
    }).join('');
}

function sourcesView() {
  const byK = Object.entries(kinds).map(([k, name]) => '<div class="spread statline"><b>' + name + '</b>' + tag(bank.filter(q => q.kind === k).length + ' سؤال') + '</div>').join('');
  return '<section class="card"><h2>تغطية كل مصادر المادة (' + bank.length + ' سؤال · ' + lessons.length + ' درس)</h2><p>المنصة بتغطي كل ملفات الدكتور والسكاشن والأكواد والشيتات والكويزات القديمة الـ 5 وكويز ٢ الـ 12 نموذج:</p>' + byK +
    '<h3 style="margin-top:18px">ملفات المحاضرات والسكاشن المرجعية</h3>' +
    Object.entries(slides).map(([k, [f, p]]) => '<a class="moduleRow" href="#slides/' + k + '/1"><bdi class="grow">' + f + '</bdi>' + tag(p.length + ' صفحة') + '</a>').join('') +
    '<h3 style="margin-top:18px">أبحاث المنهج</h3>' + references() + '</section>';
}

function library(k = 'summary', m = 0) {
  const head = title('مكتبة المراجعة والملخصات', 'كل القوانين والفخاخ والمقارنات وسلايدات المحاضرات في مكان واحد — تقدر تطبع أي صفحة أو تحفظها PDF بـ Ctrl+P.',
    '<a class="btn primary" href="NLP_All_Problems_Master_Guide.pdf" target="_blank" rel="noopener">' + icon('download', 18) + ' PDF شرح كل المسائل بالخطوات</a>' + link('flash', 'بطاقات الحفظ', '', 'files') + btn('print()', 'طباعة الصفحة', '', 'printer')) +
    '<div class="row tabs">' + Object.entries(resources).map(([id, t]) => link('library/' + id, t, id === k ? 'primary' : '')).join('') + '</div>';
  if (k === 'atrack') return head + atrackSheet();
  if (k === 'sources') return head + sourcesView();
  if (k === 'compare') return head + compare();
  if (k === 'slides') return head + slidesView('89', 1);

  const lastIds = [6, 13, 19, 21, 22, 25, 27, 38, 39, 44, 45, 46, 47, 52, 55, 56, 58, 59, 60, 61, 72, 73, 76, 79, 82, 84, 85, 86];
  return head + '<div class="controls">' + picker(m, 'mm', "go('library/" + k + "/'+this.value)") + '</div>' +
    '<h2>' + resources[k] + (m ? ' · ' + modules[m] : '') + '</h2>' +
    lessons.map((l, i) => {
      if ((m && l.m !== m) || (k === 'arch' && i < 40 && i < 84) || (k === 'last' && !lastIds.includes(i))) return '';
      if (k === 'arch' && i === 84) return '';
      return '<article class="card summary"><div class="spread"><a href="#lesson/' + i + '"><bdi>' + esc(l.title) + '</bdi></a><small dir="ltr">' + esc(l.ref) + '</small></div>' +
        (k === 'gloss' ? '<p>' + esc(l.kid) + '</p>' :
          k === 'trap' ? '<p>' + esc(l.trap) + '</p>' :
          k === 'last' ? '<p><b>بالبلدي:</b> ' + esc(l.kid) + '</p><pre>' + esc(l.eq) + '</pre><p><b>في السؤال:</b> ' + esc(l.exam_en) + '</p><p><b>الفخ:</b> ' + esc(l.trap) + '</p>' :
          '<pre>' + esc(l.eq) + '</pre><p>' + esc(k === 'formula' || k === 'arch' ? l.steps : l.kid) + '</p>' +
          (k === 'summary' ? '<p><b>مثال:</b> ' + esc(l.ex) + '</p><p><b>في الامتحان:</b> ' + esc(l.exam_en) + '</p><p class="english" dir="ltr">' + esc(l.en) + '</p>' : '') +
          (k === 'arch' && visualIndexFor(i) != null ? link('visual/' + visualIndexFor(i), 'شوف الرسم التفاعلي', 'plain', 'network') : '')) +
        '</article>';
    }).join('');
}

function flash(i = 0) {
  i = ((+i % lessons.length) + lessons.length) % lessons.length;
  const l = lessons[i];
  return title('بطاقات الاسترجاع السريع (Flashcards)', 'بطاقة ' + (i + 1) + ' من ' + lessons.length, link('library', 'مكتبة المراجعة')) +
    '<section class="card flash"><h2 dir="ltr">' + esc(l.title) + '</h2><h3 dir="ltr">' + esc((window.RECALL_EN || [])[i] || l.recall) + '</h3>' +
    (window.RECALL_EN?.[i] ? '<p class="q-ar" dir="rtl" style="text-align:center">' + esc(l.recall) + '</p>' : '') +
    '<details><summary>اكشف الإجابة الكاملة</summary><p><b>الفكرة:</b> ' + esc(l.kid) + '</p><p>' + esc(l.steps) + '</p><pre>' + esc(l.eq) + '</pre><p><b>لقطة الامتحان:</b> ' + esc(l.exam_en) + '</p><p><b>الفخ:</b> ' + esc(l.trap) + '</p></details>' +
    '<div class="row">' + btn('remember(' + i + ',0)', 'محتاج أراجعها') + btn('remember(' + i + ',1)', 'فاكرها تمام ✓', 'primary') + link('flash/' + Math.floor(Math.random() * lessons.length), 'بطاقة عشوائية', '', 'shuffle') + '</div></section>' +
    '<section class="card"><h3>بطاقات علّمت إنها محتاجة مراجعة</h3><div class="row">' + (Object.keys(S.master).filter(k => !S.master[k]).map(k => link('flash/' + k, lessons[k]?.title || '')).join('') || '<span class="muted">مفيش بطاقات معلّقة دلوقتي.</span>') + '</div></section>';
}

function remember(i, v) { S.master[i] = v; save(); go('flash/' + ((i + 1) % lessons.length)); }

function exportProgress() {
  const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'nlp_academy_progress_' + dayKey() + '.json';
  a.click();
  toast('تم تصدير ملف التقدم بنجاح!');
}

function importProgress(ev) {
  const f = ev.target.files?.[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      Object.assign(S, parsed);
      save(); render(); toast('تم استيراد التقدم بنجاح!');
    } catch { toast('ملف JSON غير صالح'); }
  };
  reader.readAsText(f);
}

function analytics() {
  const t = stats(), w = weak(), mastered = lessons.filter((_, i) => mastery(i).startsWith('متقن')).length;
  return title('تقرير الأداء والمزامنة الأونلاين', 'تقدمك يتزامن تلقائياً أونلاين بين اللابتوب والموبايل بمجرد ما تحل أي سؤال أو درس.') +
    '<section class="card verify"><h2>☁️ المزامنة الأونلاين بين الكمبيوتر والموبايل</h2>' +
    '<p>حالتك دلوقتي: <b id="cloudStatusText">' + esc(syncStatus) + '</b></p>' +
    '<p class="muted">افتح نفس الموقع على الموبايل وهيتسحب حلك وتقدمك تلقائياً. لو عايز كود غرفة خاص بيك اكتب أي كود إنجليزي من اختيارك واضغط حفظ:</p>' +
    '<form class="controls" onsubmit="event.preventDefault();setSyncRoom(this.room.value)">' +
    '<input name="room" dir="ltr" value="' + esc(syncRoom) + '" minlength="6" placeholder="Sync room code" aria-label="كود المزامنة">' +
    '<button type="submit" class="primary">تطبيق الكود ومزامنة</button>' +
    btn('syncNow(true)', 'مزامنة الآن ☁️', '', 'rotate-ccw') +
    btn('copyMobileSyncLink()', 'نسخ لينك الموبايل 🔗', '', 'globe') +
    '</form></section>' +
    '<section class="card"><h2>مؤشرات الجاهزية للفاينل</h2>' +
    '<p>أتقنت <b>' + mastered + '</b> من أصل <b>' + lessons.length + '</b> درس، وحلّيت <b>' + t.count + '</b> سؤال من البنك (' + bank.length + ' سؤال).</p>' +
    bar(percent(mastered, lessons.length)) +
    '<div class="row" style="margin-top:14px">' + btn('exportProgress()', 'تصدير التقدم (JSON)', 'primary', 'download') +
    '<label class="btn" style="cursor:pointer">' + icon('files', 18) + ' استيراد التقدم <input type="file" accept=".json" style="display:none" onchange="importProgress(event)"></label>' +
    btn('resetAllProgress()', 'تصفير كل التقدم', 'plain') + '</div></section>' +
    '<div class="grid"><section class="card"><h2>الدقة حسب الوحدة</h2>' +
    (w.map(v => '<div class="statline"><div class="spread"><a href="#bank/' + v.m + '">' + v.name + '</a><b>' + v.p + '% · ' + v.n + ' محاولة</b></div>' + bar(v.p) + '</div>').join('') || '<p>حل أي كويز أو سؤال عشان يظهر التحليل هنا.</p>') + '</section>' +
    '<section class="card"><h2>دروس عليها أخطاء</h2>' +
    ([...new Set(bank.filter(q => S.answers[q.id]?.ok === false).map(q => q.l))].map(i => link('lesson/' + i, lessons[i]?.title || '', 'plain', 'book-open')).join(' ') || '<p class="muted">مفيش أخطاء معلّقة.</p>') +
    '<h3 style="margin-top:16px">النشاط اليومي</h3>' +
    (Object.entries(S.daily).slice(-7).map(([d, n]) => '<p>' + d + ' · ' + n + ' محاولة</p>').join('') || '<p class="muted">لسه ما سجلتش نشاط النهارده.</p>') + '</section></div>' +
    '<section class="card"><h2>سجل الامتحانات السابقة (' + S.history.length + ')</h2>' +
    (S.history.map((h, i) => '<a class="moduleRow" href="#result/' + i + '"><b class="grow">' + esc(h.title || examTypes[h.k]?.[0] || h.k) + '</b><small>' + new Date(h.date).toLocaleString('ar-EG-u-nu-latn') + '</small>' + icon('chevron-left', 16) + '</a>').join('') || '<p class="muted">لسه ما سلّمتش امتحان كامل.</p>') + '</section>';
}

function search(t) {
  const term = t.toLowerCase();
  const a = lessons.map((x, i) => ([x.title, x.kid, x.steps, x.ex, x.exam_en, x.trap, x.en].join(' ').toLowerCase().includes(term) ? link('lesson/' + i, x.title, '', 'book-open') : '')).join('');
  const b = bank.filter(q => matches(q, t));
  return title('نتائج البحث الشامل', esc(t)) +
    '<section class="card"><h2>الدروس المطابقة</h2><div class="row">' + (a || 'مفيش درس مطابق للبحث') + '</div></section>' +
    '<section class="card"><h2>الأسئلة المطابقة · ' + b.length + '</h2>' + b.slice(0, 60).map(qrow).join('') + (b.length > 60 ? '<p class="muted">عرضنا أول 60 سؤال؛ خصص البحث أو افتح البنك.</p>' : '') + '</section>';
}

function fixDir() {
  const mainEl = $('main');
  if (!mainEl) return;
  mainEl.querySelectorAll('h2,h3,p,label span').forEach(e => {
    const t = e.textContent || '';
    if (!e.hasAttribute('dir') || e.dataset.auto) {
      const hasAr = /[\u0600-\u06FF]/.test(t);
      const hasEn = /[A-Za-z]/.test(t);
      if (hasAr || hasEn) {
        const d = hasAr ? 'rtl' : 'ltr';
        e.dataset.auto = '1';
        e.dir = d;
        e.style.textAlign = d === 'ltr' ? 'left' : '';
      }
    }
  });
}

function render(top = true) {
  const parts = location.hash.slice(1).split('/');
  const p = parts[0] || 'home', x = parts[1], y = parts[2], z = parts[3];
  const i = +x || 0;
  const pages = {
    home,
    learn: () => learn(i),
    lesson: () => lesson(i),
    labs: () => labPage(i, y === '1'),
    visual: () => title('الرسوم التفاعلية (15 محاكاة حية)', 'اضغط Next وشاهد المصفوفات بتتضرب قدامك خطوة بخطوة.') + '<div id="visualRoot"></div>',
    bank: () => bankPage(i, y || '', z ?? -1),
    mistakes: () => bankPage(0, 'E', -1),
    study: () => study(x),
    exams: () => examPage(x, +y || 1),
    quiz,
    result: () => result(i),
    plan,
    atrack: () => atrackPage(x),
    library: () => library(x || 'summary', +y || 0),
    slides: () => slidesView(x || '1', +y || 1),
    flash: () => flash(i),
    analytics,
    search: () => search(decodeURIComponent(x || ''))
  };
  shell(p);
  $('main').innerHTML = (pages[p] || home)();
  if ($('list')) filterBank();
  if ($('visualRoot')) window.showVisual(i);
  if ($('labForm') && y !== '1') $('labForm').requestSubmit();
  if ($('labForm')) $('labForm').oninput = () => { $('labResult').textContent = 'عدّل القيم وبعدين اضغط احسب أو صحّح.'; };
  fixDir();
  if (top) window.scrollTo(0, 0);
  tick();
}

window.addEventListener('hashchange', () => render());
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.body.classList.remove('open');
  if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
    e.preventDefault();
    $('globalSearch')?.focus();
  }
});
setInterval(tick, 1000);
render();
pullCloud(false);
let lastFocusPull = 0;
window.addEventListener('focus', () => {
  if (Date.now() - lastFocusPull > 10000) { lastFocusPull = Date.now(); pullCloud(false); }
});
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && Date.now() - lastFocusPull > 10000) {
    lastFocusPull = Date.now(); pullCloud(false);
  } else if (document.visibilityState === 'hidden' && syncDirty) {
    try { fetch(syncEndpoint(), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...S, history: (S.history || []).slice(0, 25) }), keepalive: true }); } catch {}
  }
});
window.addEventListener('pagehide', () => {
  if (syncDirty) {
    try { fetch(syncEndpoint(), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ ...S, history: (S.history || []).slice(0, 25) }), keepalive: true }); } catch {}
  }
});
