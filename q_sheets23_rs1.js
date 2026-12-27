window.sheets23Rs1 = [
 {
  "id": "S2_1",
  "l": 40,
  "m": 6,
  "topic": "RNN vs Feedforward",
  "page": 1,
  "ref": "Sheet 2 Q1 · Sec 5 S11",
  "q": "Which feature mainly distinguishes an RNN from a standard feed-forward network?",
  "opts": [
   "It always has more hidden layers",
   "It reuses the same weights at every time step and carries a hidden state forward",
   "It can only process fixed-size inputs",
   "It does not need gradient descent to be trained"
  ],
  "a": 1,
  "why": "الـ RNN بتتميز بحاجتين: بتعيد استخدام نفس الأوزان في كل خطوة (Weight sharing) وبتنقل حالة مخفية (Hidden state) شايلة الذاكرة لقدام!",
  "wrong": [
   "مش شرط طبقات أكتر؛ الفرق في الوصلة المتكررة.",
   "",
   "الـ Feed-forward هي اللي مقيدة بطول ثابت، الـ RNN تقبل أطوال متغيرة.",
   "الـ RNN بتتدرب بـ Gradient descent عن طريق BPTT عادي."
  ]
 },
 {
  "id": "S2_2",
  "l": 40,
  "m": 6,
  "topic": "RNN h_{t-1}",
  "page": 1,
  "ref": "Sheet 2 Q2 · Sec 5 S11",
  "q": "In ht = tanh(Wh·ht−1 + Wx·xt + b), what does ht−1 represent?",
  "opts": [
   "The input word at the previous time step",
   "The predicted label of the previous word",
   "The gradient of the loss at the previous step",
   "The hidden state from the previous time step (the network’s memory so far)"
  ],
  "a": 3,
  "why": "hₜ₋₁ هو الـ hidden state من الخطوة السابقة — يعني ملخص ذاكرة الشبكة لكل الكلمات اللي قرأتها لحد دلوقتي.",
  "wrong": [
   "الكلمة السابقة هي xₜ₋₁.",
   "التصنيف المتوقع هو ŷₜ₋₁.",
   "التدرّج بيُحسب وقت الـ BPTT مش في المعادلة الأمامية.",
   ""
  ]
 },
 {
  "id": "S2_3",
  "l": 40,
  "m": 6,
  "topic": "Many-to-One RNN",
  "page": 1,
  "ref": "Sheet 2 Q3 · Sec 7 S3",
  "q": "Which task is an example of a many-to-one RNN setup?",
  "opts": [
   "Classifying a whole review as positive or negative",
   "Tagging every word in a sentence with its part of speech",
   "Generating a caption word by word from an image",
   "Translating a sentence token by token into another language"
  ],
  "a": 0,
  "why": "Many-to-One يعني تدخّل كلمات كتير (مراجعة كاملة) وتطلّع قرار واحد في الآخر (إيجابي ولا سلبي) زي Sentiment Analysis!",
  "wrong": [
   "",
   "وسم كل كلمة اسمه Sequence Labeling (Synced Many-to-Many).",
   "صورة لكلمات اسمه One-to-Many.",
   "ترجمة جملة لجملة اسمها Many-to-Many (Seq2Seq)."
  ]
 },
 {
  "id": "S2_4",
  "l": 42,
  "m": 6,
  "topic": "Vanishing Gradient Problem",
  "page": 1,
  "ref": "Sheet 2 Q4 · Sec 5 S18–20",
  "q": "What is the vanishing-gradient problem in RNNs?",
  "opts": [
   "Gradients grow so large that the weights overflow",
   "Gradients shrink as they travel back through many time steps, so early tokens barely influence learning",
   "The training data disappears from memory during training",
   "The loss becomes exactly zero after the first epoch"
  ],
  "a": 1,
  "why": "وقت الرجوع بالخطأ (BPTT)، المشتقات بتتضرب في بعض كتير؛ لو أقل من 1، الإشارة بتصغر وتقرب من الصفر فالكلمات الأولى مش بتأثر في التعلم!",
  "wrong": [
   "ده وصف Exploding gradients.",
   "",
   "الداتا في الرام مبتتمسحش.",
   "الخسارة مبتبقاش صفر بسبب التلاشي."
  ]
 },
 {
  "id": "S2_5",
  "l": 45,
  "m": 6,
  "topic": "LSTM Gates",
  "page": 1,
  "ref": "Sheet 2 Q5 · Sec 6 S4–5",
  "q": "Which of the following is NOT one of the gates of a standard LSTM?",
  "opts": [
   "Attention gate",
   "Forget gate",
   "Input gate",
   "Output gate"
  ],
  "a": 0,
  "why": "الـ LSTM عنده 3 بوابات بالاسم: Forget و Input و Output. مفيش حاجة اسمها Attention gate جوه الـ LSTM!",
  "wrong": [
   "",
   "دي بوابة أساسية في الـ LSTM.",
   "دي بوابة أساسية في الـ LSTM.",
   "دي بوابة أساسية في الـ LSTM."
  ]
 },
 {
  "id": "S2_6",
  "l": 57,
  "m": 8,
  "topic": "Q, K, V Meaning",
  "page": 1,
  "ref": "Sheet 2 Q6 · Sec 8 v1 S6",
  "q": "In attention, what do Q, K and V stand for?",
  "opts": [
   "Question, Knowledge, Vocabulary",
   "Quantity, Kernel, Vector",
   "Queue, Keyword, Variance",
   "Query, Key, Value"
  ],
  "a": 3,
  "why": "Q = Query (بدور على إيه)، K = Key (بعرض إيه)، V = Value (شايل معلومة إيه).",
  "wrong": [
   "تسمية غلط.",
   "تسمية غلط.",
   "تسمية غلط.",
   ""
  ]
 },
 {
  "id": "S2_7",
  "l": 58,
  "m": 8,
  "topic": "Transformer Parallelism",
  "page": 1,
  "ref": "Sheet 2 Q7 · Sec 8 v1 S3",
  "q": "What is the main training-speed advantage of Transformers over RNNs?",
  "opts": [
   "They have no parameters to learn",
   "All positions in a sequence can be processed in parallel",
   "They process tokens strictly one after another",
   "They never need GPUs"
  ],
  "a": 1,
  "why": "الـ Transformer بيشتغل بالتوازي (in parallel) على كل كلمات الجملة في نفس اللحظة وقت التدريب، عكس الـ RNN المتسلسل!",
  "wrong": [
   "الـ Transformer فيه ملايين البارامترات (W_Q, W_K, W_V, FFN...).",
   "",
   "المعالجة كلمة ورا كلمة ده عيب الـ RNN.",
   "بيستغل الـ GPUs بقوة بسبب التوازي."
  ]
 },
 {
  "id": "S2_8",
  "l": 62,
  "m": 8,
  "topic": "Positional Encodings Reason",
  "page": 1,
  "ref": "Sheet 2 Q8 · Sec 8 v1 S17",
  "q": "Why are positional encodings added to the input embeddings of a Transformer?",
  "opts": [
   "Self-attention by itself has no notion of word order",
   "To reduce the vocabulary size",
   "To replace the softmax function",
   "To make the embeddings smaller"
  ],
  "a": 0,
  "why": "الـ Self-Attention لوحده بيعامل الجملة كأنها 'كيس كلمات' ميعرفش مين جه قبل مين (lacks positionality)، فبنجمع Positional Encodings عشان نعرفه الترتيب!",
  "wrong": [
   "",
   "القاموس حجمه ثابت ملوش دعوة.",
   "الـ Softmax لسه موجودة في الانتباه.",
   "الـ Positional Encoding بيتجمع بنفس الحجم d_model مش بيصغره."
  ]
 },
 {
  "id": "S2_9",
  "l": 53,
  "m": 7,
  "topic": "Attention in Seq2Seq",
  "page": 2,
  "ref": "Sheet 2 Q9 · Sec 7 S12",
  "q": "Attention was first added to encoder–decoder (seq2seq) models mainly to:",
  "opts": [
   "Let the decoder look at all encoder states instead of one fixed vector",
   "Reduce the number of training examples needed",
   "Convert the text to lowercase automatically",
   "Replace the loss function with accuracy"
  ],
  "a": 0,
  "why": "بدل ما الـ Decoder يتسجن في متجه واحد في الآخر، الـ Attention خلّته يرجع يبص على كل حالات الـ Encoder في كل خطوة ترجمة!",
  "wrong": [
   "",
   "مبيقللش أمثلة التدريب.",
   "دي شغلة preprocessing مش attention.",
   "دالة الخسارة لسه Cross-Entropy."
  ]
 },
 {
  "id": "S2_10",
  "l": 44,
  "m": 6,
  "topic": "Gradient Clipping",
  "page": 2,
  "ref": "Sheet 2 Q10 · Sec 5 S22",
  "q": "Gradient clipping is mainly used to:",
  "opts": [
   "Fix the vanishing-gradient problem",
   "Increase the vocabulary size",
   "Remove stop words from the input",
   "Prevent exploding gradients by capping their norm"
  ],
  "a": 3,
  "why": "الـ Gradient clipping بيقص طول المتجه لو عدا عتبة معينة عشان يمنع الـ Exploding gradients (وNaN)! ومش بيحل التلاشي خالص.",
  "wrong": [
   "تحذير: الـ Clipping لا يحل الـ Vanishing gradients!",
   "ملوش دعوة بالقاموس.",
   "دي شغلة preprocessing.",
   ""
  ]
 },
 {
  "id": "S2_11",
  "l": 45,
  "m": 6,
  "topic": "Forget Gate Close to 0",
  "page": 2,
  "ref": "Sheet 2 Q11 · Sec 6 S7",
  "q": "In an LSTM, a forget-gate value close to 0 for a component of the cell state means:",
  "opts": [
   "That component of the old cell state is kept unchanged",
   "The network stops training",
   "That component of the old cell state is (almost) erased",
   "The current input is ignored"
  ],
  "a": 2,
  "why": "عشان بنضرب fₜ ⊙ cₜ₋₁، فـ 0 معناها اضرب في صفر وامسح المعلومة القديمة دي من الذاكرة!",
  "wrong": [
   "الاحتفاظ بيحصل لما fₜ = 1.",
   "الشبكة بتكمل عادي.",
   "",
   "المدخل الجديد بتتحكم فيه Input gate iₜ."
  ]
 },
 {
  "id": "S2_12",
  "l": 45,
  "m": 6,
  "topic": "LSTM Cell State Gradient Flow",
  "page": 2,
  "ref": "Sheet 2 Q12 · Sec 6 S4,12",
  "q": "Why does the LSTM cell state help gradients flow across long distances?",
  "opts": [
   "It stores the entire training set",
   "It removes the need for backpropagation",
   "It is updated mainly by element-wise gating and addition, not by repeated matrix multiplication and squashing",
   "It uses so many parameters that gradients are forced to be large"
  ],
  "a": 2,
  "why": "سير الذاكرة (Cₜ = fₜ⊙Cₜ₋₁ + iₜ⊙C̃ₜ) بيتحدث بضرب عنصري وجمع فقط من غير ضرب مصفوفات متكرر ولا عصر tanh على الخط، فالتدرج بيمشي لمسافات طويلة بسهولة!",
  "wrong": [
   "مش بيخزن داتا التدريب.",
   "لسه بيتدرب بالـ BPTT.",
   "",
   "مفيش إجبار على كبر التدرجات؛ هي مجرد بوابة سالكة."
  ]
 },
 {
  "id": "S2_13",
  "l": 47,
  "m": 6,
  "topic": "Where Bi-LSTM Fails",
  "page": 2,
  "ref": "Sheet 2 Q13 · Sec 6 S16",
  "q": "For which task is a Bidirectional LSTM NOT appropriate?",
  "opts": [
   "Real-time next-word prediction, where future words are not yet available",
   "Named entity recognition on complete sentences",
   "Part-of-speech tagging of complete sentences",
   "Sentiment classification of a complete review"
  ],
  "a": 0,
  "why": "الـ Bi-LSTM محتاج الجملة كاملة من الأول للآخر! في إكمال الكلام الحي (real-time next-word)، المستقبل لسه متكتبش أصلاً.",
  "wrong": [
   "",
   "الجملة كاملة متاحة في NER فـ Bi-LSTM ممتاز.",
   "الجملة كاملة متاحة في POS فـ Bi-LSTM ممتاز.",
   "المراجعة كاملة متاحة فـ Bi-LSTM ممتاز."
  ]
 },
 {
  "id": "S2_14",
  "l": 52,
  "m": 7,
  "topic": "Seq2Seq Bottleneck Definition",
  "page": 2,
  "ref": "Sheet 2 Q14 · Sec 7 S11",
  "q": "What is the “bottleneck” problem of the basic encoder–decoder model?",
  "opts": [
   "The decoder can only produce a single word",
   "The encoder cannot read punctuation",
   "The vocabulary must be smaller than 100 words",
   "The whole source sentence must be compressed into one fixed-size vector"
  ],
  "a": 3,
  "why": "عنق الزجاجة يعني مهما كانت جملة المصدر طويلة (10 أو 80 كلمة)، لازم تتعصر جوه متجه واحد بحجم ثابت في آخر الـ Encoder!",
  "wrong": [
   "الـ Decoder بيطلع جملة كاملة.",
   "الـ Encoder بيقرا علامات الترقيم عادي.",
   "القاموس ممكن يبقى عشرات الآلاف.",
   ""
  ]
 },
 {
  "id": "S2_15",
  "l": 55,
  "m": 7,
  "topic": "Softmax Attention Weights Property",
  "page": 2,
  "ref": "Sheet 2 Q15 · Sec 7 S14",
  "q": "Which statement about attention weights (after softmax) is true?",
  "opts": [
   "They can be negative and sum to 0",
   "They are always equal for every token",
   "They sum to the number of tokens in the sentence",
   "They are non-negative and sum to 1"
  ],
  "a": 3,
  "why": "الـ Softmax بيحوّل الدرجات لأرقام موجبة (≥ 0) ومجموعها بيساوي 1 بالظبط (100%)!",
  "wrong": [
   "مفيش سوالب بعد Softmax والمجموع 1 مش 0.",
   "متساوية بس لو الدرجات متساوية.",
   "مجموعهم 1 مش طول الجملة.",
   ""
  ]
 },
 {
  "id": "S2_16",
  "l": 66,
  "m": 8,
  "topic": "Case 1: Banking Assistant (Transformer vs LSTM)",
  "page": 3,
  "ref": "Sheet 2 Q16 · Sec 8 v1 S3",
  "context": "Case Study 1: A bank wants an assistant that answers questions about policy documents of about 2,000 tokens each. The team has several GPUs, a large training set, and needs fast training. They compare a 2-layer LSTM with a Transformer encoder that has 8 attention heads.",
  "q": "Which choice is best justified, and why?",
  "opts": [
   "The LSTM: it processes all tokens of a document in parallel",
   "The LSTM: it has no long-range dependency problem at all",
   "The Transformer: it has no parameters, so it trains instantly",
   "The Transformer: training is parallel across positions and any two tokens are connected directly by attention"
  ],
  "a": 3,
  "why": "عندهم كذا GPU وداتا كبيرة ووثيقة 2000 توكن: الـ Transformer بيعالج كل المواضع بالتوازي (parallel) وبيربط أي كلمتين في خطوة واحدة مباشرة O(1)!",
  "wrong": [
   "الـ LSTM متسلسل ومش بيشتغل بالتوازي عبر الزمن.",
   "في 2000 توكن حتى الـ LSTM بيتعب.",
   "الـ Transformer فيه ملايين البارامترات.",
   ""
  ]
 },
 {
  "id": "S2_17",
  "l": 58,
  "m": 8,
  "topic": "Case 1: Attention Score Entries (n=2000, 8 heads)",
  "page": 3,
  "ref": "Sheet 2 Q17 · Sec 8 v2 S5,31",
  "context": "Case Study 1: Document length n = 2,000 tokens; Transformer layer with 8 attention heads.",
  "q": "For one document of n = 2,000 tokens, how many attention-score entries does ONE Transformer layer compute across its 8 heads (n × n per head)?",
  "opts": [
   "4,000,000",
   "32,000,000",
   "16,000",
   "8,000,000"
  ],
  "a": 1,
  "why": "الرأس الواحدة بتعمل مصفوفة n×n = 2000×2000 = 4,000,000 خانة. ومع 8 رؤوس نضرب 8 × 4,000,000 = 32,000,000 خانة!",
  "wrong": [
   "ده بتاع رأس واحدة بس (نسيت تضرب في 8 رؤوس!).",
   "",
   "ده 8 × 2000 (نسيت تربع n!).",
   "ضربت غلط."
  ]
 },
 {
  "id": "S2_18",
  "l": 58,
  "m": 8,
  "topic": "Case 1: Solving GPU OOM on Long Docs",
  "page": 3,
  "ref": "Sheet 2 Q18 · Sec 8 v1 S36",
  "context": "Case Study 1: The Transformer layer computes 32,000,000 entries per layer on 2,000-token documents.",
  "q": "The GPU runs out of memory on 2,000-token inputs. Which strategy best addresses this?",
  "opts": [
   "Remove the positional encodings",
   "Increase the number of heads",
   "Split documents into overlapping chunks (or use an efficient/sparse attention variant) to avoid the full n² cost",
   "Replace softmax with a linear function and remove all masks"
  ],
  "a": 2,
  "why": "الذاكرة خلصت بسبب تعقيد O(n²) التربيعي. الحل العملي نقسم الوثائق لأجزاء متداخلة (chunks / RAG) أو نستخدم Sparse/Efficient Attention!",
  "wrong": [
   "حذف الترتيب مبيقللش n×n ويبوظ الفهم.",
   "تزويد الرؤوس هيزود الذاكرة أكتر ويخربها!",
   "",
   "ده هيبوظ الموديل."
  ]
 },
 {
  "id": "S2_19",
  "l": 60,
  "m": 8,
  "topic": "Case 2: PPL≈1 & Missing Causal Mask",
  "page": 3,
  "ref": "Sheet 2 Q19 · Sec 8 v2 S40",
  "context": "Case Study 2: A student builds a decoder-only Transformer to generate Egyptian-Arabic text. Training perplexity drops almost to 1, yet the generated text is meaningless. The student also notices that shuffling the words of an input sentence gives exactly the same output representations for each word (just in shuffled order).",
  "q": "What bug most likely explains the near-perfect training perplexity but poor generation?",
  "opts": [
   "The learning rate is exactly zero",
   "The vocabulary contains only one word",
   "The causal mask is missing, so each position can see the very token it must predict",
   "Dropout was applied to the loss"
  ],
  "a": 2,
  "why": "الـ Perplexity نزلت لـ 1 معناها Loss ≈ 0: يعني غش! الـ Causal mask واقع فكل كلمة بتشوف الكلمة اللي مفروض تتوقعها وقت التدريب، ولما تيجي تولّد مفيش غش فتبوظ!",
  "wrong": [
   "لو LR = 0 الخسارة مش هتنزل.",
   "مش ده السبب المعتاد لـ shuffled output مع غش.",
   "",
   "Dropout على الـ loss مش بيسبب تسريب مستقبل."
  ]
 },
 {
  "id": "S2_20",
  "l": 62,
  "m": 8,
  "topic": "Case 2: Shuffling Gives Identical Vectors",
  "page": 3,
  "ref": "Sheet 2 Q20 · Sec 8 v2 S2",
  "context": "Case Study 2: Shuffling the words of an input sentence gives exactly the same output representations for each word (just in shuffled order).",
  "q": "What most likely explains the identical outputs after shuffling the input words?",
  "opts": [
   "No positional encoding is used, so the model is blind to word order",
   "The model uses too many attention heads",
   "The softmax was applied over the wrong axis only on shuffled data",
   "The hidden size is larger than the vocabulary"
  ],
  "a": 0,
  "why": "لأن الـ Self-Attention من غير Positional Encoding مش بيشوف الترتيب (permutation equivariant)، فلما تشقلب الكلمات بيطلع نفس التمثيل لكل كلمة بنفس القيم في ترتيبها المتشقلب!",
  "wrong": [
   "",
   "عدد الرؤوس مبيمسحش الترتيب لو PE موجود.",
   "محور Softmax ثابت مبيفرقش بين مرتب ومتشقلب.",
   "ملوش علاقة."
  ]
 },
 {
  "id": "S2_21",
  "l": 60,
  "m": 8,
  "topic": "Case 2: Causal Mask Blocked Entries (n=4)",
  "page": 3,
  "ref": "Sheet 2 Q21 · Sec 8 v2 S40",
  "q": "For a sequence of 4 tokens, how many of the 16 entries of the causal mask are blocked (set to −∞)?",
  "opts": [
   "4",
   "6",
   "10",
   "12"
  ],
  "a": 1,
  "why": "المصفوفة 4×4 = 16 خانة. المسموح: القطر الرئيسي (4) واللي تحته (6) = 10. الممنوع (فوق القطر الرئيسي) = n(n−1)/2 = 4×3/2 = 6 خانات!",
  "wrong": [
   "4 ده القطر الرئيسي بس.",
   "",
   "10 ده عدد الخانات المسموحة مش الممنوعة!",
   "حساب غلط."
  ]
 },
 {
  "id": "S2_P1",
  "l": 40,
  "m": 6,
  "topic": "Sheet 2 Problem 1: RNN h₁",
  "page": 4,
  "ref": "Sheet 2 Prob 1.1 · Sec 5 S13",
  "context": "Problem 1: I love NLP. x₁ = [1, 0]ᵀ, x₂ = [0, 1]ᵀ, x₃ = [1, 1]ᵀ, h₀ = [0, 0]ᵀ, bₕ = [0, 0]ᵀ, Wₓₕ = [[0.5, 0.2], [0.1, 0.4]], Wₕₕ = [[0.2, 0.1], [0.3, 0.2]]. Formula: hₜ = tanh(Wₓₕ xₜ + Wₕₕ hₜ₋₁ + bₕ).",
  "q": "Calculate the hidden state h₁.",
  "why": "Wₓₕ x₁ = [0.5(1)+0.2(0), 0.1(1)+0.4(0)]ᵀ = [0.5, 0.1]ᵀ. و Wₕₕ h₀ = [0, 0]ᵀ. إذن h₁ = tanh([0.5, 0.1]ᵀ) = [0.4621, 0.0997]ᵀ.",
  "en": "h₁ = tanh([0.5, 0.1]ᵀ) = [0.4621, 0.0997]ᵀ",
  "opts": [
   "[0.5000, 0.1000]ᵀ",
   "[0.4621, 0.0997]ᵀ",
   "[0.0997, 0.4621]ᵀ",
   "[0.6044, 0.3799]ᵀ"
  ],
  "a": 1,
  "wrong": [
   "دي قيمة ما قبل tanh!",
   "",
   "الإحداثيين مقلوبين.",
   "ضرب مصفوفة غلط."
  ]
 },
 {
  "id": "S2_P2",
  "l": 40,
  "m": 6,
  "topic": "Sheet 2 Problem 1: RNN h₂",
  "page": 4,
  "ref": "Sheet 2 Prob 1.2 · Sec 5 S13",
  "context": "Continuing Problem 1: x₂ = [0, 1]ᵀ, h₁ = [0.4621, 0.0997]ᵀ.",
  "q": "Calculate the hidden state h₂.",
  "why": "Wₓₕ x₂ = [0.2, 0.4]ᵀ. و Wₕₕ h₁ = [0.2(0.4621)+0.1(0.0997), 0.3(0.4621)+0.2(0.0997)]ᵀ = [0.1024, 0.1586]ᵀ. اجمع = [0.3024, 0.5586]ᵀ -> h₂ = tanh([0.3024, 0.5586]ᵀ) = [0.2935, 0.5069]ᵀ.",
  "en": "h₂ = tanh([0.3024, 0.5586]ᵀ) = [0.2935, 0.5069]ᵀ",
  "opts": [
   "[0.5069, 0.2935]ᵀ",
   "[0.2935, 0.5069]ᵀ",
   "[0.4621, 0.0997]ᵀ",
   "[0.3024, 0.5586]ᵀ"
  ],
  "a": 1,
  "wrong": [
   "عكس الإحداثيات.",
   "",
   "ده ناتج الخطوة الأولى h1.",
   "دي قيمة z2 قبل tanh."
  ]
 },
 {
  "id": "S2_P3",
  "l": 40,
  "m": 6,
  "topic": "Sheet 2 Problem 1: RNN h₃",
  "page": 4,
  "ref": "Sheet 2 Prob 1.3 · Sec 5 S13",
  "context": "Continuing Problem 1: x₃ = [1, 1]ᵀ, h₂ = [0.2935, 0.5069]ᵀ.",
  "q": "Calculate the hidden state h₃.",
  "why": "Wₓₕ x₃ = [0.7, 0.5]ᵀ. و Wₕₕ h₂ = [0.2(0.2935)+0.1(0.5069), 0.3(0.2935)+0.2(0.5069)]ᵀ = [0.1094, 0.1894]ᵀ. اجمع = [0.8094, 0.6894]ᵀ -> h₃ = tanh([0.8094, 0.6894]ᵀ) = [0.6693, 0.5976]ᵀ.",
  "en": "h₃ = tanh([0.8094, 0.6894]ᵀ) = [0.6693, 0.5976]ᵀ",
  "opts": [
   "[0.5976, 0.6693]ᵀ",
   "[0.1094, 0.1894]ᵀ",
   "[0.6693, 0.5976]ᵀ",
   "[0.8094, 0.6894]ᵀ"
  ],
  "a": 2,
  "wrong": [
   "ترتيب معكوس.",
   "دي قيمة Whh·h2 فقط من غير جمع Wxh·x3.",
   "",
   "دي قيمة z3 قبل تطبيق tanh."
  ]
 },
 {
  "id": "S2_P4",
  "l": 40,
  "m": 6,
  "topic": "Sheet 2 Problem 1: How x₁ Reaches h₃",
  "page": 4,
  "ref": "Sheet 2 Prob 1.4",
  "q": "Explain how information from the first word can influence the hidden state at the third time step.",
  "why": "بالبلدي: الكلمة الأولى x₁ اتخزنت جوه h₁، وبعدين h₁ اتضربت في Wₕₕ ودخلت في حساب h₂، وبعدين h₂ اتضربت تاني في Wₕₕ ودخلت جوه h₃ — فالمعلومة اتنقلت عبر سلسلة الحالات المخفية.",
  "en": "x₁ shapes h₁, which passes via W_hh into h₂, which then passes via W_hh into h₃.",
  "opts": [
   "W_xh connects x₁ directly to every future time step",
   "x₁ updates output layer directly without W_hh",
   "x₁ shapes h₁ -> passed via W_hh to h₂ -> passed via W_hh to h₃",
   "x₁ overwrites h₃ independently of h₂"
  ],
  "a": 2,
  "wrong": [
   "W_xh بتضرب في xₜ الحالي فقط في كل خطوة.",
   "الـ RNN التسلسلي مبيقفزش على الخطوات.",
   "",
   "لا، المعلومة تمشي بالتسلسل h1 ثم h2 ثم h3."
  ]
 },
 {
  "id": "S2_P5",
  "l": 42,
  "m": 6,
  "topic": "Sheet 2 Problem 1: Long Sequences & Vanishing Gradient",
  "page": 4,
  "ref": "Sheet 2 Prob 1.5",
  "q": "What happens to information from earlier words when the sequence becomes very long? Explain the vanishing gradient problem.",
  "why": "المعلومة القديمة بتضعف تدريجيًا (decay + recency bias). وفي الـ BPTT، المشتقات بتتضرب عبر خطوات كتير في Wₕₕ ومشتقة الـ tanh (<1)، فالتدرّج بيصغر أسيًا لحد ≈ 0 (Vanishing Gradient) والموديل ميتعلمش التبعيات البعيدة.",
  "en": "Early information decays over long chains; during BPTT, repeated multiplication of small derivatives shrinks gradients exponentially toward zero.",
  "opts": [
   "Weights freeze at 1.0 automatically",
   "Early information decays over long chains; repeated BPTT Jacobian/derivative multiplications (<1) shrink gradients toward 0 (vanishing)",
   "Gradients always explode toward +infinity regardless of eigenvalues",
   "Recurrent connections skip older inputs cleanly via residual addition"
  ],
  "a": 1,
  "wrong": [
   "الأوزان بتفضل تتأثر بالتدريب لو المشتقة مش صفر.",
   "",
   "الانفجار بيحصل لو القيم أكبر من 1، التلاشي لو أقل من 1.",
   "الـ RNN البسيط مفيهوش Residual paths."
  ]
 },
 {
  "id": "S2_P6",
  "l": 45,
  "m": 6,
  "topic": "Sheet 2 Problem 2: LSTM Cₜ",
  "page": 4,
  "ref": "Sheet 2 Prob 2.6",
  "context": "Problem 2: fₜ = 0.8, iₜ = 0.6, C̃ₜ = 0.5, Cₜ₋₁ = 0.4, oₜ = 0.7. Equations: Cₜ = fₜ Cₜ₋₁ + iₜ C̃ₜ; hₜ = oₜ tanh(Cₜ).",
  "q": "Calculate the new cell state Cₜ.",
  "why": "Cₜ = (0.8 × 0.4) + (0.6 × 0.5) = 0.32 + 0.30 = 0.62.",
  "en": "Cₜ = 0.8×0.4 + 0.6×0.5 = 0.62",
  "opts": [
   "0.55",
   "0.62",
   "0.92",
   "0.32"
  ],
  "a": 1,
  "wrong": [
   "مش ناتج الجمع.",
   "",
   "دي قيمة جمع خاطئة.",
   "دي (0.8×0.4) من غير جمع الجزء الجديد."
  ]
 },
 {
  "id": "S2_P7",
  "l": 45,
  "m": 6,
  "topic": "Sheet 2 Problem 2: LSTM hₜ",
  "page": 4,
  "ref": "Sheet 2 Prob 2.7",
  "context": "Continuing Problem 2: Cₜ = 0.62, oₜ = 0.7.",
  "q": "Calculate the new hidden state hₜ.",
  "why": "hₜ = 0.7 × tanh(0.62) = 0.7 × 0.551128 = 0.3858.",
  "en": "hₜ = 0.7 × tanh(0.62) ≈ 0.3858",
  "opts": [
   "0.5511",
   "0.4340",
   "0.6200",
   "0.3858"
  ],
  "a": 3,
  "wrong": [
   "دي tanh(0.62) من غير الضرب في oₜ=0.7!",
   "حساب خاطئ.",
   "دي Cₜ قبل tanh وضرب oₜ.",
   ""
  ]
 },
 {
  "id": "S2_P8",
  "l": 45,
  "m": 6,
  "topic": "Sheet 2 Problem 2: Forget Gate Contribution",
  "page": 4,
  "ref": "Sheet 2 Prob 2.8",
  "q": "Explain the contribution of the forget gate to the new cell state.",
  "why": "بوابة النسيان (fₜ = 0.8) احتفظت بـ 80% من الذاكرة القديمة (0.8×0.4 = 0.32) ومسحت 20% منها بس قبل إضافة الجديد.",
  "en": "With fₜ = 0.8, the forget gate retains 80% of Cₜ₋₁ (0.32) and discards 20% before adding new candidate content.",
  "opts": [
   "Forces hₜ to equal 0.8",
   "Erases 80% of old memory and keeps 20%",
   "Retains 80% of Cₜ₋₁ (0.32) and discards 20% before adding new candidate content",
   "Multiplies candidate content C̃ₜ by 0.8"
  ],
  "a": 2,
  "wrong": [
   "البوابة oₜ هي اللي بتقرا للخرج hₜ.",
   "القريب من 1 بيحتفظ والقريب من 0 بيمسح.",
   "",
   "المرشح C̃ₜ مضروب في Input gate iₜ مش fₜ."
  ]
 },
 {
  "id": "S2_P9",
  "l": 45,
  "m": 6,
  "topic": "Sheet 2 Problem 2: If fₜ = 0.1",
  "page": 4,
  "ref": "Sheet 2 Prob 2.9",
  "q": "Suppose the forget gate becomes 0.1 instead of 0.8. Calculate the new cell state.",
  "why": "Cₜ = (0.1 × 0.4) + (0.6 × 0.5) = 0.04 + 0.30 = 0.34 (هنا احتفظ بـ 10% فقط ومسح 90%!).",
  "en": "Cₜ = 0.1×0.4 + 0.6×0.5 = 0.34",
  "opts": [
   "0.04",
   "0.62",
   "0.34",
   "0.90"
  ],
  "a": 2,
  "wrong": [
   "دي 0.1×0.4 لوحدها من غير جمع 0.6×0.5.",
   "دي كانت عند fₜ = 0.8.",
   "",
   "حسبة غلط."
  ]
 },
 {
  "id": "S2_P10",
  "l": 45,
  "m": 6,
  "topic": "Sheet 2 Problem 2: Why LSTM Beats Vanilla RNN",
  "page": 4,
  "ref": "Sheet 2 Prob 2.10",
  "q": "Explain why LSTMs are generally better than vanilla RNNs at capturing long-term dependencies.",
  "why": "بسبب سير الذاكرة Cell State Cₜ اللي بيتحدث بالجمع والضرب العنصري من غير ضرب مصفوفات أو tanh مباشر على الخط، والبوابات التلاتة بتفتح مسار سالك للتدرّج يعدي عشرات الخطوات.",
  "en": "The gated, additive cell-state path lets information and gradients flow over many steps without repeated matrix squashing.",
  "opts": [
   "The gated, additive cell-state path lets gradients flow across many steps without repeated matrix squashing",
   "It strictly uses higher learning rates only",
   "It turns sequential tokens into parallel encoders during forward pass",
   "It removes all gates and nonlinear activations"
  ],
  "a": 0,
  "wrong": [
   "",
   "الميزة معمارية مش مجرد learning rate.",
   "LSTM لسه متسلسل مش parallel زي Transformer.",
   "الميزة أصلاً في وجود البوابات وسير الذاكرة الجمعي."
  ]
 },
 {
  "id": "S2_C1",
  "l": 70,
  "m": 9,
  "topic": "Sheet 2 Case Study: Architecture Design",
  "page": 5,
  "ref": "Sheet 2 CS 1.1",
  "context": "Case Study: English ↔ Low-resource Arabic dialect MT with only 15,000 parallel sentence pairs, informal expressions, different word orders, and context-dependent words.",
  "q": "Design a suitable encoder-decoder architecture for this problem.",
  "why": "نستخدم Bi-LSTM Encoder (يقرا الجملة في الاتجاهين) + Attention Mechanism + LSTM Decoder (أو Pretrained Multilingual Transformer زي mBART/mT5 معمول له fine-tuning عشان الداتا 15 ألف بس!) مع Subword Tokenization (BPE) للعامية.",
  "en": "Use a Bi-LSTM Encoder + Attention + LSTM Decoder (or fine-tuned pretrained mT5/mBART) with BPE subword tokenization.",
  "opts": [
   "Vanilla unigram RNN without decoder or attention",
   "BERT Encoder-only with softmax classification",
   "Unigram TF-IDF cosine lookup table only",
   "Use a Bi-LSTM Encoder + Attention + LSTM Decoder (or fine-tuned pretrained mT5/mBART) paired with BPE subwords"
  ],
  "a": 3,
  "wrong": [
   "RNN بدون Attention بيضغط الجملة في متجه وحيد ويفشل مع اختلاف الترتيب.",
   "BERT Encoder-only مبيولدش ترجمة حرة مباشرة بدون Decoder.",
   "TF-IDF مبيولدش ترجمة كاملة لجمل جديدة.",
   ""
  ]
 },
 {
  "id": "S2_C2",
  "l": 52,
  "m": 7,
  "topic": "Sheet 2 Case Study: Basic Seq2Seq Limits",
  "page": 5,
  "ref": "Sheet 2 CS 1.2",
  "q": "Explain the limitations of using a basic Seq2Seq model without attention.",
  "why": "عنق الزجاجة (ضغط الجملة في متجه واحد)، الفشل مع اختلاف ترتيب الكلمات (Word Order Flip بين العربي والإنجليزي)، وتلاشي التدرّج عبر الجمل الطويلة.",
  "en": "Single-vector bottleneck, difficulty handling word-order reversals across languages, and vanishing gradients on long sentences.",
  "opts": [
   "Greedy decoding ignores probabilities",
   "It has too many decoder layers to fit in GPU RAM",
   "Single-vector bottleneck, failure with word-order reversals across languages, and vanishing gradients on long sentences",
   "Attention weights take quadratic memory inside encoder only"
  ],
  "a": 2,
  "wrong": [
   "العيب الموصوف خاص بغياب Attention في Seq2Seq التقليدي.",
   "المشكلة الأساسية المعمارية هي ضغط الجملة في متجه واحد.",
   "",
   "النظام هنا من غير Attention أصلاً!"
  ]
 },
 {
  "id": "S2_C3",
  "l": 53,
  "m": 7,
  "topic": "Sheet 2 Case Study: How Attention Improves MT",
  "page": 5,
  "ref": "Sheet 2 CS 1.3",
  "q": "How would attention improve the translation process?",
  "why": "بتلغي عنق الزجاجة لأنها تخلي الـ Decoder يبص على كل حالات الـ Encoder عند كل كلمة، بتتعامل ممتاز مع عكس الترتيب (Soft Alignment)، بتعمل Gradient Shortcuts، وبتدينا Heatmap للتفسير.",
  "en": "Eliminates the bottleneck via dynamic encoder access, handles non-monotonic word order via soft alignment, shortcuts gradients, and improves interpretability.",
  "opts": [
   "It shrinks the sentence into an even smaller fixed bottleneck",
   "It forces a 1-to-1 literal word translation preserving source order",
   "It computes dynamic alignment weights over all encoder states at each decoding step, bypassing the bottleneck and handling reordering cleanly",
   "It runs backpropagation without gradient normalization"
  ],
  "a": 2,
  "wrong": [
   "بالعكس تماماً ده بيلغي الـ bottleneck!",
   "الـ Soft alignment بيسمح بعكس الترتيب بين العربي والإنجليزي.",
   "",
   "Attention ليها علاقة بتجميع السياق مش استبدال التطبيع."
  ]
 },
 {
  "id": "S2_C4",
  "l": 58,
  "m": 8,
  "topic": "Sheet 2 Case Study: Polysemy Handling",
  "page": 5,
  "ref": "Sheet 2 CS 1.4",
  "q": "Explain how the model could handle a word that has different meanings depending on its surrounding words.",
  "why": "الـ Bi-LSTM أو الـ Self-Attention بيبني لكل كلمة تمثيل سياقي (contextual embedding) بيدمج جيرانها اللي قبلها واللي بعدها فبيحسم معناها في الجملة.",
  "en": "Bidirectional encoding or self-attention builds contextualized embeddings conditioned on surrounding tokens to disambiguate polysemous words.",
  "opts": [
   "Bidirectional encoding (Bi-LSTM) or Self-Attention builds contextualized embeddings conditioned on surrounding tokens to disambiguate polysemy",
   "Lowercasing resolves every Arabic dialectal homonym automatically",
   "Assign uniform random noise vectors to verbs",
   "Keep static one-hot encodings unchanged across all contexts"
  ],
  "a": 0,
  "wrong": [
   "",
   "توحيد الحروف ملوش علاقة بمعاني الكلمات المتعددة.",
   "العشوائية لا تميز المعنى.",
   "One-hot لا يحمل سياق أو معنى متغير."
  ]
 },
 {
  "id": "S2_C5",
  "l": 58,
  "m": 8,
  "topic": "Sheet 2 Case Study: Self-Attention vs RNN Attention",
  "page": 5,
  "ref": "Sheet 2 CS 1.5",
  "q": "Would self-attention provide advantages over traditional recurrent attention? Discuss.",
  "why": "أيوه: توازي في التدريب، مسار مباشر O(1) بين أي كلمتين بعاد، و Multi-Head Attention يلتقط كذا علاقة؛ بس خليك ناصح: مع 15 ألف جملة بس، Transformer من الصفر ممكن يعمل Overfit فالأفضل Pretrained + Regularization.",
  "en": "Yes: parallelization, direct O(1) token paths, and multi-head subspaces; however, on only 15k pairs a pretrained Transformer or strong regularization is needed to avoid overfitting.",
  "opts": [
   "Yes: Self-Attention should always be trained unregularized from scratch on 15k pairs",
   "Self-attention prevents any parallel GPU execution during training",
   "Yes: parallel training, direct O(1) paths, and multi-head subspaces; on just 15k pairs, use a pretrained Transformer or strong regularization to prevent overfitting",
   "No: Transformers cannot capture long-range dependencies beyond 5 words"
  ],
  "a": 2,
  "wrong": [
   "من الصفر على 15 ألف زوج بس يعمل Overfitting سريع؛ Pretrained mT5/mBART أفضل.",
   "ميزة Transformer الرئيسية هي التوازي أثناء التدريب!",
   "",
   "العكس: Self-Attention بتربط أي مسافة في O(1)."
  ]
 },
 {
  "id": "S2_C6",
  "l": 85,
  "m": 7,
  "topic": "Sheet 2 Case Study: Low-Resource Challenges & Fixes",
  "page": 5,
  "ref": "Sheet 2 CS 1.6",
  "q": "Identify two challenges caused by the limited training dataset (15,000 pairs) and suggest possible solutions.",
  "why": "(1) Overfitting وضعف التعميم → الحل: Transfer Learning (موديل متعدد اللغات متدرّب مسبقاً) + Data Augmentation/Back-translation + Dropout. (2) ارتفاع الـ OOV / <UNK> في العامية → الحل: Subword BPE و Pretrained Embeddings.",
  "en": "1) Overfitting/poor generalization (fix: transfer learning, back-translation, dropout); 2) High OOV/<UNK> rate in dialects (fix: BPE subwords and pretrained embeddings).",
  "opts": [
   "Zero vanishing gradients (fix: remove LSTM gates)",
   "Too many vocabulary words (fix: drop BPE); zero GPU errors (fix: double batch)",
   "1) Overfitting on 15k pairs (fix: transfer learning / back-translation / dropout); 2) High dialectal OOV rate (fix: BPE subwords)",
   "1) Insufficient test length (fix: train on test set); 2) Duplicate targets"
  ],
  "a": 2,
  "wrong": [
   "التحدي الحقيقي مع 15k زوج عامية هو OOV و Overfitting.",
   "حذف BPE بيزود OOV جداً.",
   "",
   "التدريب على الاختبار تسريب محظور!"
  ]
 },
 {
  "id": "S2_C7",
  "l": 73,
  "m": 9,
  "topic": "Sheet 2 Case Study: Evaluation Beyond Exact-Match",
  "page": 5,
  "ref": "Sheet 2 CS 1.7",
  "q": "How would you evaluate the translation system beyond simply checking whether the generated sentence matches the reference sentence exactly?",
  "why": "الـ Exact-match ظالم لأن الترجمة ليها كذا صياغة صح! نقيس بـ BLEU (تطابق n-grams مع عقوبة القِصر)، مقاييس دلالية زي BERTScore أو chrF، وتقييم بشري (Fluency & Adequacy).",
  "en": "Exact match is too strict; use BLEU, chrF, semantic embedding metrics (BERTScore), and human evaluation for fluency and adequacy.",
  "opts": [
   "Strict exact whole-sentence match percentage only",
   "Use training cross-entropy loss on single reference exclusively",
   "Exact match is too narrow; combine BLEU / chrF / BERTScore with human evaluation for fluency and adequacy",
   "Evaluate solely on character counts ignoring semantic meaning"
  ],
  "a": 2,
  "wrong": [
   "Exact-match بتعتبر ترجمة سليمة بصياغة تانية غلط!",
   "خسارة التدريب مبتقيسش التعميم وجودة الترجمة على التست.",
   "",
   "طول الحروف مبيقيسش المعنى والسيولة."
  ]
 },
 {
  "id": "S3_1",
  "l": 58,
  "m": 8,
  "topic": "Why Divide by sqrt(dk)",
  "page": 1,
  "ref": "Sheet 3 Q1 · Sec 8 v1 S9",
  "q": "Why does scaled dot-product attention divide the scores by √dk?",
  "opts": [
   "Large dot products would push the softmax into saturated regions with tiny gradients",
   "To make Q and K the same shape",
   "To produce probabilities without needing softmax",
   "To reduce the sequence length"
  ],
  "a": 0,
  "why": "عشان لما dₖ يكبر، تباين الضرب القياسي بيزيد (= dₖ) والأرقام الكبيرة بتزق Softmax للتشبع فالمشتقات تموت! القسمة على √dₖ بترجع التباين لـ 1.",
  "wrong": [
   "",
   "Q و K أصلًا نفس عدد الأعمدة dₖ عشان يتضربوا.",
   "لسه بنطبق Softmax بعدها.",
   "طول الجملة مبيتغيرش."
  ]
 },
 {
  "id": "S3_2",
  "l": 59,
  "m": 8,
  "topic": "Purpose of Multi-Head Attention",
  "page": 1,
  "ref": "Sheet 3 Q2 · Sec 8 v1 S15,39",
  "q": "What is the purpose of multi-head attention?",
  "opts": [
   "To repeat the same computation for safety",
   "Different heads can focus on different kinds of relationships in different subspaces",
   "To increase the maximum sequence length",
   "To replace the feed-forward layer"
  ],
  "a": 1,
  "why": "كل رأس انتباه بتتعلم تركز على نوع علاقة مختلفة في subspace مستقل (واحد للمعنى، واحد للأرقام، واحد للنحو)!",
  "wrong": [
   "مش تكرار أعمى؛ كل رأس ليه أوزان مختلفة.",
   "",
   "حد الطول ملوش دعوة بعدد الرؤوس.",
   "الـ FFN لسه موجود وبيعمل اللاخطية."
  ]
 },
 {
  "id": "S3_3",
  "l": 60,
  "m": 8,
  "topic": "Causal Mask in Decoder",
  "page": 1,
  "ref": "Sheet 3 Q3 · Sec 8 v2 S40",
  "q": "Why is a causal (look-ahead) mask used in the Transformer decoder?",
  "opts": [
   "To remove rare words from the vocabulary",
   "To make the encoder run faster",
   "To let the decoder see the whole target sentence",
   "To stop a position from attending to future tokens during training"
  ],
  "a": 3,
  "why": "الماسك السببي بيحط −∞ فوق القطر الرئيسي عشان يمنع كل موضع من الغش والنظر للكلمات المستقبلية أثناء التدريب بالتوازي!",
  "wrong": [
   "مبيمسحش كلمات من القاموس.",
   "الـ Encoder مفيهوش causal mask.",
   "العكس، بيمنعه يشوف المستقبل!",
   ""
  ]
 },
 {
  "id": "S3_4",
  "l": 58,
  "m": 8,
  "topic": "Self-Attention O(n²) Complexity",
  "page": 1,
  "ref": "Sheet 3 Q4 · Sec 8 v2 S5",
  "q": "Compared with an RNN, how does the cost of self-attention grow with sequence length n?",
  "opts": [
   "Logarithmically in n",
   "It does not depend on n at all",
   "Quadratically, O(n²), because every token attends to every other token",
   "Linearly, exactly like an RNN"
  ],
  "a": 2,
  "why": "عشان كل كلمة من الـ n بتتقارن بكل كلمة من الـ n في مصفوفة QKᵀ (حجمها n×n)، فالتكلفة تربيعية O(n²)!",
  "wrong": [
   "مش لوغاريتمي.",
   "بيعتمد بشدة على n².",
   "",
   "الـ RNN هو اللي خطي O(n) في الزمن."
  ]
 },
 {
  "id": "S3_5",
  "l": 45,
  "m": 6,
  "topic": "LSTM Parameter Count",
  "page": 1,
  "ref": "Sheet 3 Q5 · Sec 6 S6–12",
  "q": "An LSTM layer has input size 10 and hidden size 20. Counting one bias vector per gate/candidate block, how many trainable parameters does it have?",
  "opts": [
   "1,860",
   "2,480",
   "2,400",
   "620"
  ],
  "a": 1,
  "why": "احسب لبلوك واحد: الأوزان = h×(h+d) = 20×(20+10) = 600 + bias (20) = 620. الـ LSTM فيها 4 بلوكات (f, i, C̃, o): 4 × 620 = 2,480 بارامتر!",
  "wrong": [
   "ده 3 بلوكات مش 4!",
   "",
   "نسيت الـ biases (4×20=80)!",
   "ده عدد بارامترات Vanilla RNN بس (بلوك واحد)."
  ]
 },
 {
  "id": "S3_6",
  "l": 40,
  "m": 6,
  "topic": "Vanilla RNN vs LSTM Params",
  "page": 1,
  "ref": "Sheet 3 Q6 · Sec 5 S26 · Sec 6 S14",
  "q": "A vanilla RNN has the same sizes (input 10, hidden 20, one bias vector). How many parameters does it have, and how does the LSTM above compare?",
  "opts": [
   "620; the LSTM is 4× larger",
   "620; the LSTM is 3× larger",
   "600; the LSTM is 4× larger",
   "2,480; the LSTM is 4× larger"
  ],
  "a": 0,
  "why": "الـ Vanilla RNN بلوك واحد: 20×20 + 20×10 + 20 = 620 بارامتر. مقارنة بـ LSTM (2,480) ← الـ LSTM أكبر بـ 4 أضعاف (4×)!",
  "wrong": [
   "",
   "4 بلوكات مش 3.",
   "نسيت الـ bias (20).",
   "2,480 ده الـ LSTM نفسه."
  ]
 },
 {
  "id": "S3_7",
  "l": 42,
  "m": 6,
  "topic": "Vanishing Gradient 0.5^20",
  "page": 1,
  "ref": "Sheet 3 Q7 · Sec 6 S13",
  "q": "In a simple RNN, the gradient is multiplied by roughly 0.5 at every time step while flowing backward. About how large is the gradient contribution from a token 20 steps back?",
  "opts": [
   "≈ 1 × 10−1",
   "≈ 9.5 × 10−7",
   "≈ 0.025",
   "≈ 1 × 10−10"
  ],
  "a": 1,
  "why": "اضرب 0.5 في نفسها 20 مرة: (0.5)²⁰ = 1 / 1,048,576 ≈ 9.5 × 10⁻⁷ (تقريباً واحد على مليون — زي مثال Section 6 Slide 13 بالظبط!).",
  "wrong": [
   "كبير جداً على 20 خطوة.",
   "",
   "20×0.5؟ لأ، ده ضرب أسي مش جمع!",
   "صغير بزيادة (ده قريب من 0.5^33)."
  ]
 },
 {
  "id": "S3_8",
  "l": 58,
  "m": 8,
  "topic": "Softmax on [2, 1, 0]",
  "page": 2,
  "ref": "Sheet 3 Q8 · Sec 8 v2 S12",
  "q": "The (already scaled) attention scores of one query over three keys are [2, 1, 0]. What are the attention weights after softmax (rounded)?",
  "opts": [
   "[0.67, 0.24, 0.09]",
   "[0.50, 0.33, 0.17]",
   "[0.67, 0.33, 0.00]",
   "[0.33, 0.33, 0.33]"
  ],
  "a": 0,
  "why": "e² ≈ 7.389, e¹ ≈ 2.718, e⁰ = 1 -> المجموع = 11.107. اقسم: [7.389/11.107, 2.718/11.107, 1/11.107] = [0.67, 0.24, 0.09]!",
  "wrong": [
   "",
   "ده لو قسمت [3, 2, 1] من غير exp!",
   "e⁰ = 1 مش صفر!",
   "مش متساويين."
  ]
 },
 {
  "id": "S3_9",
  "l": 58,
  "m": 8,
  "topic": "Scaling Trap 24 / sqrt(64)",
  "page": 2,
  "ref": "Sheet 3 Q9 · Sec 8 v1 S8",
  "q": "With dk = 64, a raw dot product q·k equals 24. What value is passed to the softmax in scaled dot-product attention?",
  "opts": [
   "24",
   "0.375",
   "3",
   "1.5"
  ],
  "a": 2,
  "why": "اقسم على √dₖ مش dₖ! √64 = 8، إذن 24 ÷ 8 = 3!",
  "wrong": [
   "نسيت تقسم أصلاً.",
   "مصيدة القسمة على dₖ (24÷64=0.375) بدل الجذر!",
   "",
   "قسمت غلط على 16."
  ]
 },
 {
  "id": "S3_10",
  "l": 58,
  "m": 8,
  "topic": "Attention Matrix Shapes (n=6, d=64)",
  "page": 2,
  "ref": "Sheet 3 Q10 · Sec 8 v2 S5–6",
  "q": "A sentence has n = 6 tokens and dk = dv = 64. What are the shapes of the attention-weight matrix softmax(QKT/√dk) and of the attention output?",
  "opts": [
   "6 × 64 and 6 × 6",
   "6 × 6 and 6 × 64",
   "64 × 64 and 6 × 64",
   "6 × 6 and 6 × 6"
  ],
  "a": 1,
  "why": "Q(6×64) × Kᵀ(64×6) = مصفوفة أوزان (6 × 6). بعدين نضربها في V(6×64) = المخرج أبعاده (6 × 64)!",
  "wrong": [
   "عكست الترتيب!",
   "",
   "QKᵀ أبعاده n×n (6×6) مش 64×64.",
   "ناتج الضرب في V عرضه dᵥ=64 مش 6."
  ]
 },
 {
  "id": "S3_11",
  "l": 58,
  "m": 8,
  "topic": "Attention Matrix Scaling 512->1024",
  "page": 2,
  "ref": "Sheet 3 Q11 · Sec 8 v2 S5",
  "q": "The input grows from 512 tokens to 1,024 tokens. By what factor does the number of entries in one attention score matrix increase?",
  "opts": [
   "2×",
   "8×",
   "It stays the same",
   "4×"
  ],
  "a": 3,
  "why": "الطول اتضاعف مرتين (2n)، والمصفوفة حجمها n²: إذن (2n)² / n² = 4×!",
  "wrong": [
   "مصيدة: التكلفة تربيعية مش خطية 2×!",
   "تكعيب غلط.",
   "بيتغير طبعًا.",
   ""
  ]
 },
 {
  "id": "S3_12",
  "l": 60,
  "m": 8,
  "topic": "Decoder Training Parallel vs Inference Sequential",
  "page": 2,
  "ref": "Sheet 3 Q12 · Sec 8 v2 S18,43–47",
  "q": "Why can a Transformer decoder be trained in parallel over all positions, but must generate text one token at a time at inference?",
  "opts": [
   "Training uses GPUs while inference uses CPUs only",
   "Inference needs a larger vocabulary than training",
   "In training the true target tokens are known (teacher forcing) and the mask hides the future; at inference each token depends on the ones already generated",
   "The decoder has no attention at inference time"
  ],
  "a": 2,
  "why": "في التدريب الجملة الصح كلها معانا فنقدر نحطها كلها مرة واحدة (Time Step=1) والماسك يمنع الغش؛ أما وقت التوليد (Inference) لازم نستنى كل كلمة تتولد عشان ندخلها للخطوة الجاية!",
  "wrong": [
   "الاتنين بيشتغلوا على GPU عادي.",
   "القاموس ثابت.",
   "",
   "الانتباه شغال في الاتنين."
  ]
 },
 {
  "id": "S3_13",
  "l": 61,
  "m": 8,
  "topic": "Cross-Attention Q, K, V",
  "page": 2,
  "ref": "Sheet 3 Q13 · Sec 8 v2 S41,55",
  "q": "Which statement about cross-attention in a Transformer decoder is correct?",
  "opts": [
   "Queries, keys and values all come from the decoder’s previous output",
   "Queries come from the encoder, keys and values from the decoder",
   "It is the same as masked self-attention",
   "Queries come from the decoder, while keys and values come from the encoder output"
  ],
  "a": 3,
  "why": "في الـ Cross-Attention: الـ Decoder بيسأل (Queries من الـ Decoder)، والـ Encoder بيجاوب (Keys & Values من آخر بلوك في الـ Encoder)!",
  "wrong": [
   "ده وصف Decoder Self-Attention مش Cross-Attention.",
   "عكستهم!",
   "دي الطبقة الفرعية التانية مش الأولى.",
   ""
  ]
 },
 {
  "id": "S3_14",
  "l": 42,
  "m": 6,
  "topic": "Case 1: Long Reviews Accuracy Drop",
  "page": 3,
  "ref": "Sheet 3 Q14 · Sec 5 S18–21",
  "context": "Case Study 1: A telecom company in Alexandria wants to classify customer reviews (average length 120 tokens) as positive or negative. A student trains a single-layer vanilla RNN. Accuracy is 88% on short reviews (<20 tokens) but 61% on reviews over 100 tokens. Many long reviews start with a complaint and end with a verdict.",
  "q": "What is the most likely reason for the drop in accuracy on long reviews?",
  "opts": [
   "The softmax output layer cannot handle more than 20 tokens",
   "Long reviews contain too many unique words for any embedding",
   "Vanishing gradients make it hard for the RNN to carry information across many time steps",
   "RNNs can only be trained on sentences shorter than 20 tokens"
  ],
  "a": 2,
  "why": "الـ Vanilla RNN بيعاني من تلاشي التدرّجات (Vanishing gradients) فبينسى البداية لما المراجعة تعدي 100 كلمة!",
  "wrong": [
   "الـ Softmax بيستقبل متجه نهائي ثابت الطول.",
   "الـ Embeddings بتتعامل مع أي عدد كلمات.",
   "",
   "مفيش حد طول 20 كلمة في الـ RNN."
  ]
 },
 {
  "id": "S3_15",
  "l": 47,
  "m": 6,
  "topic": "Case 1: Best Minimal Fix (Bi-LSTM)",
  "page": 3,
  "ref": "Sheet 3 Q15 · Sec 6 S13–16",
  "context": "Case Study 1: The whole review is available at prediction time.",
  "q": "Which minimal change is most likely to improve performance, given that the whole review is available at prediction time?",
  "opts": [
   "Replace the RNN with a Bidirectional LSTM",
   "Truncate every review to its first 5 tokens",
   "Reduce the hidden size to 2 units",
   "Remove the embedding layer"
  ],
  "a": 0,
  "why": "الـ LSTM بيعالج التلاشي بذاكرة الخلية، وبما إن المراجعة كاملة موجودة وقت التوقع، فالـ Bi-LSTM يقدر يقرأها من البداية ومن النهاية (حيث الحكم الأخير) فيلقط الاتنين!",
  "wrong": [
   "",
   "القص لأول 5 كلمات هيمسح الحكم النهائي!",
   "حجم 2 هيضيّع المعلومات.",
   "حذف الـ embeddings بيبوظ التمثيل."
  ]
 },
 {
  "id": "S3_16",
  "l": 44,
  "m": 6,
  "topic": "Case 1: Loss Becomes NaN",
  "page": 3,
  "ref": "Sheet 3 Q16 · Sec 5 S19,22",
  "context": "Case Study 1: After switching to the Bi-LSTM and raising the learning rate, the loss suddenly becomes NaN in epoch 3.",
  "q": "What is the most probable cause and fix?",
  "opts": [
   "Vanishing gradients; add more time steps",
   "Exploding gradients; apply gradient clipping and/or lower the learning rate",
   "Too little data; delete half of the validation set",
   "The forget gate is too small; set it to exactly 0"
  ],
  "a": 1,
  "why": "ظهور NaN فجأة مع رفع الـ Learning rate علامة مؤكدة على Exploding gradients! العلاج: طبّق Gradient clipping وقلل الـ Learning rate.",
  "wrong": [
   "التلاشي بيخلي التدرّج صفر ومش بيعمل NaN.",
   "",
   "مسح validation set بيبوظ التقييم مش بيحل NaN.",
   "تصفير forget gate بيمسح الذاكرة كلها."
  ]
 },
 {
  "id": "S3_17",
  "l": 52,
  "m": 7,
  "topic": "Case 2: MT Collapse >40 Words",
  "page": 3,
  "ref": "Sheet 3 Q17 · Sec 7 S11,13",
  "context": "Case Study 2: A seq2seq model with a 1-layer LSTM encoder and LSTM decoder is trained for English→Arabic translation. BLEU collapses for sentences of 40 words or more.",
  "q": "What is the main cause of the collapse on long sentences before attention was added?",
  "opts": [
   "The encoder must squeeze the entire source sentence into a single fixed-size vector",
   "The decoder uses too many output words",
   "The LSTM has no hidden state",
   "Long sentences make the softmax non-negative"
  ],
  "a": 0,
  "why": "ده تعريف عنق الزجاجة (Bottleneck): عصر 40 كلمة جوه متجه واحد بحجم ثابت بيضيع التفاصيل!",
  "wrong": [
   "",
   "الـ Decoder بيولّد عادي.",
   "الـ LSTM عنده hidden state و cell state.",
   "Softmax دايمًا غير سالب لأي طول."
  ]
 },
 {
  "id": "S3_18",
  "l": 56,
  "m": 7,
  "topic": "Case 2: Context Vector 0.5(2)+0.3(4)+0.2(10)",
  "page": 3,
  "ref": "Sheet 3 Q18 · Sec 7 S14",
  "q": "At one decoding step, the encoder states (reduced to single numbers for simplicity) are h = [2, 4, 10] and the attention weights are [0.5, 0.3, 0.2]. What is the context vector value?",
  "opts": [
   "5.33",
   "10",
   "4.2",
   "3.0"
  ],
  "a": 2,
  "why": "c = (0.5×2) + (0.3×4) + (0.2×10) = 1.0 + 1.2 + 2.0 = 4.2!",
  "wrong": [
   "5.33 ده المتوسط العادي (2+4+10)/3 من غير أوزان الانتباه!",
   "ده أكبر حالة بس.",
   "",
   "حساب غلط."
  ]
 },
 {
  "id": "S3_19",
  "l": 55,
  "m": 7,
  "topic": "Case 2: Attention Heatmap Alignment",
  "page": 3,
  "ref": "Sheet 3 Q19 · Sec 7 S15",
  "q": "In the attention heat-map, the row for the Arabic word meaning “book” is brightest under the English word “book”. What does this show?",
  "opts": [
   "The model memorised the training set",
   "The word “book” has the largest embedding norm",
   "The model has learned a soft alignment between the target word and the relevant source word",
   "The encoder ignored all other words"
  ],
  "a": 2,
  "why": "سطوع الخانة عند كلمة المصدر المقابلة بيثبت إن الـ Attention اتعلمت محاذاة ناعمة (soft alignment) تلقائيًا من الداتا!",
  "wrong": [
   "ده تعلم محاذاة مفيدة مش حفظ أعمى.",
   "ملوش دعوة بطول المتجه.",
   "",
   "باقي الكلمات واخدة أوزان صغيرة بس موجودة."
  ]
 },
 {
  "id": "S3_P1",
  "l": 53,
  "m": 7,
  "topic": "Sheet 3 Prob 1: Raw Attention Scores eᵢ",
  "page": 4,
  "ref": "Sheet 3 Prob 1.1",
  "context": "Problem 1: Q = [1, 2], K₁ = [1, 0], K₂ = [0, 1], K₃ = [1, 1], V₁ = [2, 0], V₂ = [0, 2], V₃ = [1, 1].",
  "q": "1. Calculate the attention score eᵢ for each key.",
  "why": "e₁ = 1(1)+2(0) = 1؛  e₂ = 1(0)+2(1) = 2؛  e₃ = 1(1)+2(1) = 3. إذن e = [1, 2, 3].",
  "en": "e₁ = 1, e₂ = 2, e₃ = 3",
  "opts": [
   "e = [2, 1, 3]",
   "e = [3, 2, 1]",
   "e = [0, 1, 2]",
   "e = [1, 2, 3]"
  ],
  "a": 3,
  "wrong": [
   "e1=1(1)+2(0)=1 و e2=1(0)+2(1)=2.",
   "الموضع التالت (1,1) هو اللي ضربه = 3.",
   "حساب خاطئ.",
   ""
  ]
 },
 {
  "id": "S3_P2",
  "l": 55,
  "m": 7,
  "topic": "Sheet 3 Prob 1: Softmax Weights",
  "page": 4,
  "ref": "Sheet 3 Prob 1.2",
  "context": "Continuing Problem 1: e = [1, 2, 3].",
  "q": "2. Apply Softmax to obtain the attention weights.",
  "why": "e¹ ≈ 2.7183, e² ≈ 7.3891, e³ ≈ 20.0855. المجموع Z = 30.1929. الأوزان: α₁ = 0.0900, α₂ = 0.2447, α₃ = 0.6652.",
  "en": "α = [0.0900, 0.2447, 0.6652]",
  "opts": [
   "[0.0900, 0.2447, 0.6652]",
   "[0.1000, 0.3000, 0.6000]",
   "[0.3333, 0.3333, 0.3333]",
   "[0.6652, 0.2447, 0.0900]"
  ],
  "a": 0,
  "wrong": [
   "",
   "لازم تاخد e^1, e^2, e^3 مش نسب خام.",
   "الدرجات مش متساوية ([1,2,3]).",
   "الأوزان متقلوبة! أكبر درجة (3) في الآخر."
  ]
 },
 {
  "id": "S3_P3",
  "l": 56,
  "m": 7,
  "topic": "Sheet 3 Prob 1: Context Vector",
  "page": 4,
  "ref": "Sheet 3 Prob 1.3",
  "context": "Continuing Problem 1: α ≈ [0.0900, 0.2447, 0.6652], V₁=[2,0], V₂=[0,2], V₃=[1,1].",
  "q": "3. Calculate the final context vector.",
  "why": "c = 0.09003[2,0] + 0.24473[0,2] + 0.66524[1,1] = [0.1801+0.6652, 0.4895+0.6652] = [0.8453, 1.1547].",
  "en": "c = [0.8453, 1.1547]",
  "opts": [
   "[0.6652, 0.6652]",
   "[1.1547, 0.8453]",
   "[0.8453, 1.1547]",
   "[1.0000, 1.0000]"
  ],
  "a": 2,
  "wrong": [
   "تجاهل V1 و V2.",
   "عكس الإحداثيات: V1=[2,0] ليها وزن 0.0900 (صغير) و V2=[0,2] ليها وزن 0.2447 (أكبر).",
   "",
   "مجموع الأوزان يختلف في البعدين."
  ]
 },
 {
  "id": "S3_P4",
  "l": 55,
  "m": 7,
  "topic": "Sheet 3 Prob 1: Highest Attention Position",
  "page": 4,
  "ref": "Sheet 3 Prob 1.4",
  "q": "4. Which encoder position receives the highest attention weight?",
  "why": "Position 3 (K₃ = [1,1]) أخد أعلى سكور (3) وأعلى وزن α₃ = 0.6652 (66.52%).",
  "en": "Position 3 (K₃) with weight α₃ ≈ 0.6652.",
  "opts": [
   "Position 1 (K₁)",
   "Position 2 (K₂)",
   "Position 3 (K₃ = [1, 1]) with α₃ ≈ 0.6652",
   "All positions receive identical weights"
  ],
  "a": 2,
  "wrong": [
   "وزنه 0.0900 بس.",
   "وزنه 0.2447 فقط.",
   "",
   "الموضع التالت أخد ثلثي الانتباه لوحده!"
  ]
 },
 {
  "id": "S3_P5",
  "l": 55,
  "m": 7,
  "topic": "Sheet 3 Prob 1: Meaning of Attention Weights",
  "page": 4,
  "ref": "Sheet 3 Prob 1.5",
  "q": "5. Explain what the attention weights represent in this example.",
  "why": "بتمثل توزيع احتمالي (مجموعه 1) يحدد قد إيه كل كلمة مصدر مرتبطة باستعلام الـ Decoder Q، وبالتالي نسبة مشاركة الـ Value بتاعتها في متجه السياق.",
  "en": "A probability distribution showing how relevant each encoder position is to query Q and how much its Value contributes to c.",
  "opts": [
   "A probability distribution summing to 1 quantifying how relevant each encoder position is to Q and how much its Value enters c",
   "Output vocabulary indices after Greedy decoding",
   "Recurrent gate values resetting encoder memory",
   "Fixed word frequencies independent of Q"
  ],
  "a": 0,
  "wrong": [
   "",
   "دي أوزان بين 0 و 1 على حالات المصدر مش IDs كلمات.",
   "مفيش بوابات نسيان جوه Softmax الانتباه.",
   "أوزان الانتباه ديناميكية ومعتمدة على Q في كل خطوة."
  ]
 },
 {
  "id": "S3_P6",
  "l": 58,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Q, K, V with Identity Weights",
  "page": 4,
  "ref": "Sheet 3 Prob 2.1",
  "context": "Problem 2: X = [[1, 0], [0, 1], [1, 1]], WQ = WK = WV = I, dₖ = 2.",
  "q": "1. Calculate the Query, Key, and Value matrices.",
  "why": "بما إن الضرب في مصفوفة الوحدة I يسيب المصفوفة زي ما هي: Q = K = V = X = [[1, 0], [0, 1], [1, 1]].",
  "en": "Q = K = V = [[1, 0], [0, 1], [1, 1]]",
  "opts": [
   "Q = Kᵀ = [[0,0,0],[1,1,1],[0,0,0]]",
   "V = [[2,0],[0,2],[2,2]]",
   "Q = K = V = [[1,0],[0,1],[1,1]] (unchanged since W = I)",
   "Q = [[0,1],[1,0],[1,1]], K = V = 0"
  ],
  "a": 2,
  "wrong": [
   "حساب خاطئ للضرب في I.",
   "ده مضروب في 2 مش I.",
   "",
   "الضرب في مصفوفة الوحدة I يسيب X زي ما هي!"
  ]
 },
 {
  "id": "S3_P7",
  "l": 58,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Matrix QKᵀ",
  "page": 4,
  "ref": "Sheet 3 Prob 2.2",
  "q": "2. Calculate the matrix QKᵀ.",
  "why": "QKᵀ = [[1,0,1], [0,1,1], [1,1,2]] (كل صف ناتج ضرب صف من Q في كل صفوف K).",
  "en": "QKᵀ = [[1, 0, 1], [0, 1, 1], [1, 1, 2]]",
  "opts": [
   "[[1,1,2],[0,1,1],[1,0,1]]",
   "[[1,0,0],[0,1,0],[0,0,1]]",
   "[[1,0,1],[0,1,1],[1,1,2]]",
   "[[2,1,1],[1,1,0],[1,0,1]]"
  ],
  "a": 2,
  "wrong": [
   "الصف الأول والثالث معكوسين!",
   "تجاهلت التوكن التالت [1,1].",
   "",
   "عكست ترتيب الصفوف."
  ]
 },
 {
  "id": "S3_P8",
  "l": 58,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Scaled Matrix (/√2)",
  "page": 4,
  "ref": "Sheet 3 Prob 2.3",
  "q": "3. Calculate the scaled attention score matrix (dₖ = 2).",
  "why": "اقسم كل عنصر على √2 ≈ 1.4142: [[0.7071, 0, 0.7071], [0, 0.7071, 0.7071], [0.7071, 0.7071, 1.4142]].",
  "en": "[[0.7071, 0, 0.7071], [0, 0.7071, 0.7071], [0.7071, 0.7071, 1.4142]]",
  "opts": [
   "[[0.5, 0, 0.5], [0, 0.5, 0.5], [0.5, 0.5, 1.0]]",
   "[[0.7071, 0, 0.7071], [0, 0.7071, 0.7071], [0.7071, 0.7071, 1.4142]]",
   "[[1.4142, 0, 1.4142], [0, 1.4142, 1.4142], [1.4142, 1.4142, 2.8284]]",
   "[[0.25, 0, 0.25], [0, 0.25, 0.25], [0.25, 0.25, 0.5]]"
  ],
  "a": 1,
  "wrong": [
   "ده فخ القسمة على d_k=2 بدل √2!",
   "",
   "ده ضرب في √2 بدل القسمة!",
   "ده قسمة على 4."
  ]
 },
 {
  "id": "S3_P9",
  "l": 58,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Row-Wise Softmax α",
  "page": 4,
  "ref": "Sheet 3 Prob 2.4",
  "q": "4. Apply row-wise Softmax to obtain the attention matrix α.",
  "why": "صف 1: e^0.7071 ≈ 2.0281، المجموع 5.0562 → [0.4011, 0.1978, 0.4011]. صف 2 → [0.1978, 0.4011, 0.4011]. صف 3: e^1.4142 ≈ 4.1133، المجموع 8.1695 → [0.2483, 0.2483, 0.5035].",
  "en": "α = [[0.4011, 0.1978, 0.4011], [0.1978, 0.4011, 0.4011], [0.2483, 0.2483, 0.5035]]",
  "opts": [
   "[[0.4011, 0.1978, 0.4011], [0.1978, 0.4011, 0.4011], [0.2483, 0.2483, 0.5035]]",
   "[[0.2483, 0.2483, 0.5035], [0.4011, 0.1978, 0.4011], [0.1978, 0.4011, 0.4011]]",
   "[[0.5, 0.0, 0.5], [0.0, 0.5, 0.5], [0.25, 0.25, 0.5]]",
   "[[0.333,0.333,0.333],[0.333,0.333,0.333],[0.333,0.333,0.333]]"
  ],
  "a": 0,
  "wrong": [
   "",
   "الصفات مقلوبة الترتيب.",
   "Softmax مبيطلعش أصفار للدرجة 0 لأن e^0 = 1!",
   "الدرجات مش متساوية."
  ]
 },
 {
  "id": "S3_P10",
  "l": 58,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Final Output Z = αV",
  "page": 4,
  "ref": "Sheet 3 Prob 2.5",
  "q": "5. Calculate the final output matrix Z = αV.",
  "why": "اضرب α في V=[[1,0],[0,1],[1,1]]: صف 1 = [0.8022, 0.5989]؛ صف 2 = [0.5989, 0.8022]؛ صف 3 = [0.7517, 0.7517].",
  "en": "Z = [[0.8022, 0.5989], [0.5989, 0.8022], [0.7517, 0.7517]]",
  "opts": [
   "[[0.4011, 0.1978], [0.1978, 0.4011], [0.2483, 0.5035]]",
   "[[1, 0], [0, 1], [1, 1]]",
   "[[0.5989, 0.8022], [0.8022, 0.5989], [0.7517, 0.7517]]",
   "[[0.8022, 0.5989], [0.5989, 0.8022], [0.7517, 0.7517]]"
  ],
  "a": 3,
  "wrong": [
   "ده جزء من أوزان α مش ضرب αV.",
   "ده X الأصلي من غير أي انتباه.",
   "عكست العمودين في الصف 1 و 2!",
   ""
  ]
 },
 {
  "id": "S3_P11",
  "l": 58,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Why Divide by √dₖ",
  "page": 4,
  "ref": "Sheet 3 Prob 2.6",
  "q": "6. Explain why the attention scores are divided by √dk.",
  "why": "لما dₖ يكبر، التباين بيزيد ويزق Softmax لمنطقة التشبّع فالتدرجات تصبح شبه صفر؛ القسمة على √dₖ ترجع التباين لـ 1 وتحافظ على تدرجات صحية.",
  "en": "Prevents large dot-product variance from saturating softmax into vanishing-gradient regions.",
  "opts": [
   "To replace causal masking inside BERT encoders",
   "To force attention weights strictly above 1.0",
   "To prevent variance d_k from pushing dot products into Softmax saturation (vanishing gradients) by restoring variance back to 1",
   "To double GPU sequential step count"
  ],
  "a": 2,
  "wrong": [
   "التحجيم غير الماسك.",
   "أوزان Softmax لازم تفضل بين 0 و 1.",
   "",
   "التقسيم عملية حسابية لحظية ملهاش علاقة بالتوازي."
  ]
 },
 {
  "id": "S3_P12",
  "l": 61,
  "m": 8,
  "topic": "Sheet 3 Prob 2: Self vs Cross Attention Sources",
  "page": 4,
  "ref": "Sheet 3 Prob 2.7",
  "q": "7. What is the difference between self-attention and encoder-decoder attention in terms of their Query, Key, and Value sources?",
  "why": "في Self-Attention: Q, K, V التلاتة من نفس التسلسل (يا كلهم من الـ Encoder يا من الـ Decoder). في Cross-Attention: Q من الـ Decoder، و K و V من مخرجات الـ Encoder!",
  "en": "Self-attention derives Q, K, V from the same sequence; cross-attention takes Q from the decoder and K, V from the encoder.",
  "opts": [
   "Cross-attention takes Q, K, V all from the decoder",
   "Self-attention derives Q, K, V from the same sequence; Cross-attention takes Q from decoder states and K, V from encoder outputs",
   "Self-attention never uses Value vectors",
   "Cross-attention uses Keys from the decoder and Queries from the encoder"
  ],
  "a": 1,
  "wrong": [
   "لا، Cross-attention بيربط المترجم بالمدخل عبر K, V من الـ Encoder.",
   "",
   "الاتنين بيضربوا الأوزان في V.",
   "المصدر مقلوب: Q دايماً من الـ Decoder!"
  ]
 },
 {
  "id": "S3_C1",
  "l": 42,
  "m": 6,
  "topic": "Medical Summarization: Vanilla RNN Limit",
  "page": 4,
  "ref": "Sheet 3 CS 1.1",
  "context": "Case Study: Medical Report Summarization (long reports with early symptoms/allergies linked to later labs/diagnosis).",
  "q": "1. Why might a vanilla RNN struggle to process long medical reports?",
  "why": "تلاشي التدرج عبر عشرات/مئات الكلمات يخلي الـ RNN ينسى الأعراض أو الحساسية اللي ذُكرت في أول التقرير لما يوصل للتشخيص في الآخر (Recency Bias)، ده غير بطء التسلسل.",
  "en": "Vanishing gradients and sequential bottleneck cause vanilla RNNs to forget early symptoms/allergies in long reports.",
  "opts": [
   "Vanishing gradients and sequential processing cause vanilla RNNs to forget early allergies/symptoms by the time they reach the end of a long report",
   "RNNs ignore the final words of any sequence (future bias)",
   "RNN matrices cannot multiply more than 10 tokens",
   "Vanilla RNN runs too many parallel heads simultaneously"
  ],
  "a": 0,
  "wrong": [
   "",
   "بالعكس بيعاني من recency bias وبينسى البداية!",
   "تقدر تضرب أكتر من 10 لكن الإشارة بتتلاشى.",
   "RNN تسلسلي مش متوازي الرؤوس."
  ]
 },
 {
  "id": "S3_C2",
  "l": 45,
  "m": 6,
  "topic": "Medical Summarization: How LSTM Helps",
  "page": 4,
  "ref": "Sheet 3 CS 1.2",
  "q": "2. Would an LSTM be a better choice? Explain how its gates could help preserve important medical information.",
  "why": "أيوه أفضل: Forget gate يفتح (≈1) عشان يحتفظ بالحساسية عبر التقرير كله على الـ Cell State، و Input gate يكتب نتائج التحاليل الجديدة المهمة من غير ما يمسح اللي قبله، و Output gate يعرض اللي يهم الخطوة.",
  "en": "Yes: the cell state acts as a conveyor belt; forget gate retains allergies (f≈1), input gate writes new labs, and output gate exposes needed details.",
  "opts": [
   "Yes: because LSTMs compute Softmax attention matrices in O(1) path length",
   "No: LSTMs have 4× fewer parameters so they underfit medical data",
   "No, LSTM drops long-range paths faster than vanilla RNN",
   "Yes: LSTM cell state works as a gated conveyor belt where f≈1 preserves early allergies, i writes new labs, and o outputs relevant details"
  ],
  "a": 3,
  "wrong": [
   "LSTM لسه O(T) مسافة تسلسلية، O(1) بتاعة Self-Attention.",
   "LSTM عندها 4 أضعاف بارامترات RNN مش أقل.",
   "العكس، الـ Cell State مصمم للحفظ الطويل.",
   ""
  ]
 },
 {
  "id": "S3_C3",
  "l": 58,
  "m": 8,
  "topic": "Medical Summarization: Self-Attention Direct Links",
  "page": 4,
  "ref": "Sheet 3 CS 1.3",
  "q": "3. Explain how self-attention could identify relationships between a patient's symptoms and diagnosis, even when they are far apart.",
  "why": "الـ Self-Attention بتربط أي كلمتين بمسار مباشر طوله O(1) خطوة واحدة مهما بعدوا! فكلمة التشخيص في آخر التقرير تضرب Q في K بتاعة العرض في الأول وتجمع الـ Value بتاعه فورًا.",
  "en": "Self-attention computes direct O(1) pairwise interactions between any two tokens regardless of distance.",
  "opts": [
   "By deleting early paragraphs after token 50",
   "By compressing the whole report sequentially through a hidden vector",
   "Self-attention computes direct O(1) pairwise similarity between any symptom and diagnosis tokens regardless of distance in the report",
   "By running character n-gram lookups without context weights"
  ],
  "a": 2,
  "wrong": [
   "Self-Attention بتربط البداية بالنهاية مباشرة من غير حذف!",
   "ده وصف Seq2Seq بدون Attention.",
   "",
   "Self-Attention سياقية مش مجرد n-gram."
  ]
 },
 {
  "id": "S3_C4",
  "l": 75,
  "m": 10,
  "topic": "Medical Summarization: Choosing Architecture",
  "page": 4,
  "ref": "Sheet 3 CS 1.4",
  "q": "4. Would you use an encoder-only, decoder-only, or encoder-decoder Transformer architecture for this task? Justify your choice.",
  "why": "الأفضل Encoder–Decoder Transformer (زي BART/T5): الـ Encoder يفهم التقرير كاملًا بسياقين (يمين وشمال) عشان يربط الأعراض بالنتائج، والـ Decoder يكتب ملخص متماسك ومختصر بالـ Cross-Attention (أو Decoder-only مع prefix طويل لو هنستخدم LLM متدرب على التلخيص).",
  "en": "Encoder–Decoder Transformer (BART/T5): bidirectional encoder understands the full medical record while the autoregressive decoder generates a concise summary via cross-attention.",
  "opts": [
   "Encoder-only classifier because we do not generate text tokens",
   "Encoder–Decoder Transformer (e.g., BART/T5): bidirectional encoder reads full medical record while autoregressive decoder generates concise summary via cross-attention",
   "Simple static BoW classifier",
   "Non-causal unmasked GPT without prefix separation"
  ],
  "a": 1,
  "wrong": [
   "التلخيص التجريدي (Abstractive) محتاج Decoder يولد جمل الملخص.",
   "",
   "BoW مبيولدش ملخص مكتوب.",
   "التوليد بيحتاج Causal attention مش unmasked."
  ]
 },
 {
  "id": "S3_C5",
  "l": 75,
  "m": 10,
  "topic": "Medical Summarization: Why Allergy Was Omitted",
  "page": 4,
  "ref": "Sheet 3 CS 1.5",
  "q": "5. Suppose the generated summary omits an important medication allergy mentioned near the beginning of the report. What architectural or attention-related factors might contribute to this problem?",
  "why": "(1) قص التقرير أو تجاوز حد الطول (زي 512 توكن)، (2) تشتت/ضعف أوزان الـ Cross-Attention على بداية التقرير من غير Coverage، (3) نسيان في الترميز أو Over-compression، (4) تركيز الموديل على الجمل الأخيرة أو صيغ عامة شائعة.",
  "en": "Input truncation/context limit, weak cross-attention to early tokens (lack of coverage), exposure bias, or over-reliance on recent/generic phrases.",
  "opts": [
   "Input truncation / context length limit, weak cross-attention to early tokens (poor coverage), or over-compression into generic/recent phrases",
   "Gradient clipping boosted attention on the first token automatically",
   "Beam search k=4 guarantees preserving every allergy unconditionally",
   "Too small embedding weights forced exact allergy recall"
  ],
  "a": 0,
  "wrong": [
   "",
   "Gradient clipping مبيوزعش انتباه.",
   "Beam search لا يمنع truncation في المدخل لو التقرير اتقص أصلاً.",
   "العكس، التقصير أو تشتت الـ Cross-Attention هو السبب."
  ]
 },
 {
  "id": "S3_C6",
  "l": 73,
  "m": 9,
  "topic": "Medical Summarization: Evaluation Metrics",
  "page": 4,
  "ref": "Sheet 3 CS 1.6",
  "q": "6. Suggest two evaluation metrics or evaluation strategies suitable for this system. Explain their importance.",
  "why": "(1) ROUGE (ROUGE-1/2/L) أو BERTScore: يقيس تغطية المعلومات والـ Recall مع الملخص المرجعي، (2) تقييم أطباء + فحص أمان حقائق (Factuality / Faithfulness check) عشان نتأكد إن مفيش حساسية اتنست أو جرعة اتلفت لأن الغلطة الطبية خطر!",
  "en": "1) ROUGE/BERTScore to measure content overlap and semantic recall; 2) Clinical human evaluation + faithfulness/factuality auditing to catch omitted allergies or hallucinations.",
  "opts": [
   "Cross-tokenizer Perplexity comparison only",
   "Euclidean distance between character lengths",
   "Strict exact whole-summary string equality only",
   "ROUGE (ROUGE-1/2/L) or BERTScore to track content recall + clinical human/factuality evaluation to detect dropped allergies or hallucinations"
  ],
  "a": 3,
  "wrong": [
   "PPL غير قابلة للمقارنة بين تقطيعين ومبتقيسش دقة الحقائق الطبية.",
   "الطول مبيقيسش صحة الحقائق والأدوية.",
   "Exact match يظلم أي صياغة طبية صحيحة مكافئة.",
   ""
  ]
 },
 {
  "id": "RS_1",
  "l": 49,
  "m": 7,
  "topic": "Revision Sheet 1: Seq2Seq Encoder Role",
  "page": 1,
  "ref": "Rev Sheet 1 Q1",
  "q": "In a traditional Seq2Seq architecture, what is the main responsibility of the encoder?",
  "opts": [
   "Generate the output sequence directly.",
   "Convert the input sequence into hidden representations.",
   "Calculate the loss function.",
   "Predict the next input word."
  ],
  "a": 1,
  "why": "الـ Encoder دوره يقرأ جملة المصدر ويحولها لتمثيلات مخفية (hidden representations) تشيل معناها.",
  "wrong": [
   "الـ Decoder هو اللي بيولد المخرج.",
   "",
   "دالة الخسارة بتتحسب بره في التدريب.",
   "ده لغة موديل على المصدر مش دور الـ Encoder."
  ]
 },
 {
  "id": "RS_2",
  "l": 49,
  "m": 7,
  "topic": "Revision Sheet 1: Encoder-Decoder Handoff",
  "page": 1,
  "ref": "Rev Sheet 1 Q2",
  "q": "Which statement correctly describes the relationship between the encoder and decoder?",
  "opts": [
   "Both networks process the input sequence simultaneously.",
   "The decoder sends its final hidden state to the encoder.",
   "The encoder's final hidden state initializes the decoder.",
   "The encoder generates the target sequence."
  ],
  "a": 2,
  "why": "في الشكل الأساسي، آخر hidden state في الـ Encoder بيتسلم كحالة ابتدائية للـ Decoder عشان يبدأ منها.",
  "wrong": [
   "الـ Encoder بيقرأ المصدر والـ Decoder بيولد الهدف.",
   "العكس هو الصح.",
   "",
   "الـ Decoder هو اللي بيولّد الهدف."
  ]
 },
 {
  "id": "RS_3",
  "l": 49,
  "m": 7,
  "topic": "Revision Sheet 1: Different Seq2Seq Lengths",
  "page": 1,
  "ref": "Rev Sheet 1 Q3",
  "q": "A Seq2Seq model receives an input containing 8 tokens and generates an output containing 5 tokens. Which statement is correct?",
  "opts": [
   "This architecture cannot support different sequence lengths.",
   "The input and output must have identical lengths.",
   "Seq2Seq supports different input and output sequence lengths.",
   "The decoder must generate exactly 8 tokens."
  ],
  "a": 2,
  "why": "من أهم مميزات Seq2Seq إنه بيفصل طول المدخل (8) عن طول المخرج (5) لحد ظهور <EOS>!",
  "wrong": [
   "بيدعم أطوال مختلفة تمامًا.",
   "مش شرط يتطابقوا.",
   "",
   "الـ Decoder بيقف عند EOS مهما كان الطول."
  ]
 },
 {
  "id": "RS_4",
  "l": 51,
  "m": 7,
  "topic": "Revision Sheet 1: Decoder at Test Time",
  "page": 1,
  "ref": "Rev Sheet 1 Q4",
  "q": "During testing, how does the decoder generate a sequence?",
  "opts": [
   "It generates all output words simultaneously.",
   "It generates one word at a time, using its previous prediction as the next input.",
   "It sends the generated sequence back to the encoder.",
   "It generates words randomly."
  ],
  "a": 1,
  "why": "وقت الاختبار (Inference) مفيش إجابة نموذجية، فالـ Decoder بيولد كلمة بكلمة (autoregressively) ويدخّل توقعه للخطوة الجاية!",
  "wrong": [
   "ده مش في التوليد المتسلسل.",
   "",
   "مبيرجعش للـ Encoder.",
   "بيختار بناءً على الاحتمالات (Argmax/Beam)."
  ]
 },
 {
  "id": "RS_5",
  "l": 52,
  "m": 7,
  "topic": "Revision Sheet 1: Traditional Seq2Seq Limit",
  "page": 1,
  "ref": "Rev Sheet 1 Q5",
  "q": "What is the main limitation of traditional Seq2Seq without Attention?",
  "opts": [
   "It cannot use RNNs.",
   "It requires input and output sequences to have the same length.",
   "The entire input sequence information must be represented by a single final encoder hidden state.",
   "It cannot generate sentences."
  ],
  "a": 2,
  "why": "عنق الزجاجة: الجملة كلها لازم تتلخّص في حالة مخفية واحدة في نهاية الـ Encoder!",
  "wrong": [
   "هو مبني أصلاً بـ RNNs/LSTMs.",
   "بيدعم أطوال مختلفة عادي.",
   "",
   "بيولد جمل عادي بس بيضعف في الجمل الطويلة."
  ]
 },
 {
  "id": "RS_6",
  "l": 53,
  "m": 7,
  "topic": "Revision Sheet 1: Attention Score Inputs",
  "page": 2,
  "ref": "Rev Sheet 1 Q6",
  "q": "What information is used to calculate the attention score in the lecture's attention mechanism?",
  "opts": [
   "Only the first encoder hidden state.",
   "Only the input word embeddings.",
   "The current decoder hidden state and an encoder hidden state.",
   "Only the previous output word."
  ],
  "a": 2,
  "why": "درجة الانتباه بتتقاس بمقارنة حالة الـ Decoder الحالية مع كل حالة من حالات الـ Encoder!",
  "wrong": [
   "لازم كل حالات الـ Encoder.",
   "بنقارن بحالات الـ Encoder وحالة الـ Decoder.",
   "",
   "الدرجة محتاجة حالتَي الـ Decoder والـ Encoder."
  ]
 },
 {
  "id": "RS_7",
  "l": 55,
  "m": 7,
  "topic": "Revision Sheet 1: Purpose of Softmax in Attention",
  "page": 2,
  "ref": "Rev Sheet 1 Q7",
  "q": "What is the purpose of applying Softmax to the attention scores?",
  "opts": [
   "To remove negative hidden states.",
   "To convert raw scores into normalized attention weights.",
   "To calculate the decoder loss.",
   "To generate the next word directly."
  ],
  "a": 1,
  "why": "الـ Softmax بيحوّل الـ raw scores لأوزان انتباه مطبّعة موجبة ومجموعها 1.",
  "wrong": [
   "ملوش دعوة بتغيير الـ hidden states نفسها.",
   "",
   "حساب الخسارة بـ Cross-Entropy.",
   "توليد الكلمة بيحصل بعد دمج الـ Context والـ Decoder state."
  ]
 },
 {
  "id": "RS_8",
  "l": 55,
  "m": 7,
  "topic": "Revision Sheet 1: Attention Weights Sum=1",
  "page": 2,
  "ref": "Rev Sheet 1 Q8",
  "q": "Which statement about attention weights is correct?",
  "opts": [
   "They must all have the same value.",
   "They can be negative after Softmax.",
   "Their sum is equal to 1.",
   "They are independent of the decoder hidden state."
  ],
  "a": 2,
  "why": "أوزان الانتباه بعد Softmax دايمًا موجبة ومجموعها = 1!",
  "wrong": [
   "بتتغير حسب كل كلمة.",
   "Softmax بيطلع قيم ≥ 0 فقط.",
   "",
   "بتتغير عند كل خطوة للـ Decoder."
  ]
 },
 {
  "id": "RS_9",
  "l": 53,
  "m": 7,
  "topic": "Revision Sheet 1: Why Attention Improves Seq2Seq",
  "page": 2,
  "ref": "Rev Sheet 1 Q9",
  "q": "Why does Attention improve traditional Seq2Seq?",
  "opts": [
   "It removes the encoder and decoder.",
   "It allows the decoder to access all encoder hidden states at every decoding step.",
   "It eliminates the need for training.",
   "It forces the output sequence to have the same length as the input."
  ],
  "a": 1,
  "why": "بيدي الـ Decoder وصول مباشر لكل حالات الـ Encoder عند كل خطوة فبيحل عنق الزجاجة!",
  "wrong": [
   "الاتنين لسه موجودين.",
   "",
   "لسه محتاج تدريب بالـ backprop.",
   "الأطوال لسه مرنة."
  ]
 },
 {
  "id": "RS_10",
  "l": 55,
  "m": 7,
  "topic": "Revision Sheet 1: Attention Visualization (T/F)",
  "page": 2,
  "ref": "Rev Sheet 1 Q10",
  "q": "True or False: The attention mechanism allows us to visualize the contribution of each input word to each generated output word.",
  "opts": [
   "True",
   "False"
  ],
  "a": 0,
  "why": "صح (True)! نقدر نرسم Heatmap لأوزان الانتباه تبين كل كلمة مترجمة ركزت على أنهي كلمة في المصدر.",
  "wrong": [
   "",
   "الـ Heatmap مشهور جدًا في توضيح التوافق بين المصدر والهدف."
  ]
 },
 {
  "id": "RS_11",
  "l": 40,
  "m": 6,
  "topic": "Revision Sheet 1: RNN Hidden State Purpose",
  "page": 3,
  "ref": "Rev Sheet 1 Q11",
  "q": "What is the main purpose of the hidden state in an RNN?",
  "opts": [
   "To store the model's final accuracy",
   "To represent information from the current input and previous time steps",
   "To remove the previous inputs",
   "To calculate the learning rate"
  ],
  "a": 1,
  "why": "الـ Hidden state هي الذاكرة اللي بتدمج الكلمة الحالية مع ملخص الكلمات السابقة.",
  "wrong": [
   "ملهاش علاقة بالدقة.",
   "",
   "العكس بتحفظ ملخص اللي فات.",
   "الـ LR ده معامل للمحسّن."
  ]
 },
 {
  "id": "RS_12",
  "l": 40,
  "m": 6,
  "topic": "Revision Sheet 1: Processing 'learning'",
  "page": 3,
  "ref": "Rev Sheet 1 Q12",
  "q": "An RNN processes the sentence \"I love machine learning\". What happens when it processes the word \"learning\"?",
  "opts": [
   "It starts processing the sentence again.",
   "It uses only the word \"learning\".",
   "It uses the current word and the previous hidden state.",
   "It ignores all previous words."
  ],
  "a": 2,
  "why": "عند كلمة 'learning' الـ RNN بيستخدم متجه الكلمة الحالية xₜ + الحالة المخفية السابقة hₜ₋₁ اللي شايلة 'I love machine'!",
  "wrong": [
   "بيكمل لقدام.",
   "مبيتجاهلش الماضي.",
   "",
   "الماضي متخزن في hₜ₋₁."
  ]
 },
 {
  "id": "RS_13",
  "l": 40,
  "m": 6,
  "topic": "Revision Sheet 1: RNN Weight Matrix Sharing",
  "page": 3,
  "ref": "Rev Sheet 1 Q13",
  "q": "Why does an RNN use the same recurrent weight matrix at every time step?",
  "opts": [
   "To make every word have the same meaning",
   "To share parameters across the sequence",
   "To avoid using hidden states",
   "To process all words simultaneously"
  ],
  "a": 1,
  "why": "لمشاركة المعاملات (Parameter sharing) عبر الخطوات الزمنية، فالموديل يتعلم قاعدة عامة ويقبل أي طول جملة من غير ما يكبر حجمه!",
  "wrong": [
   "كل كلمة ليها embedding ومعنى سياقي مختلف.",
   "",
   "الـ hidden state أساسية.",
   "التسلسل لسه غير متوازي."
  ]
 },
 {
  "id": "RS_14",
  "l": 42,
  "m": 6,
  "topic": "Revision Sheet 1: Why RNNs Struggle Long-Term",
  "page": 3,
  "ref": "Rev Sheet 1 Q14",
  "q": "What is the main reason standard RNNs struggle with long-term dependencies?",
  "opts": [
   "They cannot process text.",
   "They use different weights for every word.",
   "They suffer from the vanishing gradient problem.",
   "They do not have an activation function."
  ],
  "a": 2,
  "why": "تلاشي التدرجات (Vanishing gradient problem) هو السبب الرئيسي لفشل الـ RNN العادي في التبعيات البعيدة.",
  "wrong": [
   "هي معمولة للنصوص أصلاً.",
   "بتستخدم نفس الأوزان مش أوزان مختلفة.",
   "",
   "عندها tanh."
  ]
 },
 {
  "id": "RS_15",
  "l": 40,
  "m": 6,
  "topic": "Revision Sheet 1: Different Matrix per Step (T/F)",
  "page": 3,
  "ref": "Rev Sheet 1 Q15",
  "q": "True or False: An RNN uses a completely different recurrent weight matrix at every time step.",
  "opts": [
   "True",
   "False"
  ],
  "a": 1,
  "why": "غلط (False)! الـ RNN بيستخدم نفس المصفوفة المشتركة (Shared weights) عند كل خطوة زمنية.",
  "wrong": [
   "لو استخدم مصفوفة لكل خطوة مش هينفع يشتغل على أطوال مختلفة ومش هيبقى RNN.",
   ""
  ]
 },
 {
  "id": "RS_16",
  "l": 45,
  "m": 6,
  "topic": "Revision Sheet 1: Forget Gate Retention (T/F)",
  "page": 3,
  "ref": "Rev Sheet 1 Q16",
  "q": "True or False: The forget gate controls how much previous cell-state information is retained.",
  "opts": [
   "True",
   "False"
  ],
  "a": 0,
  "why": "صح (True)! بوابة النسيان fₜ بتضرب في Cₜ₋₁ فتتحكم بالظبط قد إيه هيفضل في الذاكرة.",
  "wrong": [
   "",
   "دي حرفيًا وظيفة الـ Forget gate."
  ]
 },
 {
  "id": "RS_17",
  "l": 45,
  "m": 6,
  "topic": "Revision Sheet 1: Input Gate vs Candidate (T/F)",
  "page": 4,
  "ref": "Rev Sheet 1 Q17",
  "q": "True or False: The input gate and candidate memory perform exactly the same function.",
  "opts": [
   "True",
   "False"
  ],
  "a": 1,
  "why": "غلط (False)! الـ Candidate memory (C̃ₜ بـ tanh) بيقترح المعلومة الجديدة، بينما الـ Input gate (iₜ بـ sigmoid) هو القناع اللي يقرر نكتب منها قد إيه!",
  "wrong": [
   "الاتنين مكملين لبعض بس وظيفة كل واحد مختلفة.",
   ""
  ]
 },
 {
  "id": "RS_18",
  "l": 19,
  "m": 3,
  "topic": "Revision Sheet 1: IDF = log10(1000/10)",
  "page": 4,
  "ref": "Rev Sheet 1 P4 Q1",
  "q": "A corpus has N = 1,000 documents, and a term appears in 10 of them. With idf = log10(N/df), the idf of the term is:",
  "opts": [
   "1",
   "3",
   "100",
   "2"
  ],
  "a": 3,
  "why": "log₁₀(1000 / 10) = log₁₀(100) = 2!",
  "wrong": [
   "1 ده log10(10).",
   "3 ده log10(1000).",
   "100 ده قبل أخذ اللوغاريتم.",
   ""
  ]
 },
 {
  "id": "RS_19",
  "l": 7,
  "m": 2,
  "topic": "Revision Sheet 1: Deleting Punctuation 'e-mail'",
  "page": 4,
  "ref": "Rev Sheet 1 P4 Q2",
  "q": "If all punctuation characters are deleted before tokenization, \"e-mail\" becomes:",
  "opts": [
   "\"email\"",
   "\"e\" and \"mail\"",
   "\"e-mail\"",
   "an empty token"
  ],
  "a": 0,
  "why": "حذف علامة الشرطة '-' (بدون استبدالها بمسافة) هيلزق الحرفين في بعض وتبقى كلمة واحدة 'email'!",
  "wrong": [
   "",
   "ده لو بدّلنا الشرطة بمسافة مش حذفناها.",
   "الشرطة علامة ترقيم فبتتحذف.",
   "الحروف لسه موجودة."
  ]
 },
 {
  "id": "RS_20",
  "l": 26,
  "m": 4,
  "topic": "Revision Sheet 1: CBOW Input",
  "page": 4,
  "ref": "Rev Sheet 1 P4 Q3",
  "q": "In CBOW, the input used to predict the target word is:",
  "opts": [
   "the target word itself",
   "the whole document",
   "a row of the co-occurrence matrix",
   "the average of the context word vectors"
  ],
  "a": 3,
  "why": "الـ CBOW بياخد مجموع أو متوسط متجهات كلمات السياق المحيطة (average of context word vectors) عشان يتوقع كلمة المركز!",
  "wrong": [
   "توقع الجيران من المركز ده Skip-gram.",
   "بياخد نافذة صغيرة مش الوثيقة كلها.",
   "مصفوفة التشارك دي GloVe.",
   ""
  ]
 },
 {
  "id": "RS_21",
  "l": 19,
  "m": 3,
  "topic": "Revision Sheet 1: Term in Every Document IDF",
  "page": 4,
  "ref": "Rev Sheet 1 P4 Q4",
  "q": "Suppose a term appears in every document in a corpus. What happens to its IDF?",
  "opts": [
   "It becomes maximum.",
   "It becomes zero.",
   "It becomes negative.",
   "It becomes equal to its term frequency."
  ],
  "a": 1,
  "why": "لو الكلمة ظهرت في كل المستندات يبقى df = N → IDF = log₁₀(N/N) = log₁₀(1) = 0!",
  "wrong": [
   "بالعكس بيبقى أقل قيمة (صفر).",
   "",
   "لوغاريتم 1 صفر مش سالب.",
   "مبيساويش TF."
  ]
 },
 {
  "id": "RS_22",
  "l": 9,
  "m": 2,
  "topic": "Revision Sheet 1: Spam Filter '$5000' & '!!!'",
  "page": 4,
  "ref": "Rev Sheet 1 P4–5 Q1",
  "q": "A spam filter relies on cues such as \"$5000\" and \"!!!\". Which preprocessing step should NOT be applied?",
  "opts": [
   "Lowercasing",
   "Tokenization",
   "Deleting all digits and punctuation",
   "Building a vocabulary"
  ],
  "a": 2,
  "why": "لو حذفت الأرقام وعلامات الترقيم، هتمسح الدليل نفسه ($5000 و !!!) اللي فلتر الـ Spam معتمد عليه!",
  "wrong": [
   "توحيد الحروف عادي.",
   "التقطيع ضروري.",
   "",
   "القاموس ضروري."
  ]
 },
 {
  "id": "RS_23",
  "l": 19,
  "m": 3,
  "topic": "Revision Sheet 1: TF-IDF Advantage over BoW",
  "page": 5,
  "ref": "Rev Sheet 1 P5 Q2",
  "q": "The main advantage of TF-IDF over raw BoW counts is that it:",
  "opts": [
   "down-weights words common to many documents and up-weights distinctive ones",
   "captures word order",
   "captures synonyms",
   "reduces the vocabulary size"
  ],
  "a": 0,
  "why": "الـ TF-IDF بيقلل وزن الكلمات المنتشرة في كل الملفات (زي the و is) ويعلي وزن الكلمات النادرة المميزة!",
  "wrong": [
   "",
   "الـ TF-IDF لسه Bag of Words مفيهوش ترتيب.",
   "ميعرفش المرادفات (كل كلمة ليها عمود مستقل).",
   "حجم القاموس نفسه."
  ]
 },
 {
  "id": "RS_24",
  "l": 21,
  "m": 3,
  "topic": "Revision Sheet 1: Class Imbalance 90% Prior",
  "page": 5,
  "ref": "Rev Sheet 1 P5 Q3",
  "q": "A Naive Bayes classifier is trained on data that is 90% \"not spam\". It tends to:",
  "opts": [
   "predict spam more often",
   "ignore the class priors",
   "favour \"not spam\" when the word evidence is weak",
   "be completely unaffected by the imbalance"
  ],
  "a": 2,
  "why": "لما الداتا 90% 'not spam'، فالـ Class Prior P(not spam) = 0.9 ضخم جدًا قصاد 0.1! فلو أدلة الكلمات ضعيفة، بيميل دايمًا يختار 'not spam'.",
  "wrong": [
   "بيميل للأكبر ('not spam') مش spam.",
   "Naive Bayes بيضرب في الـ Prior مباشرة!",
   "",
   "الـ Prior بيتأثر جدًا بعدم التوازن."
  ]
 },
 {
  "id": "RS_25",
  "l": 30,
  "m": 4,
  "topic": "Revision Sheet 1: Word2Vec Cosine Pair",
  "page": 5,
  "ref": "Rev Sheet 1 P5 Q4",
  "q": "In Word2Vec embeddings trained on news text, which pair is most likely to have a high cosine similarity?",
  "opts": [
   "\"Monday\" and \"Tuesday\"",
   "\"Monday\" and \"banana\"",
   "\"run\" and \"galaxy\"",
   "\"the\" and \"zebra\""
  ],
  "a": 0,
  "why": "أيام الأسبوع بتيجي في نفس السياقات في الأخبار، فـ Monday و Tuesday قريبين جدًا من بعض في فضاء المتجهات!",
  "wrong": [
   "",
   "سياقاتهم بعيدة.",
   "ملهمش علاقة.",
   "ملهمش علاقة."
  ]
 },
 {
  "id": "RS_26",
  "l": 49,
  "m": 7,
  "topic": "Revision Sheet 1 Essay: Encoder vs Decoder",
  "page": 5,
  "ref": "Rev Sheet 1 Essay Q1",
  "q": "Explain the difference between an encoder and a decoder in Seq2Seq. Include the responsibility of each network.",
  "why": "الـ Encoder: بيقرأ جملة المصدر ويحولها لتمثيلات مخفية شايلة معناها. الـ Decoder: بياخد المعلومات المشفرة دي ويولّد جملة الهدف كلمة ورا التانية.",
  "en": "Encoder: reads the input sequence and produces hidden representations. Decoder: uses those encoded representations to generate the target sequence token by token.",
  "opts": [
   "Encoder handles BLEU evaluation while Decoder builds vocabulary",
   "Encoder decodes target words while Decoder initializes training batch size",
   "Encoder reads and encodes the source sequence into hidden representations; Decoder consumes encoded info to generate the target sequence step by step",
   "Both modules exclusively process unlabelled random noise"
  ],
  "a": 2,
  "wrong": [
   "BLEU و بناء القاموس خطوات منفصلة مش وظائف الشبكتين.",
   "الأدوار مقلوبة!",
   "",
   "الاتنين جزء من نموذج ترجمة Seq2Seq متعلم."
  ]
 },
 {
  "id": "RS_27",
  "l": 53,
  "m": 7,
  "topic": "Revision Sheet 1 Essay: Compare Vanilla Seq2Seq vs Attention",
  "page": 6,
  "ref": "Rev Sheet 1 Essay Q4",
  "q": "Compare traditional Seq2Seq and Seq2Seq with Attention.",
  "why": "في التقليدي: الـ Decoder بياخد آخر حالة من الـ Encoder بس (initial transfer only) فبيعمل Information Bottleneck في الجمل الطويلة. مع Attention: الـ Decoder يبص على كل حالات الـ Encoder في كل خطوة ترجمة فيدي سياق ديناميكي لكل كلمة ويتفوق في الجمل الطويلة.",
  "en": "Traditional Seq2Seq passes only the final encoder state (creating a bottleneck on long sentences); Attention lets the decoder attend to all encoder states dynamically at every step.",
  "opts": [
   "Traditional Attention forces a fixed bottleneck while Seq2Seq without attention reads every step",
   "Traditional Seq2Seq passes only a single fixed final encoder state (bottleneck); Seq2Seq + Attention dynamically attends to ALL encoder states at every decoding step",
   "Attention removes encoder hidden states completely",
   "Both architectures perform identically on 100-word paragraphs"
  ],
  "a": 1,
  "wrong": [
   "العكس تماماً!",
   "",
   "Attention محتاج كل حالات الـ Encoder ليقرأ منها!",
   "في الجمل الطويلة Attention بيتفوق بفارق ضخم عشان حل الـ Bottleneck."
  ]
 },
 {
  "id": "RS_28",
  "l": 42,
  "m": 6,
  "topic": "Revision Sheet 1 Essay: Vanishing vs Exploding Gradients",
  "page": 8,
  "ref": "Rev Sheet 1 Essay Q25",
  "q": "What is the difference between vanishing gradients and exploding gradients?",
  "why": "Vanishing: التدرجات تصغر جدًا لحد ما تقرب من الصفر فالموديل ينسى البعيد. Exploding: التدرجات تنفجر وتكبر أوي فالتحديثات تبوّظ الأوزان وتطلع NaN (ونحلها بالـ Clipping).",
  "en": "Vanishing gradients shrink toward zero (forgetting long-range dependencies); exploding gradients grow uncontrollably (causing unstable updates/NaNs, fixed with clipping).",
  "opts": [
   "Vanishing gradients shrink toward 0 (forgetting early context); exploding gradients grow uncontrollably causing NaNs/instability (fixed with norm clipping)",
   "Both vanish together when gradient clipping τ=1.0 is used",
   "Neither happens inside vanilla RNNs trained via BPTT",
   "Exploding gradients shrink to 0; vanishing gradients jump to NaN"
  ],
  "a": 0,
  "wrong": [
   "",
   "Clipping بيصلح الانفجار بس، ومالوش علاقة بالتلاشي.",
   "الاتنين من أشهر مشاكل BPTT في الـ Vanilla RNN!",
   "التعريفات مقلوبة!"
  ]
 },
 {
  "id": "RS_29",
  "l": 24,
  "m": 4,
  "topic": "Revision Sheet 1 Case: Salma Movie Recommender",
  "page": 8,
  "ref": "Rev Sheet 1 Case Salma",
  "context": "A streaming service wants to recommend movies based on plot summaries. Salma mostly watches detective thrillers (murder, investigation, suspect).",
  "q": "a) Explain how word embeddings capture relationships and how to build a movie embedding; b) How to recommend new movies to Salma?",
  "why": "(a) الفرضية التوزيعية: كلمات الجريمة بتظهر في سياقات متشابهة فمتجهاتها قريبة، حتى لو وصفين مفهومش نفس الكلمة الحرفية (homicide vs murder). بنعمل embedding للفيلم بـ: preprocessing -> lookup vectors (تجاهل OOV) -> متوسط (أو متوسط موزون بـ TF-IDF). (b) نجيب متجه بروفايل سلمى بمتوسط أفلامها، نحسب Cosine Similarity مع باقي الأفلام اللي ما شافتهاش، ونرتب ونقترح Top-K!",
  "en": "(a) Distributional hypothesis places murder/investigation/suspect close; average (or TF-IDF weight) word vectors per summary. (b) Average Salma's watched movie vectors into a profile, rank unwatched movies by cosine similarity, return top-k.",
  "opts": [
   "Use unsmoothed word counts sorted descending by Euclidean norm",
   "Train a Transformer causal decoder to emit random IMDB integers",
   "Count literal word matches only without cosine distance",
   "Average/weight word embeddings (via distributional hypothesis so \"murder\"~\"homicide\") into movie vectors, build Salma's profile from her watched movies, and rank unseen films by Cosine similarity"
  ],
  "a": 3,
  "wrong": [
   "الطول الإقليدي ينحاز للملخصات الطويلة.",
   "مفيش داعي لـ GPT هنا، المسألة توصية بالمتجهات وتشابه الزاوية!",
   "ده BoW اللي بيفشل لو مفيش نفس الكلمة الحرفية.",
   ""
  ]
 },
 {
  "id": "RS_30",
  "l": 13,
  "m": 2,
  "topic": "Revision Sheet 1 BPE Trace 1 (hello/help/helper/world)",
  "page": 9,
  "ref": "Rev Sheet 1 BPE Trace 1",
  "q": "Apply BPE for three merge iterations on: hello (8), help (4), helper (3), world (6). Ties are resolved alphabetically. Then segment hello and helper.",
  "why": "1) أكبر تكرار (h,e)=15 و (e,l)=15 -> أبجديًا نختار (e,l) → 'el'. 2) أكبر زوج (h,el)=15 → 'hel'. 3) أكبر زوج (hel,l)=8 و (l,o)=8 -> أبجديًا (hel,l) → 'hell'. التقطيع النهائي: hello = [hell, o]، helper = [hel, p, e, r].",
  "en": "Merges: (e,l)→el, (h,el)→hel, (hel,l)→hell. hello=[hell, o], helper=[hel, p, e, r].",
  "opts": [
   "hello=[hello], helper=[help, er]",
   "hello=[h, el, lo], helper=[h, el, p, e, r]",
   "hello=[hell, o], helper=[hel, p, e, r] (after merges: (e,l)->el, (h,el)->hel, (hel,l)->hell)",
   "hello=[he, ll, o], helper=[he, l, per]"
  ],
  "a": 2,
  "wrong": [
   "عندنا 3 خطوات دمج بس فمش هتوصل لكلمة helper كلها.",
   "في تعادل الجولة 1 (h,e)=15 و (e,l)=15 أبجدياً (e,l) تكسب مش (h,e)، والتعادل التالت (hel,l) يكسب (l,o).",
   "",
   "دمج (e,l) حصل أول جولة قبل (h,e)."
  ]
 },
 {
  "id": "RS_31",
  "l": 13,
  "m": 2,
  "topic": "Revision Sheet 1 BPE Trace 2 (car/cart/cars/cat)",
  "page": 10,
  "ref": "Rev Sheet 1 BPE Trace 2",
  "q": "Apply BPE for four merge iterations on: car (6), cart (4), cars (3), cat (5). Ties resolved alphabetically. Segment cars and cart.",
  "why": "1) (c,a)=18 → 'ca'. 2) (ca,r)=13 → 'car'. 3) (ca,t)=5 → 'cat'. 4) (car,t)=4 → 'cart'. التقطيع النهائي: cars = [car, s]، cart = [cart].",
  "en": "Merges: (c,a)→ca, (ca,r)→car, (ca,t)→cat, (car,t)→cart. cars=[car, s], cart=[cart].",
  "opts": [
   "cars=[c, ars], cart=[ca, rt]",
   "cars=[car, s], cart=[cart] (after merges: (c,a)->ca, (ca,r)->car, (ca,t)->cat, (car,t)->cart)",
   "cars=[ca, rs], cart=[c, art]",
   "cars=[cars], cart=[car, t]"
  ],
  "a": 1,
  "wrong": [
   "ترتيب الدمج الأعلى تكراراً طلع car أول ثم cat ثم cart.",
   "",
   "لاحظ تكرار (ca,r)=13 ثم (ca,t)=5 ثم (car,t)=4.",
   "cars مفيش دمج لـ (car,s) في أول 4 خطوات فبتقف عند [car, s]."
  ]
 },
 {
  "id": "SEC5_1",
  "l": 40,
  "m": 6,
  "topic": "Sec 5 Quiz: RNN Different Weights per Step? (T/F)",
  "page": 27,
  "ref": "Sec 5 S27–28 Q1",
  "q": "True or False: Standard RNNs use different Wₕ weight matrices at t=1 and t=2.",
  "opts": [
   "True",
   "False"
  ],
  "a": 1,
  "why": "غلط (False)! نفس المصفوفة Wₕ بتتشارك عند كل الخطوات الزمنية (Parameter Sharing).",
  "wrong": [
   "الـ RNN بتستخدم نفس Wₕ في كل الخطوات.",
   ""
  ]
 },
 {
  "id": "SEC5_2",
  "l": 44,
  "m": 6,
  "topic": "Sec 5 Quiz: Clipping Fixes Both? (T/F)",
  "page": 27,
  "ref": "Sec 5 S27–28 Q2",
  "q": "True or False: Gradient clipping solves both vanishing and exploding gradient problems.",
  "opts": [
   "True",
   "False"
  ],
  "a": 1,
  "why": "غلط (False)! الـ Gradient Clipping بيحل الـ Exploding gradients بس، ومبيحلش الـ Vanishing gradients نهائيًا!",
  "wrong": [
   "القص بيصغّر الكبير بس مش بيكبّر الصغير!",
   ""
  ]
 },
 {
  "id": "SEC5_3",
  "l": 39,
  "m": 5,
  "topic": "Sec 5 Quiz: Perplexity 15 vs 80 (T/F)",
  "page": 27,
  "ref": "Sec 5 S27–28 Q3",
  "q": "True or False: A language model with Perplexity = 15 is better than one with Perplexity = 80.",
  "opts": [
   "True",
   "False"
  ],
  "a": 0,
  "why": "صح (True)! كل ما الـ Perplexity تقل يبقى الموديل أقل حيرة وأدق في التوقع.",
  "wrong": [
   "",
   "الأقل في Perplexity هو الأحسن."
  ]
 },
 {
  "id": "SEC5_4",
  "l": 40,
  "m": 6,
  "topic": "Sec 5 Quiz: RNN Parallel GPU Computation? (T/F)",
  "page": 27,
  "ref": "Sec 5 S27–28 Q4",
  "q": "True or False: RNN computations across time steps can easily be parallelized on a GPU.",
  "opts": [
   "True",
   "False"
  ],
  "a": 1,
  "why": "غلط (False)! لأن خطوة t مستنية ناتج خطوة t−1، فالـ RNN متسلسل ومش بيتوازى عبر الزمن بسهولة.",
  "wrong": [
   "في الـ RNN فيه Sequential Bottleneck؛ التوازي ميزة الـ Transformer!",
   ""
  ]
 },
 {
  "id": "EX_1",
  "l": 56,
  "m": 7,
  "topic": "RNN Exercise: 'The brown dog ran' Scores & Weights",
  "page": 4,
  "ref": "RNN Attention Exercise S3–5",
  "context": "Input encoder states: h₁=(1,0,1) 'The', h₂=(0,1,-1) 'brown', h₃=(1,1,1) 'dog', h₄=(-1,0,1) 'ran'. Decoder state s = (1, 2, 1).",
  "q": "Calculate the raw dot-product attention scores eᵢ, Softmax weights αᵢ, context vector c, and identify the most attended word.",
  "why": "السكورات e = [2, 1, 4, 0]. المقام Z = e² + e¹ + e⁴ + e⁰ = 65.7055. الأوزان α = [0.1125, 0.0414, 0.8310, 0.0152]. الـ Context Vector c = [0.9282, 0.8723, 0.9173]. أكتر كلمة أخدت انتباه هي 'dog' بنسبة 83.10%!",
  "en": "e=(2,1,4,0), α=(0.1125, 0.0414, 0.8310, 0.0152), c=(0.9282, 0.8723, 0.9173); 'dog' gets highest attention (83.10%).",
  "opts": [
   "e=(1,2,4,0), α=(0.25,0.25,0.50,0), c=(0.5,0.5,0.5), top=\"brown\"",
   "e=(2,1,4,0), α=(0.15,0.05,0.75,0.05), c=(1.0,1.0,1.0), top=\"ran\"",
   "e=(2,1,3,0), α=(0.11,0.04,0.83,0.02), c=(0.8,0.6,0.9), top=\"The\"",
   "e=(2,1,4,0), α=(0.1125,0.0414,0.8310,0.0152), c=(0.9282,0.8723,0.9173), top=\"dog\""
  ],
  "a": 3,
  "wrong": [
   "s=(1,2,1) في h3=(1,1,1) = 4 (السكورات 2, 1, 4, 0)، والـ Z = 65.7055.",
   "الأوزان الدقيقة 0.8310 لـ \"dog\" ومجموع المقام 65.7055.",
   "h3=(1,1,1) في (1,2,1) = 4 مش 3.",
   ""
  ]
 }
];
