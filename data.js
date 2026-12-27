// Unified course data, 87 ELI5 lessons (0..86), and complete exam/sheet question aggregator
const modules = [
  '',
  'مدخل لمعالجة اللغة',
  'تجهيز النصوص وأساسيات الشبكات',
  'تمثيل النصوص وتصنيفها',
  'تمثيل الكلمات (Embeddings)',
  'نمذجة اللغة (LM)',
  'الشبكات المتكررة (RNN / LSTM / GRU)',
  'التسلسل والانتباه وكود PyTorch',
  'المحوّلات (Transformers)',
  'الترجمة الآلية (MT / Beam / BLEU)',
  'نماذج BERT و GPT و T5'
];

const english = [
  '',
  'NLP fundamentals',
  'Text preprocessing & NN basics',
  'Text classification',
  'Word embeddings',
  'Neural language models',
  'RNN, LSTM & GRU',
  'Seq2Seq, Attention & PyTorch',
  'Transformers (Sec 8 v1/v2)',
  'Machine translation',
  'BERT, GPT & Data curation'
];

const symbols = [
  '', 'languages', 'scan-text', 'files', 'waypoints', 'messages-square',
  'activity', 'workflow', 'blocks', 'globe', 'bot'
];

const lessons = [...(window.early || []), ...(window.late || [])];
const byModule = m => lessons.map((l, i) => (l.m === m ? i : -1)).filter(i => i >= 0);

const rMap = [
  null, 6, 14, 9, 7, 3, 5, 6, 6, 8, 8, 7, 7, 11, 4, 21, 19, 20, 20, 0, 23,
  27, 27, 27, 27, 27, 25, 25, 25, 26, 30, 28, 28, 29, 29, 32, 33, 31, 24, 39, 36,
  40, 38, 41, 34, 44, 42, 45, 45, 46, 46, 47, 47, 48, 41, 52, 51, 55, 56, 54, 69,
  70, 72, 71, 72, 72, 73, 74, 60, 58, 58, 61, 57, 62, 63, 59, 59, 75, 62, 76, 78,
  76, 79, 79, 80, 82, 83, 75, 81, 80, 80, 81, 83, 83, 34, 49, 23, 17, 52, 56, 10,
  13, 19, 20, 29, 33, 43, 44, 57, 67, 79, 81, 82, 83
];

const mMap = [
  null, 27, 44, 30, 42, 45, 55, 56, 39, 34, 36, 47, 45, 27, 8, 52, 53,
  11, 49, 40, 34, 2, 21, 24, 24, 23, 20, 0, 55, 49, 34, 20, 45
];

const nMap = [
  5, 8, 13, 14, 19, 22, 21, 20, 30, 31, 27, 28, 29, 37, 38, 39, 35, 36, 44,
  45, 46, 41, 53, 54, 55, 56, 58, 60, 59, 63, 72, 73, 73, 73, 76, 79, 82
];

const cMap = [1, 5, 7, 14, 17, 21, 29, 27, 34, 39, 45, 47, 52, 50, 60, 61, 72, 74, 79, 82];

const linked = {
  0: [19, 96], 1: [3, 97], 2: [51, 97], 4: [14, 101], 7: [100], 10: [3, 4, 100],
  12: [13], 13: [2, 101], 14: [101], 15: [101, 104], 16: [17, 102], 17: [18, 102],
  18: [17, 102], 22: [15], 24: [30], 26: [104], 28: [104], 30: [37], 32: [36],
  35: [40], 37: [39], 40: [44], 42: [106, 107], 45: [48, 107], 46: [48, 107],
  47: [97], 49: [98], 50: [56, 98], 51: [94], 53: [57, 59], 55: [68, 108],
  57: [71], 60: [109], 61: [108, 111], 64: [109], 65: [88, 109], 66: [73, 110],
  68: [61], 70: [98], 72: [99], 77: [87], 78: [87], 80: [112], 81: [112], 82: [112]
};

const labFor = {
  13: 0, 14: 0, 15: 0, 19: 1, 21: 2, 22: 2, 25: 7, 27: 6, 30: 3, 31: 4, 32: 5,
  34: 7, 37: 9, 38: 8, 39: 9, 43: 10, 44: 10, 45: 11, 46: 12, 53: 5, 55: 13,
  56: 14, 57: 15, 58: 15, 59: 17, 60: 16, 61: 15, 63: 17, 71: 18, 72: 18,
  73: 19, 75: 17, 84: 7, 85: 14, 86: 17
};

const visualFor = [
  0, 0, 0, 0, 0, 1, 2, 0, 0, 3, 4, 4, 3, 5, 5, 5, 5, 6, 7, 8, 9, 10,
  11, 11, 11, 11, 11, 11, 3, 5, 3, 14, 14, 14, 14, 12, 12, 12, 12, 12,
  13, 13, 13, 13
];

function visualIndexFor(i) {
  if (i === 85) return 3;
  if (i === 86) return 8;
  if (i >= 40 && i <= 83) return visualFor[i - 40];
  return null;
}

const kinds = {
  RS: 'شيت المراجعة ١ (RS1)',
  R: 'شيت المراجعة (حالات)',
  S2: 'الشيت التاني (Sheet 2)',
  S3: 'الشيت التالت (Sheet 3)',
  M: 'الميدتيرم الأصلي',
  AQ: 'كويزات قديمة (1·2·5·6·8)',
  Z2: 'كويز ٢ (12 نموذج)',
  O: 'أسئلة من عندنا (متوقعة)',
  T: 'مسار الـ A',
  N: 'مسائل حسابية متغيّرة',
  C: 'حالات تطبيقية',
  P: 'تدريب سريع على الدرس'
};

const high = [
  2, 7, 15, 16, 21, 22, 23, 32, 34, 37, 39, 42, 44, 45, 47, 48, 49, 52, 55, 57,
  58, 59, 62, 66, 68, 69, 71, 74, 75, 79, 80, 85, 94, 97, 98, 104, 106, 109, 112
];

const bank = [];
function add(id, l, props, kind) {
  const safeL = lessons[l] ? l : 0;
  const lessonObj = lessons[safeL];
  bank.push({
    id,
    kind: kind || id[0],
    l: safeL,
    m: props.m || lessonObj.m,
    topic: props.topic || lessonObj.title,
    ref: props.ref || lessonObj.ref,
    diff: props.diff || 'متوسط',
    opts: [],
    ...props
  });
}

// 1. Revision Sheet Case Studies (R1..R113)
(window.revision || []).forEach(c => {
  c.qs.forEach(({ q, n, page, opts, a }) => {
    const fb = (window.feedback || [])[n] || [''];
    const [why, ...rest] = fb;
    add('R' + n, rMap[n], {
      q,
      page,
      opts,
      a,
      why,
      wrong: rest,
      en: opts.length ? '' : (rest[0] || ''),
      context: c.case,
      ungraded: [7, 30].includes(n),
      diff: n > 93 || high.includes(n) ? 'متقدم' : 'متوسط'
    }, 'R');
  });
});

// 2. Midterm Original (M1..M32)
(window.mid || []).forEach(item => {
  const l = mMap[item.n] ??
    byModule(item.m).find(i => item.topic.toLowerCase().includes(lessons[i].title.toLowerCase())) ??
    byModule(item.m)[0];
  add('M' + item.n, l, {
    ...item,
    diff: /[\=×]/.test(item.why || '') ? 'متقدم' : 'متوسط'
  }, 'M');
});

// 3. Sheet 2, Sheet 3, Revision Sheet 1, Sec 5, RNN Exercise (111 items)
(window.sheets23Rs1 || []).forEach(item => {
  let k = 'RS';
  if (item.id.startsWith('S2_')) k = 'S2';
  else if (item.id.startsWith('S3_')) k = 'S3';
  else if (item.id.startsWith('RS_') || item.id.startsWith('SEC5_') || item.id.startsWith('EX_')) k = 'RS';
  add(item.id, item.l, {
    ...item,
    diff: item.opts && item.opts.length ? (item.id.includes('_P') || /calc|calc|softmax|matrix|bleu|beam/i.test(item.topic) ? 'متقدم' : 'متوسط') : 'متقدم'
  }, k);
});

// 4. Previous ANU Quizzes 1, 2, 5, 6, 8 (30 items)
(window.anuQuizzes1 || []).forEach(item => {
  add(item.id, item.l, {
    ...item,
    diff: item.diff || 'متوسط'
  }, 'AQ');
});

// 5. Quiz 2 Post-Midterm 208 Unique Questions (QZ2_*)
(window.quiz2Bank || []).forEach(item => {
  add(item.id, item.l, {
    ...item,
    diff: /[\=×]/.test(item.why || '') || item.topic.toLowerCase().includes('matrix') || item.topic.toLowerCase().includes('context vector') ? 'متقدم' : 'متوسط'
  }, 'Z2');
});

// 6. Original Expected / High-Yield Questions (ORIG_1..ORIG_32)
(window.originalBank || []).forEach(item => {
  add(item.id, item.l, {
    ...item,
    diff: 'متقدم'
  }, 'O');
});

function shuffle(a, r = Math.random) {
  a = [...a];
  for (let j = a.length - 1; j > 0; j--) {
    const v = Math.floor(r() * (j + 1));
    [a[j], a[v]] = [a[v], a[j]];
  }
  return a;
}

// 7. Parametric Numericals (N1..N37) — English primary + subtle Arabic translation underneath
function numeric(k, n) {
  const [m, topic, p, f, g] = window.numbers[k];
  const enTpl = (window.N_EN || [])[k];
  return {
    m, topic,
    q: (enTpl || p).replaceAll('{n}', n),
    q_ar: enTpl ? p.replaceAll('{n}', n) : '',
    n, a: f(n), why: g(n), diff: 'متقدم'
  };
}
(window.numbers || []).forEach((x, i) => add('N' + (i + 1), nMap[i], numeric(i, 2 + (i % 8)), 'N'));

// 8. Applied Case Studies (C1..C20) — MCQ with English Q & Opts + subtle Arabic translation
(window.cases || []).forEach(([m, qAr, why, en], i) => {
  const qEn = (window.C_EN || [])[i];
  const mcq = (window.caseMcq || [])[i] || {};
  add('C' + (i + 1), cMap[i], {
    m,
    q: qEn || qAr,
    q_ar: qEn ? qAr : '',
    why, en, ...mcq, diff: 'متقدم'
  }, 'C');
});

// 9. A-Track (T1..T36)
(window.atrack || []).forEach((item, i) => {
  let seed = i * 7919 + 104729;
  const r = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const order = shuffle([0, 1, 2, 3], r);
  add('T' + (i + 1), item.l, {
    ...item,
    opts: order.map(j => item.opts[j]),
    wrong: order.map(j => item.wrong[j]),
    a: order.indexOf(item.a),
    diff: 'متقدم',
    ref: 'Final A-Track · تدريب على نمط الميدتيرم'
  }, 'T');
});

// 10. Quick Lesson Concept Drills (P1..P174) — 100% English Q & Opts + subtle Arabic line underneath
function hideTerm(s, term) {
  let out = String(s || '');
  const clean = term.replace(/\s*\(.*?\)/g, '').trim();
  for (const needle of [term, clean]) {
    if (needle && out.toLowerCase().includes(needle.toLowerCase())) {
      out = out.split(needle).join('This concept');
    }
  }
  return out;
}

lessons.forEach((l, i) => {
  let seed = i + 740;
  const r = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let j = 0; j < 2; j++) {
    const siblings = byModule(l.m).filter(k => k !== i);
    const pool = siblings.length >= 3 ? siblings : lessons.map((_, idx) => idx).filter(k => k !== i);
    const group = shuffle([i, ...shuffle(pool, r).slice(0, 3)], r);
    const a = group.indexOf(i);
    const recallEn = (window.RECALL_EN || [])[i];
    add('P' + (2 * i + j + 1), i, {
      q: j ? ('Which statement best describes “' + l.title + '”?') : (recallEn || ('Which concept does this describe? “' + hideTerm(l.en, l.title) + '”')),
      q_ar: j ? ('أنهي وصف أدق لمفهوم «' + l.title + '»؟') : l.recall,
      opts: group.map(x => (j ? hideTerm(lessons[x].en, lessons[x].title) : lessons[x].title)),
      a,
      why: (j ? l.steps : l.kid) + ' ' + l.ex,
      wrong: group.map(x => (x === i ? '' : lessons[x].title + ' · ' + lessons[x].kid)),
      diff: j ? 'متوسط' : 'أساسي'
    }, 'P');
  }
});

const lookup = Object.fromEntries(bank.map(q => [q.id, q]));

const kindRank = { Z2: 1, M: 2, AQ: 3, S2: 4, S3: 4, RS: 4, R: 5, O: 6, T: 7, N: 8, C: 8, P: 9 };

function linkedQuestions(i) {
  const res = bank.filter(q =>
    q.l === i ||
    (q.kind === 'R' && linked[i]?.includes(+q.id.substring(1))) ||
    (q.kind === 'M' && q.related?.match(/R\d+/g)?.some(id => lookup[id]?.l === i))
  );
  return res.sort((a, b) => (kindRank[a.kind] || 99) - (kindRank[b.kind] || 99));
}

function variant(id, n) {
  const q = lookup[id];
  if (!q) return null;
  return q.kind === 'N' && n ? { ...q, ...numeric(+id.slice(1) - 1, n) } : q;
}

function scope(m) {
  return bank.filter(q => !+m || q.m === +m);
}

function priority(q) {
  return ['M', 'Z2', 'AQ', 'S2', 'S3', 'RS', 'O'].includes(q.kind) ||
    (q.kind === 'R' && high.includes(+q.id.slice(1)));
}

function exactSourceFile(q) {
  if (!q) return '';
  if (q.kind === 'R') return 'Lectures\\Revision_sheet_case_Studies.pdf';
  if (q.kind === 'S2') return 'NLP-Sheet2-1-5.pdf';
  if (q.kind === 'S3') return 'NLP-Sheet3.pdf';
  if (q.kind === 'RS') {
    if (q.id.startsWith('SEC5_')) return 'Sections\\NLP section 5.pdf';
    if (q.id.startsWith('EX_')) return 'Sections\\question rnn_attention_exercise.pdf';
    return 'Lectures\\Revision sheet Answered .docx.pdf';
  }
  if (q.kind === 'M') return 'Lectures\\NLP_Midterm_Version_1 (1).pdf';
  if (q.kind === 'AQ') {
    const m = /^AQ(\d+)_/.exec(q.id)?.[1];
    return m ? ('ANU Quiz ' + m + ' answers.pdf.pdf') : 'ANU Quizzes (1,2,5,6,8)';
  }
  if (q.kind === 'Z2') return 'Lectures\\NLPQuiz2.pdf' + (q.models ? ' (Model ' + q.models.join(', ') + ')' : '');
  if (q.kind === 'O') {
    const r = q.ref || '';
    if (r.includes('Sec 2')) return 'Sections\\NLP section 2.pdf';
    if (r.includes('Sec 7')) return 'Sections\\NLP section 7 CODE rnn_seq2seq_attention_comparison (2).pdf';
    if (r.includes('Sec 8 v1')) return 'Sections\\NLP section 8 version 1.pdf + version 2.pdf';
    if (r.includes('Sec 8 v2')) return 'Sections\\NLP section 8 version 2.pdf';
    if (r.includes('Lec 8b')) return 'Lectures\\lec8b.pdf';
    if (r.includes('Lec 8')) return 'Lectures\\Lec.8.FromBert_GPT.pdf';
    if (r.includes('Lec 7/8')) return 'Lectures\\Lec_7_Transformers.pdf + Sec 8 v2';
    if (r.includes('Lec 7')) return 'Lectures\\Lec_7_Transformers.pdf';
    if (r.includes('Lec 5')) return 'Lectures\\lec5_seq2seq.pdf';
    if (r.includes('Lec 4')) return 'Lectures\\Lec4_Neural_Language_Modeling.pdf';
    if (r.includes('Lec 3')) return 'Lectures\\Lec3_Word Vectors.pdf';
    if (r.includes('Lec 2')) return 'Lectures\\Lec2_textprocessing.pdf';
    return 'أسئلة متوقعة (من المنهج)';
  }
  if (q.kind === 'T') return 'Final A-Track (نمط الميدتيرم · تدريب إضافي)';
  if (q.kind === 'N') return 'مسائل حسابية متغيّرة (' + (lessons[q.l]?.ref || 'المنهج') + ')';
  if (q.kind === 'C') return 'حالات تطبيقية (' + (lessons[q.l]?.ref || 'المنهج') + ')';
  if (q.kind === 'P') return 'مراجعة الدرس (' + (lessons[q.l]?.ref || '') + ')';
  return q.ref || '';
}

const refs = [
  ['Word2Vec', 'https://arxiv.org/pdf/1301.3781'],
  ['SGNS', 'https://arxiv.org/pdf/1310.4546'],
  ['GloVe · Eq. 8', 'https://aclanthology.org/D14-1162.pdf'],
  ['fastText', 'https://aclanthology.org/Q17-1010.pdf'],
  ['Transformer', 'https://arxiv.org/abs/1706.03762'],
  ['BLEU', 'https://aclanthology.org/P02-1040/'],
  ['BERT', 'https://arxiv.org/abs/1810.04805'],
  ['GPT-3', 'https://arxiv.org/pdf/2005.14165'],
  ['Codex', 'https://arxiv.org/pdf/2107.03374']
];
