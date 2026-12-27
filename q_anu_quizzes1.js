window.anuQuizzes1 = [
  {
    "id": "AQ1_1",
    "l": 19,
    "m": 3,
    "topic": "Quiz 1 (Model 1): Zero TF-IDF Weight",
    "page": 1,
    "ref": "ANU Quiz 1 · Model 1 Q1",
    "model": 1,
    "q": "With idf(t) = log(N / df(t)), a term receives a TF-IDF weight of zero in every document when it:",
    "opts": [
      "appears only once in a document",
      "appears in every document of the corpus",
      "never appears in the query",
      "is shorter than three characters"
    ],
    "a": 1,
    "why": "صح! لما الكلمة تظهر في كل المستندات (df(t) = N)، ساعتها N/df(t) = 1، و log(1) = 0! وبما إن TF-IDF = TF × IDF، فأي كلمة مضروبة في صفر هتدي صفر في كل المستندات.",
    "wrong": [
      "غلط: الكلمة اللي بتظهر مرة واحدة في مستند واحد (df=1) بتاخد أعلى IDF ممكن، مش صفر.",
      "",
      "غلط: حساب وزن TF-IDF للمستند بيعتمد على المستند والكوربس فقط، مش على الكويري نفسه.",
      "غلط: طول الكلمة بالحروف ملوش علاقة بمعادلة log(N/df) خالص."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ1_2",
    "l": 15,
    "m": 2,
    "topic": "Quiz 1 (Model 1): Why BPE Reduces OOV",
    "page": 1,
    "ref": "ANU Quiz 1 · Model 1 Q2",
    "model": 1,
    "q": "BPE reduces the out-of-vocabulary problem because it:",
    "opts": [
      "stores every word form of the language in its vocabulary",
      "segments unseen words into known subword units learned from frequent symbol pairs",
      "discards rare words before training",
      "maps every unknown word to a single token"
    ],
    "a": 1,
    "why": "صح! البطل هنا إن BPE بيكسر أي كلمة جديدة (OOV) لـ قطع subwords معروفة اتعلمها من دمج الحروف المتكررة (زي un + believ + able)، فمفيش كلمة بتضيع.",
    "wrong": [
      "غلط: مفيش قاموس يقدر يخزن كل أشكال كلمات اللغة كلها، ده مستحيل وهيخلي القاموس ضخم جداً.",
      "",
      "غلط: مسح الكلمات النادرة بيزوّد الـ OOV مش بيقلله.",
      "غلط: تحويل كل كلمة غريبة لـ <UNK> واحد هو مشكلة التوكن الكامل أساساً وبيضيع المعنى."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ1_3",
    "l": 25,
    "m": 4,
    "topic": "Quiz 1 (Model 1): Skip-gram vs CBOW",
    "page": 1,
    "ref": "ANU Quiz 1 · Model 1 Q3",
    "model": 1,
    "q": "Which statement correctly distinguishes Skip-gram from CBOW?",
    "opts": [
      "Skip-gram predicts the surrounding context words from the center word",
      "Skip-gram predicts the center word from the average of the context vectors",
      "Skip-gram is trained on a global co-occurrence matrix",
      "Skip-gram produces one vector per document instead of per word"
    ],
    "a": 0,
    "why": "صح! افتكر الاسم: Skip-gram بياخد الكلمة اللي في النص (center word) وينط يتوقع الكلمات اللي حواليها (surrounding context words).",
    "wrong": [
      "",
      "غلط: ده تعريف CBOW (Continuous Bag of Words) مش Skip-gram.",
      "غلط: التدريب على global co-occurrence matrix مباشرةً ده GloVe.",
      "غلط: Word2Vec (Skip-gram/CBOW) بيطلع vector لكل كلمة، مش للمستند كله (ده Doc2Vec/NBOW)."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ1_4",
    "l": 10,
    "m": 2,
    "topic": "Quiz 1 (Model 1): Harmful Sentiment Preprocessing",
    "page": 1,
    "ref": "ANU Quiz 1 · Model 1 Q4",
    "model": 1,
    "q": "Which preprocessing step is most harmful for a sentiment classifier built on BoW features?",
    "opts": [
      "Lowercasing all tokens",
      "Removing negation words such as “not” and “never” with the stop words",
      "Replacing every URL with a single token",
      "Reducing repeated letters, e.g. “sooo” → “soo”"
    ],
    "a": 1,
    "why": "صح! في تحليل المشاعر (Sentiment)، مسح كلمات النفي زي 'not' و 'never' بيقلب المعنى 180 درجة ('not good' هتبقى 'good'!) ويدمّر دقة الموديل.",
    "wrong": [
      "غلط: توحيد الحروف الصغيرة (Lowercasing) في تحليل المشاعر بيساعد غالباً يجمع 'Good' و 'good'.",
      "",
      "غلط: استبدال الروابط بـ <URL> حركة مفيدة عشان تقليل الضوضاء.",
      "غلط: تقليل الحروف المتكررة ('soooo' -> 'soo') بيوحد نفس الكلمة ومش بيدمر الإشارة."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ1_5",
    "l": 30,
    "m": 4,
    "topic": "Quiz 1 (Model 1): Omar Sci-Fi Book Recommender",
    "page": 1,
    "ref": "ANU Quiz 1 · Model 1 Case",
    "model": 1,
    "q": "Case Study: An online bookstore wants to suggest books similar to the ones Omar bought (descriptions contain 'spaceship', 'galaxy', 'android'). Explain how word embeddings help (vs BoW/TF-IDF) and list exact steps to recommend new books.",
    "opts": [
      "Exact TF-IDF overlap only — new sci-fi words match without shared context",
      "Word2Vec/GloVe maps semantically related terms (spaceship/starship/cyborg) nearby; average Omar's bought book vectors into a profile and rank unseen books by Cosine similarity",
      "Ignore all unknown books and recommend solely by alphabetical author distance",
      "Use one-hot bag vectors without averaging and select the book with maximum Euclidean distance"
    ],
    "a": 1,
    "why": "1) Word embeddings (Word2Vec/GloVe/fastText) شغالة على مبدأ Distributional Hypothesis، فبتحط كلمات الخيال العلمي المتشابهة في السياق (زي spaceship و starship و cyborg) قريبة من بعض في الفضاء حتى لو الكتاب الجديد ما فيهوش ولا كلمة مطابقة حرفياً لـ BoW/TF-IDF.\n2) خطوات التوصية: ننضف ونحوّل كل وصف لمتجهات كلمات ونجمعهم (average/weighted sum) لـ book vector -> نجيب كتب عمر ونعمل User Profile بمتوسط متجهاتهم -> نحسب Cosine Similarity مع كل الكتب المرشحة اللي ما اشتراهاش -> نرتبهم تنازلي ونعرض الـ Top-N.",
    "wrong": [
      "TF-IDF مطابقة حرفية لو الكلمات مش مشتركة يفشل.",
      "",
      "لا، ده مش نظام توصية دلالي.",
      "أكبر مسافة إقليدية يعني أبعد كتاب عن ذوق عمر مش الأقرب!"
    ],
    "diff": "متقدم",
    "en": "Word embeddings use the distributional hypothesis so semantically related sci-fi terms (e.g., spaceship/starship, android/cyborg) map near each other even with zero lexical overlap. Pipeline: preprocess each description, look up word vectors and aggregate (average/TF-IDF weighted sum) into a book embedding; average Omar's purchased book vectors into a user profile; score unseen catalog books via cosine similarity; rank descending and return top-N."
  },
  {
    "id": "AQ1_6",
    "l": 21,
    "m": 3,
    "topic": "Quiz 1 (Model 1): Naive Bayes Movie Review",
    "page": 2,
    "ref": "ANU Quiz 1 · Model 1 Calc",
    "model": 1,
    "q": "In Quiz 1 Multinomial Naive Bayes (Laplace smoothing, |V|=4): P(+)=1/3, P(−)=2/3; Positive tokens N₊=12 (so denom=16) with counts great=7, good=4, terrible=0; Negative tokens N₋=16 (so denom=20) with counts great=2, good=2, terrible=2. Classify d = “Great characters and good acting, but terrible plot” (ignoring OOV words not in V).",
    "opts": [
      "Positive (Score(+) ≈ 0.00326 > Score(−) = 0.00225)",
      "Negative (Score(−) ≈ 0.00326 > Score(+) = 0.00225)",
      "Positive (only because 'characters' boosts +)",
      "Tie (both scores equal 0.00225)"
    ],
    "a": 0,
    "why": "صح! القاعدة الذهبية: الكلمات اللي مش في الـ Vocabulary بنطنّشها خالص، فبناخد {great, good, terrible} بس!\nPositive = (1/3) × (8/16) × (5/16) × (1/16) ≈ 0.00326.\nNegative = (2/3) × (3/20) × (3/20) × (3/20) = 0.00225.\nوبالتالي Score(+) أكبر فالتصنيف Positive.",
    "wrong": [
      "",
      "غلط: انت عكست النتيجتين! حسابات Positive بتدي 0.00326 وحسابات Negative بتدي 0.00225.",
      "غلط: كلمة 'characters' مش موجودة في القاموس V (|V|=4) فمش بتتحسب أصلاً في ضرب الاحتمالات!",
      "غلط: القيمتين مش متساويين (0.00326 أكبر من 0.00225)."
    ],
    "diff": "متقدم"
  },
  {
    "id": "AQ2_1",
    "l": 25,
    "m": 4,
    "topic": "Quiz 2 (Model 2): Stop Words & Word2Vec Window",
    "page": 1,
    "ref": "ANU Quiz 2 · Model 2 Q1",
    "model": 2,
    "q": "Removing stop words from the corpus before training Word2Vec mainly:",
    "opts": [
      "brings content words closer together, widening the effective context window",
      "reduces the dimension of the word vectors",
      "removes the need for negative sampling",
      "makes the embeddings change with context"
    ],
    "a": 0,
    "why": "صح! لما تشيل كلمات الحشو (the, is, a)، الكلمات المهمة اللي كانت بعيدة عن بعض بتقرب في الترتيب، فكأن الـ context window بقى أوسع وبيشوف روابط موضوعية أكتر.",
    "wrong": [
      "",
      "غلط: أبعاد الـ vector (مثلاً 100 أو 300) ده hyperparameter انت بتحدده، ملوش دعوة بشيل الـ stop words.",
      "غلط: لسه محتاجين Negative Sampling أو Softmax عشان التدريب، لأن قاموس الكلمات لسه كبير.",
      "غلط: Word2Vec بيطلع static embeddings (متجه واحد ثابت لكل كلمة)، مش contextual زي BERT."
    ],
    "diff": "متوسط"
  },
  {
    "id": "AQ2_2",
    "l": 21,
    "m": 3,
    "topic": "Quiz 2 (Model 2): Why Naive Bayes Is Called 'Naive'",
    "page": 1,
    "ref": "ANU Quiz 2 · Model 2 Q2",
    "model": 2,
    "q": "Naive Bayes is called “naive” because it assumes that:",
    "opts": [
      "all classes have equal prior probability",
      "words are conditionally independent of each other given the class",
      "the vocabulary never changes after training",
      "all documents have the same length"
    ],
    "a": 1,
    "why": "صح! 'ساذج' لأنه بيفترض إن الكلمات مستقلة عن بعض تماماً جوه نفس التصنيف (Conditional Independence) — يعني احتمال وجود 'machine' ملوش دعوة باحتمال وجود 'learning' بشرط التصنيف!",
    "wrong": [
      "غلط: Naive Bayes بيحسب P(c) الحقيقية من عدد المستندات، مش لازم تكون متساوية.",
      "",
      "غلط: ثبات القاموس بعد التدريب ده مش هو معنى كلمة Naive في الإحصاء.",
      "غلط: يقدر عادي يصنّف مستندات بأطوال مختلفة جداً."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ2_3",
    "l": 15,
    "m": 2,
    "topic": "Quiz 2 (Model 2): BPE Subword OOV Handling",
    "page": 1,
    "ref": "ANU Quiz 2 · Model 2 Q3",
    "model": 2,
    "q": "BPE reduces the out-of-vocabulary problem because it:",
    "opts": [
      "stores every word form of the language in its vocabulary",
      "segments unseen words into known subword units learned from frequent symbol pairs",
      "discards rare words before training",
      "maps every unknown word to a single token"
    ],
    "a": 1,
    "why": "صح! نفس فكرة BPE الأساسية اللي اتكررت في الامتحانات: بيكسر أي كلمة جديدة لوحدات فرعية (subwords) معروفة اتعلمها من تكرار أزواج الرموز.",
    "wrong": [
      "غلط: مستحيل تخزن كل تصريفات كلمات اللغة في قاموس واحد.",
      "",
      "غلط: حذف الكلمات النادرة بيزود الـ OOV.",
      "غلط: ده الـ <UNK> التقليدي اللي BPE جه عشان يحله."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ2_4",
    "l": 7,
    "m": 2,
    "topic": "Quiz 2 (Model 2): Tokenizing Contractions & Punctuation",
    "page": 1,
    "ref": "ANU Quiz 2 · Model 2 Q4",
    "model": 2,
    "q": "A word tokenizer applied to “I don’t stop!” produces:",
    "opts": [
      "[“I”, “do”, “n’t”, “stop”, “!”]",
      "[“I”, “don’t”, “stop!”]",
      "[“I”, “do”, “n‘t”, “stop!”]",
      "[“I”, “dont”, “stop”]"
    ],
    "a": 0,
    "why": "صح! الـ standard Penn Treebank / NLTK word tokenizer بيفصل الاختصار (don't -> 'do' + \"n't\") وكمان بيفصل علامة الترقيم ('!') كتوكن مستقل.",
    "wrong": [
      "",
      "غلط: ده split بالمسافة الساذج (whitespace splitting) وده غلط لأنه بيسيب الترقيم لازق في الكلمة.",
      "غلط: ساب علامة '!' لازقة في 'stop!' وده يبوظ الـ vocabulary.",
      "غلط: الـ tokenizer مش بيمسح الـ apostrophe ولا يرمي الترقيم إلا لو عملت خطوة cleaning زيادة."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ2_5",
    "l": 30,
    "m": 4,
    "topic": "Quiz 2 (Model 2): Layla CV-to-Job Recommender",
    "page": 1,
    "ref": "ANU Quiz 2 · Model 2 Case",
    "model": 2,
    "q": "Case Study: A job portal wants to match Layla's CV (Python, pandas, machine learning) to job posts mentioning data analysis and SQL. Explain how embeddings bridge skill gaps and give exact recommendation steps.",
    "opts": [
      "Represent CV and jobs by averaging (or TF-IDF weighting) word embeddings so Python/ML sit near SQL/data analysis, then rank unseen jobs with Cosine similarity",
      "Run unsmoothed Naive Bayes on character length and sort ascending",
      "Require literal keyword equality between CV and every job description",
      "Train a causal GPT decoder from scratch on a single CV sentence"
    ],
    "a": 0,
    "why": "1) حسب Distributional Hypothesis كلمات الداتا (Python, pandas, SQL, data analysis) بتيجي في نفس سياقات إعلانات الوظائف، فمتجهاتها بتبقى قريبة في الفضاء حتى لو الـ CV ما فيهوش كلمة 'SQL' بالنص.\n2) الخطوات: نعمل Preprocessing -> نجيب word vector لكل كلمة ونعملها aggregation (متوسط/TF-IDF weighted sum) عشان نبني embedding للـ CV ولكل وظيفة -> نحسب Cosine Similarity بين متجه CV ليلى وكل إعلان وظيفة -> نرتب تنازلي ونرجع Top-N وظائف.",
    "wrong": [
      "",
      "Naive Bayes لتصنيف الفئات الثابتة مش لمطابقة متجهات التوصية.",
      "ده عيب BoW القديم؛ الـ Embeddings بتحل فجوة المرادفات بالظبط.",
      "سيرة ذاتية واحدة لا تكفي لتدريب GPT من الصفر."
    ],
    "diff": "متقدم",
    "en": "Under the distributional hypothesis, co-occurring data-science terms (Python, pandas, machine learning, data analysis, SQL) lie close in embedding space. Pipeline: preprocess text, aggregate word embeddings into single vectors for Layla's CV and each job posting, score candidates with cosine similarity, rank descending, and return top-N jobs."
  },
  {
    "id": "AQ2_6",
    "l": 19,
    "m": 3,
    "topic": "Quiz 2 (Model 2): TF-IDF Query Ranking",
    "page": 4,
    "ref": "ANU Quiz 2 · Model 2 Calc",
    "model": 2,
    "q": "Corpus (N=3): D1=\"Cheap flights to Germany\" (4 words), D2=\"Germany hotel deals and offers\" (5 words), D3=\"Cheap hotel near the airport\" (5 words). Using IDF=log10(N/df), rank relevance to query “cheap hotel germany” by summing TF-IDF weights of query terms present:",
    "opts": [
      "D1 (0.088) > D2 = D3 (tie at 0.070)",
      "D2 (0.088) > D1 (0.070) > D3 (0.035)",
      "All three documents tie at 0.070",
      "D3 (0.140) is highest because 'near' and 'airport' boost TF-IDF"
    ],
    "a": 0,
    "why": "صح! IDF لأي كلمة ظهرت في مستندين من 3 = log10(3/2) ≈ 0.176.\n• D1 فيها كلمة (cheap, germany) بطول 4 كلمات: كل واحدة TF-IDF = 0.25 × 0.176 = 0.044 -> المجموع = 0.088.\n• D2 فيها (hotel, germany) بطول 5 كلمات: كل واحدة 0.2 × 0.176 = 0.035 -> المجموع = 0.070.\n• D3 فيها (cheap, hotel) بطول 5 كلمات -> المجموع = 0.070.\nفـ D1 هو الأول لأن طوله أقصر فتركيز الـ TF أعلى!",
    "wrong": [
      "",
      "غلط: D2 طوله 5 كلمات فـ TF أقل (0.2) مقارنة بـ D1 اللي طوله 4 كلمات (TF=0.25).",
      "غلط: D1 عنده TF = 1/4 = 0.25 أكبر من D2 و D3 اللي عندهم TF = 1/5 = 0.20.",
      "غلط: الكلمات اللي مش في الكويري (زي 'near' و 'airport') مش بتتجمع في مجموع الكويري أصلاً."
    ],
    "diff": "متقدم"
  },
  {
    "id": "AQ5_1",
    "l": 7,
    "m": 2,
    "topic": "Quiz 5 (Model 5): Tokenization Pitfalls ($3.5M.)",
    "page": 1,
    "ref": "ANU Quiz 5 · Model 5 Q1",
    "model": 5,
    "q": "A word tokenizer is applied to: Dr. Smith’s U.S.-based start-up raised $3.5M. Which statement is correct?",
    "opts": [
      "8 tokens, because hyphens are split.",
      "7 tokens, because the possessive ’s is separated.",
      "6 tokens, and no further problem arises because every token is a meaningful unit.",
      "6 tokens, but the sentence-final period stays attached to “3.5M.”, creating a different type from “3.5M” elsewhere."
    ],
    "a": 3,
    "why": "صح! لو عملنا whitespace split بس هيطلع 6 توكنز، بس نقطة آخر الجملة هتفضل لازقة في '$3.5M.' وتعمل type جديد مختلف عن '$3.5M'، ودي مشكلة classic في tokenization الجمل!",
    "wrong": [
      "غلط: لو مفيش قاعدة تفصل الـ hyphen، 'U.S.-based' و 'start-up' هيفضلوا على بعض ومش هيبقوا 8.",
      "غلط: نفس الفكرة، السؤال بيتكلم عن مصيبة النقطة الأخيرة اللي بتبوظ توكن '$3.5M.'.",
      "غلط: إزاي مفيش مشكلة؟ '3.5M.' لازقة فيها نقطة نهاية الجملة فالموديل هيشوفها كلمة مختلفة عن '3.5M'!",
      ""
    ],
    "diff": "متوسط"
  },
  {
    "id": "AQ5_2",
    "l": 13,
    "m": 2,
    "topic": "Quiz 5 (Model 5): BPE Merge Trace",
    "page": 1,
    "ref": "ANU Quiz 5 · Model 5 Q2",
    "model": 5,
    "q": "A BPE learner (no end-of-word symbol) is trained on: tree (6), free (4), three (3), see (5). Which are the first two merges?",
    "opts": [
      "(e, e) then (r, ee)",
      "(r, e) then (e, e)",
      "(e, e) then (t, r)",
      "(r, e) then (re, e)"
    ],
    "a": 0,
    "why": "صح! يلا نعد الأزواج:\n1) في البداية: (e,e) ظهر في الأربعة (6+4+3+5 = 18 مرة)، و (r,e) ظهر (6+4+3 = 13 مرة). يبقى أول دمج: (e,e) -> ee.\n2) دلوقتي الكلمات بقت (t r ee)(6), (f r ee)(4), (t h r ee)(3), (s ee)(5). نعد تاني: (r, ee) ظهر 6+4+3 = 13 مرة! فيكسب الدمج التاني: (r, ee) -> ree.",
    "wrong": [
      "",
      "غلط: (r,e) متكرر 13 بس، إنما (e,e) موجود في 'see' كمان فمجموعه 18 ويكسب الأول.",
      "غلط: (t,r) متكرر 6 بس، بينما (r, ee) متكرر 13 مرة!",
      "غلط: أول دمج لازم يكون (e,e) مش (r,e)."
    ],
    "diff": "متقدم"
  },
  {
    "id": "AQ5_3",
    "l": 17,
    "m": 3,
    "topic": "Quiz 5 (Model 5): Raw BoW Word Order Blindness",
    "page": 1,
    "ref": "ANU Quiz 5 · Model 5 Q3",
    "model": 5,
    "q": "The raw-count BoW vectors of “the dog bit the man” and “the man bit the dog” are:",
    "opts": [
      "orthogonal",
      "different, because the subject changes",
      "identical",
      "undefined"
    ],
    "a": 2,
    "why": "صح! Bag-of-Words بتعد تكرار كل كلمة وتنسى الترتيب تماماً! الجملتين فيهم نفس الـ 5 كلمات بالضبط ({the:2, dog:1, bit:1, man:1})، يبقى الـ vectors متطابقة (Identical)!",
    "wrong": [
      "غلط: Orthogonal يعني حاصل الضرب النقطي بصفر (مفيش ولا كلمة مشتركة)، هنا كل الكلمات مشتركة.",
      "غلط: BoW أعمى عن القواعد والفاعل والمفعول، ده عيبه الشهير أصلاً!",
      "",
      "غلط: ليهم vectors محددة وعادية جداً في فضاء القاموس."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ5_4",
    "l": 27,
    "m": 4,
    "topic": "Quiz 5 (Model 5): Negative Sampling Goal",
    "page": 1,
    "ref": "ANU Quiz 5 · Model 5 Q4",
    "model": 5,
    "q": "Negative sampling in Word2Vec:",
    "opts": [
      "builds a global co-occurrence matrix",
      "deletes frequent words from the corpus",
      "computes a softmax over the whole vocabulary",
      "trains the model to tell true context words apart from randomly sampled words"
    ],
    "a": 3,
    "why": "صح! Negative Sampling بيحوّل مشكلة الـ Softmax المكلفة لـ تصنيف ثنائي بسيط (Sigmoid): الموديل يتعلم يفرّق بين الكلمة الحقيقية اللي جت في السياق و k كلمات عشوائية مزيفة.",
    "wrong": [
      "غلط: اللي بيبني global co-occurrence matrix ده GloVe.",
      "غلط: حذف الكلمات المتكررة ده subsampling of frequent words (خطوة قبل التدريب، مش Negative sampling).",
      "غلط: الـ Softmax الكامل على القاموس كله هو اللي Negative Sampling جت عشان تهرب منه!",
      ""
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ5_5",
    "l": 19,
    "m": 3,
    "topic": "Quiz 5 (Model 5): News Agency Classifier Design",
    "page": 1,
    "ref": "ANU Quiz 5 · Model 5 Case",
    "model": 5,
    "q": "Case Study: A news agency needs to route 20,000 labeled articles into {Sports, Politics, Technology} using a fast, interpretable model editors can inspect. Propose representation, model, inputs/outputs, and OOV handling.",
    "opts": [
      "Uninterpretable 7B-parameter Transformer generating random free text",
      "Exact character ASCII sums classified with Euclidean threshold",
      "TF-IDF (unigrams+bigrams) feature vectors fed into Multinomial Naive Bayes or Logistic Regression (outputs 3-class probs; transparent weights; ignores/subwords OOV)",
      "Skip-gram negative sampling outputs treated directly as soft probabilities summing to 1"
    ],
    "a": 2,
    "why": "1) عينة داتا: Sports (\"The team scored three goals...\"), Politics (\"Parliament voted on tax reform...\"), Technology (\"Company announced a neural processor...\").\n2) التمثيل والموديل: TF-IDF (unigrams + bigrams) بيدخل نص خام ويطلع sparse feature vector -> بيدخل على Multinomial Naive Bayes أو Regularized Logistic Regression اللي بيطلع توزيع احتمالات على الـ 3 أقسام، والميزة هنا السرعة والـ interpretability (تقدر تشوف أوزان الكلمات).\n3) التعامل مع OOV: TF-IDF بيتجاهل الكلمات اللي ما شافهاش في التدريب، وممكن نضيف char n-grams أو subwords (BPE) أو <UNK>.",
    "wrong": [
      "النص بيطلب سرعة وشفافية للمحررين (interpretability) و 20k خبر بس.",
      "مجموع ASCII ملوش معنى لغوي.",
      "",
      "SGNS مخرجاته sigmoid مستقلة مجموعها لا يساوي 1 ومش مصنّف أخبار."
    ],
    "diff": "متوسط",
    "en": "Use TF-IDF unigrams and bigrams (input: raw article string; output: high-dimensional sparse TF-IDF vector) paired with Multinomial Naive Bayes or Logistic Regression (input: TF-IDF vector; output: class probabilities over {Sports, Politics, Technology}) for high speed and direct weight interpretability. Unseen OOV tokens are ignored during TF-IDF scoring (or handled via subwords/char n-grams/<UNK>)."
  },
  {
    "id": "AQ5_6",
    "l": 22,
    "m": 3,
    "topic": "Quiz 5 (Model 5): NB With OOV Word 'referee'",
    "page": 2,
    "ref": "ANU Quiz 5 · Model 5 Calc",
    "model": 5,
    "q": "Multinomial NB with Laplace smoothing (|V|=9): P(Sports)=0.6, P(Politics)=0.4. Denominators: Sports=19 (team=2, win=1, vote=0), Politics=16 (team=0, win=1, vote=3). Classify d = “team win vote referee” (note: 'referee' is OOV, not in V):",
    "opts": [
      "Politics (0.000781 > 0.000525; OOV word 'referee' is ignored)",
      "Sports (0.000525 > 0.000100)",
      "Zero probabilities for both because 'referee' has count 0",
      "Equal scores since 'win' appears once in both"
    ],
    "a": 0,
    "why": "صح! في اختبار NB، أي كلمة OOV مش موجودة في القاموس Training V ('referee') بنجاهلها تماماً (مش بنضرب 1/(N+|V|) ليها!).\n• P(Sports|d) = 0.6 × (3/19) × (2/19) × (1/19) ≈ 0.000525.\n• P(Politics|d) = 0.4 × (1/16) × (2/16) × (4/16) = 0.000781.\nPolitics أعلى يبقى التصنيف Politics!",
    "wrong": [
      "",
      "غلط: احسب Politics كويس: 0.4 × (1/16) × (2/16) × (4/16) = 0.000781 أكبر من 0.000525.",
      "غلط: أولاً عندنا Laplace smoothing، ثانياً الكلمة OOV أصلاً بنطنشها في Naive Bayes وقت الـ Inference.",
      "غلط: ده غلط لأن Prior وعدد مرات 'team' و 'vote' مختلفين تماماً بين الفئتين."
    ],
    "diff": "متقدم"
  },
  {
    "id": "AQ6_1",
    "l": 9,
    "m": 2,
    "topic": "Quiz 6 (Model 6): When Lowercasing Hurts ('US' vs 'us')",
    "page": 1,
    "ref": "ANU Quiz 6 · Model 6 Q1",
    "model": 6,
    "q": "Lowercasing all text is most harmful when the system must:",
    "opts": [
      "count word frequencies in tweets",
      "distinguish “US” (the country) from the pronoun “us”",
      "build a vocabulary",
      "compute idf values"
    ],
    "a": 1,
    "why": "صح! لو عملت lowercasing عشوائي في نظام أسماء الكيانات (NER)، 'US' (أمريكا) و 'us' (ضمير نحـن) هيدوبوا في كلمة واحدة 'us' والموديل مش هيفرق بينهم!",
    "wrong": [
      "غلط: عد الكلمات في التويتات غالباً بيستفيد من lowercasing عشان 'Good' و 'good' ميتقسموش.",
      "",
      "غلط: بناء القاموس غالباً بيستخدم lowercasing لتقليل حجم القاموس.",
      "غلط: حساب IDF مبيتدمرش بيه في معظم المهام العامة."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ6_2",
    "l": 25,
    "m": 4,
    "topic": "Quiz 6 (Model 6): Large Window = Topical Similarity",
    "page": 1,
    "ref": "ANU Quiz 6 · Model 6 Q2",
    "model": 6,
    "q": "Which Word2Vec window size tends to give topical, rather than syntactic, nearest neighbours?",
    "opts": [
      "1",
      "2",
      "10",
      "Window size has no effect."
    ],
    "a": 2,
    "why": "صح! قاعدة مهمة جداً: Window صغير (1 أو 2) بيلقط القواعد النحوية والتركيب (syntactic/functional)، أما Window كبير (زي 10) فبيشوف الموضوع العام للجملة (topical associations)!",
    "wrong": [
      "غلط: Window = 1 صغير جداً وبيلقط أقرب جيران نحويين بس (اسم وصفة، فعل ومفعول).",
      "غلط: Window = 2 برضه ضيق وبيركز على النحو أكتر من الموضوع العام.",
      "",
      "غلط: حجم الـ window بيغيّر طبيعة التشابه اللي المتجهات بتتعلمه بشكل مباشر."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ6_3",
    "l": 28,
    "m": 4,
    "topic": "Quiz 6 (Model 6): Zero Co-occurrence Fallacy",
    "page": 1,
    "ref": "ANU Quiz 6 · Model 6 Q3",
    "model": 6,
    "q": "Two words never co-occur in the observed windowed corpus. What can be concluded?",
    "opts": [
      "They are semantically unrelated in all contexts.",
      "The observed matrix has zero for that pair, but this alone does not establish semantic unrelatedness.",
      "Their GloVe vectors must be identical.",
      "The vocabulary must exclude both words."
    ],
    "a": 1,
    "why": "صح! المترادفات أحياناً (زي 'automobile' و 'car' أو كلمتين من عالمين قريبين) عمرهم ما بييجوا جنب بعض في نفس النافذة! فصفر في المصفوفة المرصودة مش معناه إن مفيش علاقة معنى بينهم.",
    "wrong": [
      "غلط: ممكن يكونوا مترادفين فبيظهروا في سياقات متشابهة بدون ما ييجوا في نفس الجملة!",
      "",
      "غلط: مفيش أي قاعدة بتقول إنهم هيطلعوا متطابقين.",
      "غلط: كل كلمة موجودة في القاموس عادي حتى لو ما قابلتش كلمة تانية معينة."
    ],
    "diff": "متوسط"
  },
  {
    "id": "AQ6_4",
    "l": 6,
    "m": 2,
    "topic": "Quiz 6 (Model 6): Regex '*' Quantifier",
    "page": 1,
    "ref": "ANU Quiz 6 · Model 6 Q4",
    "model": 6,
    "q": "Which regex symbol represents zero or more occurrences of the preceding character or group?",
    "opts": [
      "+",
      "?",
      "*",
      "."
    ],
    "a": 2,
    "why": "صح! النجمة (*) يعني 'صفر أو أكتر' (zero or more). ودي من تريكات Regex الأساسية.",
    "wrong": [
      "غلط: العلامة + معناها 'مرة واحدة أو أكتر' (one or more).",
      "غلط: العلامة ? معناها 'صفر أو مرة واحدة بس' (optional / 0 or 1).",
      "",
      "غلط: النقطة (.) معناها أي حرف واحد (wildcard)، مش عدد مرات تكرار."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ6_5",
    "l": 10,
    "m": 2,
    "topic": "Quiz 6 (Model 6): Telecom Support Tickets Pipeline & BPE",
    "page": 1,
    "ref": "ANU Quiz 6 · Model 6 Case",
    "model": 6,
    "q": "Case Study: Telecom tickets have typos ('pasword', 'cant login'), emojis, codes ('XR-200'), phone numbers. Give a raw/preprocessed sample, 5-step pipeline with I/O, and justify word tokens vs BPE.",
    "opts": [
      "Strip all letters cleanly so XR-200 becomes 200 and use unigram whole-word vocab only",
      "Keep everything raw without lowercasing or regex masking and split on hyphens",
      "Mask only numbers and discard every English word shorter than 5 characters",
      "Lowercase -> Regex mask (PRODUCT_CODE, PHONE_NUM) -> clean noise -> fix typos -> BPE subword tokenization (splits misspelled/new codes without hitting <UNK>)"
    ],
    "a": 3,
    "why": "1) عينة: Raw=\"Help! I cant login, bad pasword on XR-200 call 555-0199\" -> Clean=[\"help\",\"cannot\",\"login\",\"bad\",\"password\",\"PRODUCT_CODE\",\"PHONE_NUM\"].\n2) البايبلاين: Lowercasing -> Regex masking (PRODUCT_CODE/PHONE_NUM) -> Noise/Emoji cleaning -> Spell/typo normalization -> Tokenization.\n3) Word vs BPE: BPE أفضل بكتير عشان أخطاء الكتابة والأكواد الجديدة ما تبقاش <UNK>، بل تتكسر لوحدات فرعية تحتفظ بالمعنى (زي pas + word).",
    "wrong": [
      "Whole-word يفقد الأخطاء الإملائية (pasword -> <UNK>) والأكواد.",
      "تقسيم الشرطات بيكسّر XR-200 لرموز مقطوعة.",
      "ده يمسح كلمات مهمة زي cant و bad.",
      ""
    ],
    "diff": "متوسط",
    "en": "Pipeline: (1) Lowercasing, (2) Regex normalization (phones -> PHONE_NUM, codes -> PRODUCT_CODE), (3) Emoji/noise stripping, (4) Common typo correction, (5) Tokenization. BPE subword tokens beat word tokens because noisy tickets have typos, novel product codes, and inflections that explode OOV rates in word-level vocabularies, whereas BPE retains subword meaning."
  },
  {
    "id": "AQ6_6",
    "l": 19,
    "m": 3,
    "topic": "Quiz 6 (Model 6): Corpus DF/IDF & TF-IDF Calculation",
    "page": 3,
    "ref": "ANU Quiz 6 · Model 6 Calc",
    "model": 6,
    "q": "Corpus (N=3): D1=\"The cat is on the mat\", D2=\"My dog and the cat are the best\", D3=\"The locals are playing\". Compute |V|, IDF(locals), IDF(dog), IDF(cat) with log10, and TF-IDF(cat, D1):",
    "opts": [
      "|V|=12; IDF(locals)=IDF(dog)≈0.4771 (highest), IDF(cat)≈0.1761; TF-IDF(cat,D1)≈0.02935",
      "|V|=14; IDF(cat)≈0.4771 (highest); TF-IDF(cat,D1)≈0.1761",
      "|V|=12; IDF(locals)=0; TF-IDF(cat,D1)≈0.0795",
      "|V|=11; TF-IDF(cat,D1)≈0.0587 because 'the' is repeated"
    ],
    "a": 0,
    "why": "صح!\n• القاموس بعد Lowercase = 12 كلمة فريدة (V={and,are,best,cat,dog,is,locals,mat,my,on,playing,the}).\n• locals و dog ظهروا في مستند واحد بس (DF=1) فـ IDF = log10(3/1) ≈ 0.4771 (الأعلى لأنهم نادرين ومميزين!).\n• cat ظهر في مستندين (D1, D2 -> DF=2) فـ IDF = log10(3/2) ≈ 0.1761.\n• في D1 طوله 6 كلمات، و cat ظهر مرة واحدة: TF-IDF = (1/6) × 0.1761 ≈ 0.02935.",
    "wrong": [
      "",
      "غلط: 'the' اتكرر في D1 و D2، ونسيت توحد الحروف أو عديت تكرار؛ كمان cat في مستندين مش واحد.",
      "غلط: اللي IDF بتاعه صفر هو 'the' اللي ظهر في كل المستندات (3/3)، مش 'locals'.",
      "غلط: عدد الكلمات الفريدة 12 مش 11، وطول D1 = 6 توكنز لأن الـ TF بيتحسب بالـ tokens."
    ],
    "diff": "متقدم"
  },
  {
    "id": "AQ8_1",
    "l": 15,
    "m": 2,
    "topic": "Quiz 8 (Model 8): BPE vs OOV Tokens",
    "page": 1,
    "ref": "ANU Quiz 8 · Model 8 Q1",
    "model": 8,
    "q": "BPE reduces the out-of-vocabulary problem because it:",
    "opts": [
      "stores every word form of the language in its vocabulary",
      "segments unseen words into known subword units learned from frequent symbol pairs",
      "discards rare words before training",
      "maps every unknown word to a single <UNK> token"
    ],
    "a": 1,
    "why": "صح! نفس الفكرة الأساسية: BPE بيفك الكلمة الغريبة لـ subwords معروفة بدل ما يرميها في <UNK> واحد.",
    "wrong": [
      "غلط: مفيش قاموس بيشيل كل كلمات اللغة وصيغها.",
      "",
      "غلط: حذف الكلمات النادرة بيزود الضياع.",
      "غلط: <UNK> واحد هو المشكلة اللي بنعالجها بـ BPE."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ8_2",
    "l": 22,
    "m": 3,
    "topic": "Quiz 8 (Model 8): Why Laplace Smoothing in Multinomial NB?",
    "page": 1,
    "ref": "ANU Quiz 8 · Model 8 Q2",
    "model": 8,
    "q": "In multinomial Naive Bayes, Laplace (add-one) smoothing is used to:",
    "opts": [
      "reduce the size of the vocabulary",
      "prevent a zero probability for a word that never occurred with a class in training",
      "normalize documents of different lengths",
      "remove stop words automatically"
    ],
    "a": 1,
    "why": "صح! في Naive Bayes بنضرب احتمالات الكلمات في بعض، فلو كلمة واحدة ما ظهرتش مع الفئة دي في التدريب احتمالها هيبقى صفر وهيصفّر الناتج كله! Add-one smoothing بتضيف 1 للبسط فتمنع الصفر.",
    "wrong": [
      "غلط: بالعكس القاموس بيفضل نفس الحجم V وبنزوده في المقام N_c + |V|.",
      "",
      "غلط: دي مش شغلتها؛ تطبيع الأطوال بيتعمل في Cosine similarity أو طول المتجهات.",
      "غلط: Smoothing ملوش علاقة بمسح الـ stop words."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ8_3",
    "l": 11,
    "m": 2,
    "topic": "Quiz 8 (Model 8): Lemmatization ('better'->'good', 'ran'->'run')",
    "page": 1,
    "ref": "ANU Quiz 8 · Model 8 Q3",
    "model": 8,
    "q": "Which normalization technique maps “better” to “good” and “ran” to “run”?",
    "opts": [
      "Porter stemming",
      "Lemmatization with part-of-speech information",
      "Lowercasing",
      "Stop-word removal"
    ],
    "a": 1,
    "why": "صح! الـ Stemming (زي Porter) بيقص الحروف من الآخر بقواعد غشيمة فما يعرفش إن أصل 'better' هو 'good' أو 'ran' هو 'run'! اللي بيعرف ده باستخدام القاموس والـ POS هو الـ Lemmatization.",
    "wrong": [
      "غلط: Porter stemmer بيقص لواحق بس (suffix stripping)، وعاجز قدام الأفعال والصفات الشاذة.",
      "",
      "غلط: Lowercasing بيحول الحروف لصغير بس ('Better' -> 'better').",
      "غلط: مسح الـ stop words بيشيل الكلمات الشائعة بس."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ8_4",
    "l": 25,
    "m": 4,
    "topic": "Quiz 8 (Model 8): Small vs Large Word2Vec Window",
    "page": 1,
    "ref": "ANU Quiz 8 · Model 8 Q4",
    "model": 8,
    "q": "Two Word2Vec models are trained on the same corpus, one using a small context window and another using a larger context window. Which outcome is most reasonable?",
    "opts": [
      "The small-window model may emphasize local syntactic relationships, while the larger-window model may capture broader topical associations.",
      "The larger-window model always produces better semantic representations.",
      "The small-window model cannot learn semantic similarities.",
      "Both models must produce identical embeddings if they use the same vocabulary."
    ],
    "a": 0,
    "why": "صح! الـ small window بيبص للكلمات اللازقة في بعض فبيتعلم الوظيفة النحوية والتركيب (syntactic)، والـ large window بيبص لـ مجال الجملة كله فبيتعلم المواضيع العامة (topical).",
    "wrong": [
      "",
      "غلط: مفيش حاجة اسمها 'always better'؛ ده trade-off حسب انت عايز علاقات نحوية ولا موضوعية.",
      "غلط: يقدر عادي يتعلم تشابهات معنوية قوية (وخصوصاً الكلمات اللي بتتبادل نفس المكان النحوي).",
      "غلط: تغيير الـ window معناه تغيير أزواج السياق بتاعة التدريب نفسها، فالـ embeddings أكيد هتختلف."
    ],
    "diff": "أساسي"
  },
  {
    "id": "AQ8_5",
    "l": 30,
    "m": 4,
    "topic": "Quiz 8 (Model 8): University Library Search Engine (Non-Neural)",
    "page": 1,
    "ref": "ANU Quiz 8 · Model 8 Case",
    "model": 8,
    "q": "Case Study: Build a search engine over 50,000 lecture notes/syllabi WITHOUT any neural network. Give sample data/query, document representation (inputs/outputs), and comparison metric.",
    "opts": [
      "VSM with TF-IDF weighting (downweights common terms like course) + Cosine similarity ranking (normalizes document length so long lectures do not beat short concise syllabi)",
      "Deep Bi-LSTM Transformer with Attention fine-tuned over 50 epochs",
      "Unnormalized raw dot product without IDF using Neural Bag-of-Words",
      "BPE pair merging evaluated with unclipped BLEU-1 precision"
    ],
    "a": 0,
    "why": "1) عينة: Doc=\"CS101 Intro to Computer Science Syllabus: Python programming...\", Query=\"Python programming algorithms syllabus\".\n2) التمثيل بدون شبكات عصبية: Vector Space Model (VSM) بأوزان TF-IDF لكل كلمة في القاموس (تخفف وزن الكلمات الشائعة زي course وتعلى وزن الكلمات المميزة زي backpropagation). Input: نص الكويري -> Output: قائمة مستندات مرتبة بالصلة.\n3) مقياس المقارنة: Cosine Similarity لأنها بتقيس الزاوية (تشابه الاتجاه) وبتعمل normalization للطول فمحاضرة طويلة ما تغلبش syllabus قصير لمجرد عدد الكلمات!",
    "wrong": [
      "",
      "السؤال اشترط صراحةً: WITHOUT any neural network!",
      "NBOW يعتمد على embeddings عصبية والضرب غير المطبع بيظلم المستندات القصيرة.",
      "BLEU للترجمة الآلية مش لمحرك بحث غير عصبي."
    ],
    "diff": "متوسط",
    "en": "Represent documents and queries in a Vector Space Model (VSM) with TF-IDF sparse vectors (Input: student query string; Output: ranked list of matching documents). Use Cosine Similarity to score query vs documents because it measures directional overlap normalized for document length, preventing long lecture notes from unfairly outranking concise syllabi."
  },
  {
    "id": "AQ8_6",
    "l": 21,
    "m": 3,
    "topic": "Quiz 8 (Model 8): Spam NB Calculation & Punctuation Rule",
    "page": 4,
    "ref": "ANU Quiz 8 · Model 8 Calc",
    "model": 8,
    "q": "Spam NB corpus: Spam=['Win a free prize now!', 'Free entry, claim your reward today'] (N=11), Ham=['Meeting moved to Monday.', 'Please review the attached report.'] (N=9). |V|=19 (keeping stop words). Classify d = “Claim your free report today!”:",
    "opts": [
      "Spam (Score(Spam) ≈ 4.938×10⁻⁷ > Score(Ham) ≈ 5.810×10⁻⁸; punctuation '!' must be removed)",
      "Ham (because 'report' appears only in Ham)",
      "Undefined because 'today!' with exclamation mark is not in V",
      "Spam Score equals 0 because 'report' has count 0 in Spam"
    ],
    "a": 0,
    "why": "صح! قاعدة مهمة في نموذج التصحيح الرسمي في ANU:\n• علامات الترقيم زي '!' و ',' لازم تتشال في الـ Tokenization! أما كلمات الـ stop words فـ optional (لو شلتها أو سيبتها صح بس المهم تلتزم بالأرقام صح).\n• هنا بالـ stop words: |V|=19، مقام Spam=30 ومقام Ham=28.\n• Score(Spam) = 0.5 × (2/30)×(2/30)×(3/30)×(1/30)×(2/30) ≈ 4.938×10⁻⁷.\n• Score(Ham) = 0.5 × (1/28)×(1/28)×(1/28)×(2/28)×(1/28) ≈ 5.810×10⁻⁸.\nإذن Spam!",
    "wrong": [
      "",
      "غلط: رغم إن 'report' جت في Ham بس، كلمات (claim, your, free, today) كلهم رجّحوا كفة Spam وبفرق كبير جداً (~8.5 أضعاف)!",
      "غلط: علامة التعجب بتتشال في الـ preprocessing فتتوحد 'today!' مع 'today'.",
      "غلط: إحنا بنستخدم Add-one Laplace smoothing، فـ count=0 في Spam بيدّي (0+1)/30 = 1/30 مش صفر."
    ],
    "diff": "متقدم"
  }
];
