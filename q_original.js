window.originalBank = [
  {
    "id": "ORIG_1",
    "l": 84,
    "m": 2,
    "topic": "Neural Network Unit Computation (Sec 2)",
    "page": 4,
    "ref": "Original · Sec 2",
    "model": 1,
    "q": "In an artificial neuron with input x = 2, weight w = 0.5, bias b = −1.5, and ReLU activation a = max(0, z), what are z and the output a?",
    "opts": [
      "z = −0.5, a = 0",
      "z = 2.5, a = 2.5",
      "z = −0.5, a = −0.5",
      "z = 1.0, a = 1.0"
    ],
    "a": 0,
    "why": "صح! أول خطوة نجمع الخطي: z = wx + b = (0.5×2) + (−1.5) = 1.0 − 1.5 = −0.5. تاني خطوة الـ ReLU بتاخد max(0, −0.5) = 0 (لأنها بتصفّر أي سالب)!",
    "wrong": [
      "",
      "غلط: انت جمعت الـ bias بدل ما تطرحه (1.0 + 1.5).",
      "غلط: نسيت تطبق ReLU! الـ ReLU ما بتطلّعش أرقام سالبة أبداً.",
      "غلط: (0.5×2) − 1.5 = −0.5 مش 1.0."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_2",
    "l": 84,
    "m": 2,
    "topic": "Activation Functions Comparison (Sec 2)",
    "page": 6,
    "ref": "Original · Sec 2",
    "model": 1,
    "q": "Why does Sigmoid suffer more from vanishing gradients than ReLU in deep layers when inputs |z| are very large?",
    "opts": [
      "Sigmoid squashes any number into (0, 1), so its curve becomes nearly flat (slope ≈ 0) at both extremes",
      "Sigmoid always outputs negative values for positive inputs",
      "ReLU outputs probabilities summing to 1 while Sigmoid does not",
      "Sigmoid can only be used in Bidirectional RNNs"
    ],
    "a": 0,
    "why": "صح! دالة Sigmoid بتضغط كل الأرقام بين 0 و 1، فلما الرقم يكبر أو يصغر أوي، المنحنى بيفرد (saturation) وميله/مشتقته بتقرب من الصفر، فالتدريب يقف! أما ReLU ميلها 1 لأي رقم موجب.",
    "wrong": [
      "",
      "غلط: Sigmoid مخرجاتها دايماً موجبة بين 0 و 1.",
      "غلط: اللي بتطلّع توزيع احتمالات مجموعه 1 هي Softmax مش ReLU.",
      "غلط: ملوش دعوة، Sigmoid بتستخدم في البوابات والتصنيف الثنائي عادي."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_3",
    "l": 84,
    "m": 2,
    "topic": "Epoch vs Batch Size vs Step (Sec 2)",
    "page": 15,
    "ref": "Original · Sec 2",
    "model": 1,
    "q": "If your training dataset has 1,000 examples and you choose batch size = 100 for 3 epochs, how many total weight update steps occur?",
    "opts": [
      "30 updates (10 steps per epoch × 3 epochs)",
      "3 updates",
      "100 updates",
      "3,000 updates"
    ],
    "a": 0,
    "why": "صح! كل Epoch معناه لفة كاملة على الـ 1,000 مثال. وبما إن الـ Batch الواحدة بتاخد 100 مثال، يبقى الـ Epoch الواحد فيه 1000 / 100 = 10 خطوات تحديث (updates). في 3 epochs = 3 × 10 = 30 تحديث!",
    "wrong": [
      "",
      "غلط: ده لو كانت Batch Size = 1,000 (Full-Batch).",
      "غلط: ده حجم الـ batch الواحدة مش عدد الخطوات الكلي.",
      "غلط: ده عدد الأمثلة المضروبة في الـ epochs لو بتحدث بعد كل مثال لوحده (SGD batch=1)."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_4",
    "l": 84,
    "m": 2,
    "topic": "Softmax Big-Number Saturation (Sec 8 v2)",
    "page": 12,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "Before applying softmax, raw dot-product logits become huge: [10, 20, 30, 40]. What happens to softmax([10, 20, 30, 40])?",
    "opts": [
      "One score dominates completely (~[0, 0, 0, 0.99995]), making gradients vanish",
      "All four probabilities become approximately equal (0.25 each)",
      "The output values become negative",
      "Softmax divides linearly so scores become [0.1, 0.2, 0.3, 0.4]"
    ],
    "a": 0,
    "why": "صح! دي الملحوظة الخطيرة اللي في Section 8 v2! دالة e^x دالة أسية متوحشة: e^40 أكبر بآلاف المرات من e^30! فـ Softmax هيروح كله تقريباً لأكبر رقم ([~0, ~0, ~0, ~1]) ويخنق باقي الكلمات ويقتل الـ gradient (vanishing gradients)!",
    "wrong": [
      "",
      "غلط: التوزيع المتساوي 0.25 بيحصل لو الأرقام كلها متساوية (أو قريبة جداً من الصفر)، مش متفاوتة بفارق 10!",
      "غلط: Softmax مخرجاته دايماً موجبة ومجموعها 1.",
      "غلط: Softmax أسي (e^x)، مش قسمة خطية على المجموع (x / sum)!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_5",
    "l": 85,
    "m": 7,
    "topic": "PyTorch Seq2Seq Parameter Counts (Sec 7 Code)",
    "page": 15,
    "ref": "Original · Sec 7 Code",
    "model": 1,
    "q": "In Section 7's PyTorch notebook (vocab=100, embed=32, hidden=64), why does the Attention Seq2Seq model have ~153,798 params while the Vanilla RNN Seq2Seq has only ~60,486?",
    "opts": [
      "Because the Attention Decoder takes concatenated [embedded; context] of size (32 + 64) = 96 as RNN input, plus Attention projection matrices",
      "Because Attention runs 10 separate encoders in parallel",
      "Because Vanilla RNN doesn't have an embedding layer",
      "Because Softmax is replaced by a Transformer"
    ],
    "a": 0,
    "why": "صح! في كود Sec 7، الـ Decoder بالانتباه بيدمج الكلمة اللي عليها الدور (32) مع الـ context vector اللي جاي من الـ Encoder (64) فيدخل على RNN بحجم 96 + طبقات حساب الانتباه (Linear 128->64 + 64->1 + out 96->100)، فعدد المعاملات نط لـ 153,798! (والـ LSTM كان 222,054 عشان الـ 4 بوابات!).",
    "wrong": [
      "",
      "غلط: عندنا Encoder واحد فقط هنا.",
      "غلط: كلا الموديلين عندهم nn.Embedding.",
      "غلط: لسه مستخدمين RNN عادية مع Bahdanau-style attention."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_6",
    "l": 85,
    "m": 7,
    "topic": "PyTorch CrossEntropyLoss ignore_index=0 (Sec 7 Code)",
    "page": 10,
    "ref": "Original · Sec 7 Code",
    "model": 1,
    "q": "In Section 7's Seq2Seq training code, why do we define nn.CrossEntropyLoss(ignore_index=0)?",
    "opts": [
      "To skip <PAD> tokens (ID 0) so padding does not artificially skew loss or gradients",
      "To ignore the first word of every sentence (<SOS>)",
      "To stop training immediately when loss hits zero",
      "To drop the batch size down to zero"
    ],
    "a": 0,
    "why": "صح! الرقم 0 في القاموس محجوز دايماً للـ <PAD> (تعبئة الجمل القصيرة لنفس الطول). لو مفيش ignore_index=0 الموديل هيضيع وقته يتعلم يتوقع <PAD>!",
    "wrong": [
      "",
      "غلط: <SOS> غالباً ID 1 أو 2 ومش بيتحذف من الحساب بالـ ignore_index=0.",
      "غلط: ده ملوش علاقة بـ early stopping.",
      "غلط: مفيش حاجة اسمها تصفير الـ batch size في الخسارة."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_7",
    "l": 85,
    "m": 7,
    "topic": "Why 98 Training Pairs Got 100% Train / 0% Test (Sec 7 Code)",
    "page": 28,
    "ref": "Original · Sec 7 Code",
    "model": 1,
    "q": "In Section 7's notebook, all three Seq2Seq models reached 100% train accuracy on 98 sentence pairs but 0% accuracy on novel test pairs. Why?",
    "opts": [
      "Severe overfitting and tiny vocabulary: models memorized all 98 pairs verbatim and emitted <UNK> on unseen test words",
      "Because Adam optimizer always causes 0% test accuracy",
      "Because CrossEntropyLoss prevents generalization on GPU",
      "Because RNNs cannot translate English to French"
    ],
    "a": 0,
    "why": "صح! 98 جملة بس ده dataset صغير جداً! الموديل حفظ الـ 98 جملة صم (memorization / overfitting)، وأي كلمة جديدة في التست ما شافهاش بتبقى <UNK> ففشل يعمّم (0% test).",
    "wrong": [
      "",
      "غلط: Adam مش هو السبب؛ حجم الداتا القليل هو السبب.",
      "غلط: CrossEntropyLoss هي المعيار الرسمي للترجمة والتصنيف.",
      "غلط: الشبكات المتكررة بتترجم عادي لو اتدربت على ملايين الجمل."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_8",
    "l": 85,
    "m": 7,
    "topic": "Bidirectional Encoder Hidden Dimension Matching (Sec 7 Code)",
    "page": 20,
    "ref": "Original · Sec 7 Code",
    "model": 1,
    "q": "If the PyTorch Encoder uses bidirectional=True with hidden_dim=64, what hidden size must a unidirectional Decoder (or linear bridge) expect when receiving concatenated encoder outputs?",
    "opts": [
      "128 (because hidden_dim × 2 for forward and backward)",
      "64 (same as single direction)",
      "32 (half the hidden dimension)",
      "256 (squared)"
    ],
    "a": 0,
    "why": "صح! الاتجاهين (forward + backward) بيطلعوا 64 من اليمين للشمال و 64 من الشمال لليمين ويتلزقوا جنب بعض [f; b]، فالمجموع = 64 × 2 = 128!",
    "wrong": [
      "",
      "غلط: ده لو كان bidirectional=False.",
      "غلط: مفيش قسمة على 2 هنا، إحنا بنلزق المتجهين جنب بعض (concatenation).",
      "غلط: الضرب في 2 مش في 4."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_9",
    "l": 58,
    "m": 8,
    "topic": "Why 1/sqrt(d_k)? Statistical Variance Proof (Sec 8 v1/v2)",
    "page": 10,
    "ref": "Original · Sec 8 v1 & v2",
    "model": 1,
    "q": "Suppose entries of vectors q and k (dimension d_k) are independent with mean 0 and variance 1. What are the variance and standard deviation of their dot product q · k?",
    "opts": [
      "Variance = d_k, Standard Deviation = sqrt(d_k)",
      "Variance = 1, Standard Deviation = d_k",
      "Variance = sqrt(d_k), Standard Deviation = d_k",
      "Variance = d_k^2, Standard Deviation = d_k"
    ],
    "a": 0,
    "why": "صح! الإثبات الرياضي في Sec 8 v1: بما إن كل عنصرين ضربهم qᵢkᵢ تباينه 1، ومجموع d_k متغيرات مستقلة تباينها 1 يدّي Variance = d_k، يبقى الانحراف المعياري (الجذر) = sqrt(d_k)! وعشان نرجّع التباين لـ 1 بنقسم على sqrt(d_k)!",
    "wrong": [
      "",
      "غلط: المجموع بيجمع التباين d_k مرات، فمش بيفضل 1.",
      "غلط: عكستهم! التباين هو d_k والانحراف المعياري هو الجذر.",
      "غلط: التباين خطي مع جمع المتغيرات المستقلة = d_k، لكن لما تقسم المتغير على c التباين بيتقسم على c² عشان كده بنقسم على √d_k!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_10",
    "l": 57,
    "m": 8,
    "topic": "Projection Shapes: 'AI models learn' Worked Example (Sec 8 v2)",
    "page": 22,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "For the 3-token sentence “AI models learn” with d_model = 4 and head dimension d_k = 2, what are the shapes of input X, weight matrix W^Q, and projected matrix Q = X W^Q?",
    "opts": [
      "X is 3×4, W^Q is 4×2, and Q is 3×2",
      "X is 4×3, W^Q is 2×4, and Q is 2×3",
      "X is 3×2, W^Q is 4×4, and Q is 3×4",
      "X is 3×4, W^Q is 3×3, and Q is 3×4"
    ],
    "a": 0,
    "why": "صح! قاعدة ضرب المصفوفات الذهبية: عدد التوكنز (3) × بُعد الموديل (4) لما تضربه في W^Q (4 × 2) بيديك Q مقاسه (3 × 2) — يعني نفس الـ 3 كلمات بس مضغوطة في بُعدين لكل رأس.",
    "wrong": [
      "",
      "غلط: عكست الصفوف والأعمدة!",
      "غلط: مدخل الموديل X لازم أعمدته تكون d_model = 4 مش 2.",
      "غلط: ماينفعش تضرب (3×4) في (3×3) أصلاً رياضياً لأن الأبعاد الداخلية (4 و 3) مش متطابقة!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_11",
    "l": 86,
    "m": 8,
    "topic": "Wide vs Narrow Multi-Head Attention (Sec 8 v2)",
    "page": 35,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "How does 'Narrow Multi-Head Attention' (the standard Transformer setup) differ from 'Wide Multi-Head Attention'?",
    "opts": [
      "Narrow splits d_model across h heads (d_k = d_model / h) keeping computation nearly constant; Wide gives each head full d_model dimensions before W^O",
      "Narrow uses only 1 head while Wide uses 100 heads",
      "Narrow removes W^O completely, while Wide removes W^V",
      "Narrow is only for BERT, while Wide is only for RNNs"
    ],
    "a": 0,
    "why": "صح! في Narrow MHA (المعيار في Transformer الأصلي)، لو d_model=512 و h=8 رؤوس، كل رأس بياخد بُعد صغير d_k = 512/8 = 64 بس! فالتكلفة الحسابية زي الرأس الواحد! أما Wide فكل رأس بياخد 512 كاملة وده تقيل جداً في الحسابات ثم بيتضغط بـ W^O.",
    "wrong": [
      "",
      "غلط: الاتنين Multi-head يعني فيهم أكتر من رأس.",
      "غلط: الاتنين بيحتاجوا W^O في الآخر عشان يرجعوا الخرج لمقاس d_model.",
      "غلط: الاتنين بدائل هندسية جوه Transformer نفسه."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_12",
    "l": 86,
    "m": 8,
    "topic": "Encoder-to-Decoder Cross-Attention Wiring (Sec 8 v2)",
    "page": 45,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "In a 6-layer Encoder–Decoder Transformer, which Encoder output connects to Cross-Attention inside the Decoder layers?",
    "opts": [
      "The final (top) Encoder layer's output feeds Keys and Values into EVERY Decoder layer (Layers 1 through 6)",
      "Encoder layer i connects strictly one-to-one with Decoder layer i only",
      "Decoder layer outputs feed Keys and Values back into the Encoder",
      "Only Decoder Layer 1 receives Encoder output, while Layers 2–6 never see it"
    ],
    "a": 0,
    "why": "صح! افتكر الرسمة بتاعة Transformer الأصلي: السهم طالع من 'أعلى طبقة في الـ Encoder' ورايح يغذّي (Keys & Values) في كل طبقات الـ Decoder من أول طبقة لآخر طبقة!",
    "wrong": [
      "",
      "غلط: ما فيش توصيلة layer-to-layer 1:1؛ الـ Decoder كله بيعتمد على التمثيل النهائي الناضج من فوق الـ Encoder.",
      "غلط: الـ Encoder ملهوش دعوة بالكلمات المترجمة وقت التشفير.",
      "غلط: لو Layer 2-6 ما شافوش الـ Encoder هنرجع لمشكلة فقدان السياق المصدر!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_13",
    "l": 86,
    "m": 8,
    "topic": "Causal Mask Timing: Before vs After Softmax (Sec 8 v2)",
    "page": 48,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "In Decoder Masked Self-Attention, when is the causal mask (−∞ on future tokens) applied?",
    "opts": [
      "Before Softmax, so exp(−∞) = 0 cleanly zeroes out future token weights while allowed tokens still sum to 1",
      "After Softmax, because setting future probabilities to zero keeps the row sum below 1",
      "Instead of dividing by sqrt(d_k)",
      "Only during inference, never during training"
    ],
    "a": 0,
    "why": "صح! الماسك لازم يتحط قبل الـ Softmax بقيمة −∞ عشان e^(−∞) = 0، وساعتها Softmax تعيد توزيع الـ 100% كلها على الكلمات السابقة المسموحة بس! (وحط 0 قبل Softmax غلط فادح لأن e⁰ = 1 مش صفر!).",
    "wrong": [
      "",
      "غلط: لو عملتها بعد Softmax المجموع مش هيبقى 1 (والبيانات اتسربت خلاص لو حطيته بعدها من غير إعادة تطبيع!).",
      "غلط: القسمة على √d_k بتحصل قبل الماسك، والماسك ملوش علاقة بإلغائها.",
      "غلط: الماسك ده موجود أساساً عشان يمنع الغش أثناء التدريب المتوازي (Teacher Forcing)!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_14",
    "l": 68,
    "m": 9,
    "topic": "Statistical MT: Noisy Channel Components (Lec 8b)",
    "page": 10,
    "ref": "Original · Lec 8b",
    "model": 1,
    "q": "In Statistical Machine Translation (argmax_e P(e) · P(f | e)), what roles do P(f | e) and P(e) play?",
    "opts": [
      "P(f | e) is the Translation Model (Adequacy/Faithfulness), and P(e) is the Language Model (Fluency)",
      "P(f | e) is Fluency and P(e) is Alignment",
      "Both P(f | e) and P(e) are Softmax layers in a Transformer",
      "P(f | e) drops repeated words and P(e) computes BLEU"
    ],
    "a": 0,
    "why": "صح! افتكر القاعدة الذهبية للـ Noisy Channel في الترجمة الإحصائية:\n• P(f | e) = Translation Model (بيضمن الأمانة/Adequacy إن المعنى متطابق).\n• P(e) = Language Model (بيضمن السلاسة/Fluency إن الجملة الإنجليزية طالعة سليمة لغوياً)!",
    "wrong": [
      "",
      "غلط: عكستهم! P(e) هو نموذج اللغة للسلاسة.",
      "غلط: ده قبل الشبكات العصبية أصلاً (نظام إحصائي بمصفوفات محاذاة).",
      "غلط: BLEU مقياس تقييم مش جزء من معادلة فك التشفير."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_15",
    "l": 72,
    "m": 9,
    "topic": "Beam Search k=2 Step-by-Step Trace (Lec 8b)",
    "page": 25,
    "ref": "Original · Lec 8b",
    "model": 1,
    "q": "Beam Search (k=2) starts at Step 1 with hypotheses: 'he' (−0.5) and 'she' (−0.7). At Step 2, expansions give: 'he→is' (−0.2), 'he→was' (−0.9), 'she→is' (−0.3), 'she→did' (−0.8). Which 2 hypotheses survive Step 2?",
    "opts": [
      "'he is' (−0.7) and 'she is' (−1.0)",
      "'he is' (−0.7) and 'he was' (−1.4)",
      "'he is' (−0.2) and 'she is' (−0.3)",
      "'she did' (−1.5) and 'he was' (−1.4)"
    ],
    "a": 0,
    "why": "صح! في Beam Search بنجمع الـ log-probabilities التراكمية:\n• 'he is': −0.5 + (−0.2) = −0.7\n• 'she is': −0.7 + (−0.3) = −1.0\n• 'he was': −0.5 + (−0.9) = −1.4\n• 'she did': −0.7 + (−0.8) = −1.5\nنختار أعلى اتنين (الأقرب للصفر): 'he is' (−0.7) و 'she is' (−1.0)!",
    "wrong": [
      "",
      "غلط: Greedy كان ممكن يضيع 'she is'، لكن Beam k=2 احتفظ بـ −1.0 لأنها أعلى من −1.4.",
      "غلط: نسيت تجمع درجة الخطوة الأولى!",
      "غلط: دول أسوأ اتنين (أصغر قيمتين بالسالب)!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_16",
    "l": 73,
    "m": 9,
    "topic": "BLEU Clipped Precision & Brevity Penalty (Lec 8b)",
    "page": 30,
    "ref": "Original · Lec 8b",
    "model": 1,
    "q": "Reference (len r=5): 'the cat is on mat'. Candidate (len c=3): 'the the the'. What are the clipped unigram precision P₁ and Brevity Penalty BP?",
    "opts": [
      "P₁ = 1/3 (clipped to ref count 1), and BP = exp(1 − 5/3) ≈ 0.513",
      "P₁ = 3/3 = 1.0, and BP = 1.0",
      "P₁ = 1/5, and BP = exp(1 − 3/5) ≈ 1.49",
      "P₁ = 1/3, and BP = 1.0 because shorter candidates are always preferred"
    ],
    "a": 0,
    "why": "صح! حلتين مهمين في BLEU:\n1) Clipped precision: كلمة 'the' اتكررت 3 مرات في الترجمة، لكن في المرجع جت مرة 1 بس، يبقى نعمل clip عند 1: P₁ = 1/3!\n2) Brevity Penalty: بما إن الترجمة أقصر من المرجع (c=3 < r=5)، بتاخد عقوبة BP = e^(1 − r/c) = e^(1 − 5/3) ≈ 0.513 عشان الموديل ما يهربش بجملة كلمتين!",
    "wrong": [
      "",
      "غلط: لو ما عملتش clipping كان الموديل يغش ويكرر 'the' 10 مرات وياخد 100%!",
      "غلط: مقام الـ precision هو طول الـ Candidate (3) مش المرجع (5)، وكمان أس BP فيه (1 − r/c) بالسالب لما c<r.",
      "غلط: BP = 1 لما c >= r بس، إنما الأقصر بيتعاقب!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_17",
    "l": 76,
    "m": 10,
    "topic": "BERT MLM 15% Split Rule (Lec 8)",
    "page": 9,
    "ref": "Original · Lec 8",
    "model": 1,
    "q": "During BERT pretraining, 15% of input tokens are selected for MLM. How are those selected 15% tokens modified?",
    "opts": [
      "80% replaced with [MASK], 10% replaced with a random token, 10% kept unchanged",
      "100% replaced with [MASK]",
      "50% replaced with [MASK] and 50% deleted",
      "80% deleted, 20% turned into [CLS]"
    ],
    "a": 0,
    "why": "صح! لو استبدلنا 100% بـ [MASK] الموديل مش هيشوف كلمة [MASK] وقت الـ Fine-tuning وهيتصدم (Mismatch)! فعشان كده 80% [MASK] و 10% كلمة عشوائية و 10% تتساب زي ما هي عشان يجبر الموديل يبني تمثيل قوي لكل كلمة!",
    "wrong": [
      "",
      "غلط: 100% [MASK] بتعمل train-finetune mismatch.",
      "غلط: BERT ما بيمسحش التوكنز عشان ما يبوظش أطوال الجمل والمواضع.",
      "غلط: [CLS] في أول التسلسل بس مش مكان الكلمات."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_18",
    "l": 79,
    "m": 10,
    "topic": "BERT Fine-Tuning Output Heads (Lec 8)",
    "page": 12,
    "ref": "Original · Lec 8",
    "model": 1,
    "q": "Which BERT output token representation feeds a classification layer for (a) Sentiment Classification vs (b) Named Entity Recognition (NER)?",
    "opts": [
      "(a) [CLS] token vector; (b) every word token's final vector individually",
      "(a) every word token; (b) only [SEP] token",
      "(a) [MASK] token; (b) [CLS] token",
      "Both use only the average of attention weights"
    ],
    "a": 0,
    "why": "صح! تصنيف الجملة كلها (Sentiment / NLI) بناخد متجه التوكن اللي في الأول خالص [CLS]. إنما NER أو POS tagging بنحتاج تصنيف لكل كلمة فبناخد متجه كل توكن لوحده!",
    "wrong": [
      "",
      "غلط: العكس غلط، [SEP] فاصل جمل بس.",
      "غلط: [MASK] للتدريب المسبق MLM بس.",
      "غلط: التصنيف بياخد الـ hidden states الأخيرة من فوق الـ Encoder، مش متوسط الـ attention weights."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_19",
    "l": 79,
    "m": 10,
    "topic": "BERT Extractive QA Span Output Heads (Lec 8)",
    "page": 13,
    "ref": "Original · Lec 8",
    "model": 1,
    "q": "How does BERT perform Extractive Question Answering (SQuAD) on input `[CLS] Question [SEP] Passage [SEP]`?",
    "opts": [
      "It learns two token-level classifiers (Start vector and End vector) over Passage tokens to score start/end positions (with start ≤ end)",
      "It generates the answer word by word autoregressively like GPT",
      "It uses only the [CLS] token to predict an integer length",
      "It replaces the answer words with [MASK] at test time"
    ],
    "a": 0,
    "why": "صح! BERT مش بيولّد نص! بيتعلم متجهين S و E (Start & End) يضرب بيهم متجهات كلمات الـ Passage ويطبّق Softmax عشان يختار أحسن بداية s ونهاية e (بشرط s ≤ e) ينسخ منها الإجابة من الفقرة!",
    "wrong": [
      "",
      "غلط: التوليد كلمة بكلمة ده GPT (Decoder)، مش BERT (Encoder)!",
      "غلط: [CLS] بيدي متجه واحد ما يقدرش يحدد مكان البداية والنهاية جوه قطعة كبيرة.",
      "غلط: السائل مش عارف الإجابة أصلاً عشان يحط مكانها [MASK]!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_20",
    "l": 80,
    "m": 10,
    "topic": "BERT vs GPT vs T5 Architecture Family (Lec 8)",
    "page": 15,
    "ref": "Original · Lec 8",
    "model": 1,
    "q": "Match each model to its Transformer family and core pretraining objective:",
    "opts": [
      "BERT = Encoder-only (MLM + NSP); GPT = Decoder-only (Causal LM); T5 = Encoder–Decoder (Span Corruption Text-to-Text)",
      "BERT = Decoder-only; GPT = Encoder-only; T5 = Bi-RNN",
      "All three are Encoder-only trained strictly on Next Sentence Prediction",
      "GPT = Encoder–Decoder; BERT = Decoder-only; T5 = Encoder-only"
    ],
    "a": 0,
    "why": "صح! الخريطة الذهبية لآخر محاضرة:\n• BERT = Encoder-only (ثنائي الاتجاه، MLM + NSP) للفهم والتصنيف.\n• GPT = Decoder-only (اتجاه واحد شمال->يمين بـ Causal Mask، يتوقع الكلمة الجاية) للتوليد.\n• T5 = Encoder-Decoder كامل بيحوّل كل المهام لـ Text-to-Text (Span Corruption)!",
    "wrong": [
      "",
      "غلط: عكست BERT و GPT، و T5 Transformer مش RNN.",
      "غلط: الكلام ده مش مظبوط على ولا واحد فيهم غير BERT جزئياً.",
      "غلط: كل الثلاثي مترتب غلط!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_21",
    "l": 82,
    "m": 10,
    "topic": "Zero-Shot vs Few-Shot In-Context Learning vs Fine-Tuning (Lec 8)",
    "page": 33,
    "ref": "Original · Lec 8",
    "model": 1,
    "q": "What is the fundamental difference between GPT-3 Few-Shot In-Context Learning and Fine-Tuning?",
    "opts": [
      "Few-shot In-Context Learning leaves all model weights frozen and conditions only on examples in the prompt; Fine-Tuning updates weights via gradient descent",
      "Few-shot permanently modifies the Transformer weights on 3–5 examples using Adam",
      "Fine-Tuning cannot be used on text classification tasks",
      "Few-shot requires retraining pretraining from scratch on WebText"
    ],
    "a": 0,
    "why": "صح! في Few-Shot بتكتبله مثالين تلاتة في الـ Prompt قدامه وخلاص — الأوزان θ متجمدة (No gradient updates!). إنما Fine-Tuning بيعدل أوزان الموديل فعلياً بـ Backprop على داتا مخصصة!",
    "wrong": [
      "",
      "غلط: لا! الـ In-Context Learning مفيش فيه gradient descent ولا تعديل أوزان أصلاً!",
      "غلط: Fine-Tuning أساساً بيتعمل للتصنيف وغيره.",
      "غلط: Few-shot بيستغل الموديل المتدرب جاهز مباشرة في وقت الاختبار."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_22",
    "l": 78,
    "m": 10,
    "topic": "ELECTRA Discriminator vs BERT MLM (Lec 8)",
    "page": 13,
    "ref": "Original · Lec 8",
    "model": 1,
    "q": "How does ELECTRA improve pretraining efficiency compared to BERT's Masked Language Modeling?",
    "opts": [
      "Instead of learning only from the 15% [MASK] tokens, ELECTRA trains a discriminator on ALL 100% of tokens to detect 'real' vs generator-'replaced' tokens",
      "ELECTRA removes self-attention completely and uses only BPE",
      "ELECTRA masks 95% of every sentence",
      "ELECTRA only trains on single characters without words"
    ],
    "a": 0,
    "why": "صح! في BERT، الموديل بيتعلم الخسارة من الـ 15% المتغطيين بس وبيطنش الـ 85% الباقيين! ELECTRA بيجيب generator صغير يبدّل شوية كلمات بكلمات منطقية، ويدرّب الـ Discriminator على الـ 100% توكنز كلهم يقول دي أصلية ولا ملعوب فيها!",
    "wrong": [
      "",
      "غلط: ELECTRA هي نفس بنية BERT Transformer Encoder.",
      "غلط: مش كده خالص؛ استبدال نسبة معقولة بيتيح كشف التلاعب على كل التوكنز.",
      "غلط: بتشتغل بـ subword tokens عادية."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_23",
    "l": 65,
    "m": 8,
    "topic": "Pre-LN vs Post-LN in Transformers (Lec 7 / Sec 8)",
    "page": 25,
    "ref": "Original · Lec 7/8",
    "model": 1,
    "q": "In an Encoder block, LayerNorm(x + SubLayer(x)) is Post-LN. Where does Pre-LN (used in GPT-2/modern models) place LayerNorm?",
    "opts": [
      "Before the sublayer inside the residual branch: x + SubLayer(LayerNorm(x))",
      "Only after the final Linear vocabulary projection",
      "Instead of the Feed-Forward Network",
      "Inside the Positional Encoding table"
    ],
    "a": 0,
    "why": "صح! Pre-LN بيخلي طريق الـ residual فاضي وصافي (x + ...) وبيعمل Normalize للمدخل قبل ما يدخل Self-Attention أو FFN، وده بيستقر جداً في التدريب من غير الحاجة لـ learning-rate warmup صعب!",
    "wrong": [
      "",
      "غلط: ده final LayerNorm مش Pre-LN في البلوكات.",
      "غلط: FFN لسه موجودة، التغيير في مكان LayerNorm.",
      "غلط: Positional Encoding بيتجمع مباشرة مع الـ Embeddings."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_24",
    "l": 60,
    "m": 8,
    "topic": "What Happens If Future Mask Uses 0 Instead of -inf? (Sec 8 v2)",
    "page": 50,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "Suppose a student tries to mask future position k=3 by setting raw attention scores to [1.0, 2.0, 0.0] BEFORE Softmax instead of −∞. What goes wrong?",
    "opts": [
      "Since exp(0) = 1 > 0, future token k=3 still steals non-zero attention weight and leaks future information!",
      "exp(0) = 0 so everything works perfectly",
      "Softmax crashes with Division by Zero",
      "Future token gets negative probability"
    ],
    "a": 0,
    "why": "صح! أشهر غلطة! e⁰ = 1 مش 0! في المثال ده [e¹, e², e⁰] ≈ [2.72, 7.39, 1.00] — يعني الكلمة التالتة المستقبلية لسه واخدة ~9% من الانتباه وسربت الإجابة! لازم نحط −∞ عشان e^(−∞) = 0!",
    "wrong": [
      "",
      "غلط: e⁰ بتساوي 1 مش صفر! e^(-∞) هي اللي بـ 0.",
      "غلط: المجموع أكبر من 1 عادي ومفيش قسمة على صفر.",
      "غلط: القيم الأسية موجبة دايماً."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_25",
    "l": 13,
    "m": 2,
    "topic": "BPE 'banana (2), band (3)' First Pair Count (Lec 2)",
    "page": 25,
    "ref": "Original · Lec 2",
    "model": 1,
    "q": "Given corpus word counts: 'b a n a n a' (2) and 'b a n d' (3), before any merge what is the total corpus frequency of pair (a, n)?",
    "opts": [
      "7 (4 from banana + 3 from band)",
      "4 (only 2 per word × 2)",
      "5 (sum of 2 + 3)",
      "3 (appears once per word type)"
    ],
    "a": 0,
    "why": "صح! نحسب بدقة: كلمة 'b a n a n a' فيها (a,n) مرتين (2 × 2 = 4 مرات). وكلمة 'b a n d' فيها (a,n) مرة واحدة (1 × 3 = 3 مرات). المجموع = 4 + 3 = 7 مرات!",
    "wrong": [
      "",
      "غلط: نسيت تكرار 'band' اللي فيه (a,n) مرة واحدة × 3 = 3.",
      "غلط: كلمة 'banana' فيها (a,n) مرتين في المرة الواحدة مش مرة!",
      "غلط: بنضرب في تكرار الكلمة في الكوربس (weight)، مش بنعد أنواع الكلمات."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_26",
    "l": 29,
    "m": 4,
    "topic": "fastText vs Word2Vec on Typo / Rare Inflection (Lec 3)",
    "page": 34,
    "ref": "Original · Lec 3",
    "model": 1,
    "q": "Why can fastText build a useful embedding for the unseen word 'unfriendliness' while standard Word2Vec fails?",
    "opts": [
      "fastText sums vectors of character n-grams (like '<un', 'unf', 'ess>') that overlap with seen words",
      "fastText uses a Bidirectional Transformer decoder",
      "fastText runs Google Search at inference time",
      "fastText ignores characters and builds one vector per document"
    ],
    "a": 0,
    "why": "صح! fastText بيفك الكلمة لـ character n-grams (زي un و friend و ness) ويجمع متجهاتهم، فحتى لو الكلمة على بعضها جديدة 100% ومش في القاموس، بيطلع ليها تمثيل منطقي جداً!",
    "wrong": [
      "",
      "غلط: fastText نموذج static خفيف مبني على Skip-gram/CBOW مع char n-grams مش Transformer.",
      "غلط: مفيش بحث خارجي.",
      "غلط: ده بالعكس هو معتمد على الحروف الفرعية للكلمة!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_27",
    "l": 39,
    "m": 5,
    "topic": "Perplexity From Token Probabilities (Lec 4)",
    "page": 37,
    "ref": "Original · Lec 4",
    "model": 1,
    "q": "A language model assigns probabilities 1/2, 1/4, and 1/2 to 3 tokens in a sequence. What are its average Cross-Entropy (base-2 bits) and Perplexity?",
    "opts": [
      "Cross-Entropy = 4/3 ≈ 1.333 bits, Perplexity = 2^(4/3) ≈ 2.52",
      "Cross-Entropy = 1.0 bits, Perplexity = 2.0",
      "Cross-Entropy = 8.0 bits, Perplexity = 1/16",
      "Cross-Entropy = 0.417 bits, Perplexity = 3.0"
    ],
    "a": 0,
    "why": "صح!\n• الخسارة بالأساس 2: −log₂(1/2)=1، −log₂(1/4)=2، −log₂(1/2)=1.\n• المتوسط = (1 + 2 + 1)/3 = 4/3 ≈ 1.333 bits.\n• الـ Perplexity = 2^(4/3) = (1 / (1/16))^(1/3) = 16^(1/3) ≈ 2.52!",
    "wrong": [
      "",
      "غلط: في كلمة احتمالها 1/4 فـ −log₂(1/4)=2 مش 1.",
      "غلط: كل ما الاحتمال أقل الخسارة أكبر، والـ PPL عمرها ما تبقى أقل من 1!",
      "غلط: انت حسبت متوسط الاحتمالات بدل متوسط −log₂."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_28",
    "l": 45,
    "m": 6,
    "topic": "LSTM Gate Resetting / Copying Memory (Lec 4 / Sheet 2)",
    "page": 34,
    "ref": "Original · Lec 4",
    "model": 1,
    "q": "In an LSTM, suppose c_{t−1} = 1.2 and c̃_t = −0.6. To keep the exact previous memory c_t = 1.2 unchanged regardless of the new candidate, what must forget gate f_t and input gate i_t be?",
    "opts": [
      "f_t = 1 and i_t = 0",
      "f_t = 0 and i_t = 1",
      "f_t = 0.5 and i_t = 0.5",
      "o_t = 0 regardless of f_t and i_t"
    ],
    "a": 0,
    "why": "صح! معادلة الذاكرة: c_t = f_t ⊙ c_{t−1} + i_t ⊙ c̃_t. عشان نحفظ القديم 100% نفتح بوابة النسيان على الآخر (f_t = 1) ونقفل بوابة الكتابة خالص (i_t = 0)، فيطلع 1×1.2 + 0×(−0.6) = 1.2 بالضبط!",
    "wrong": [
      "",
      "غلط: ده هيمسح الذاكرة القديمة خالص ويستبدلها بالمرشح الجديد (−0.6).",
      "غلط: هيخلطهم ببعض 0.6 − 0.3 = 0.3.",
      "غلط: o_t بتتحكم في قراءة h_t للخارج بس، مش في تعديل خلية الذاكرة c_t!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_29",
    "l": 54,
    "m": 7,
    "topic": "Seq2Seq Attention Variant Shapes (Lec 5 / Sec 7)",
    "page": 50,
    "ref": "Original · Lec 5",
    "model": 1,
    "q": "In Luong Multiplicative (Bilinear / General) Attention, if decoder state s_t ∈ R^4 and encoder states h_i ∈ R^6, what must be the dimension of weight matrix W in s_t^T W h_i?",
    "opts": [
      "4 × 6",
      "6 × 4",
      "4 × 4",
      "6 × 6"
    ],
    "a": 0,
    "why": "صح! نراجع مقاسات ضرب المصفوفات للـ score الواحدة (رقم 1×1):\ns_t^T مقاسها (1 × 4)، و h_i مقاسها (6 × 1). يبقى المصفوفة W اللي في النص لازم تظبطهم: (1 × 4) × (4 × 6) × (6 × 1) = (1 × 1)!",
    "wrong": [
      "",
      "غلط: (1×4)×(6×4) مش هيتضربوا أصلاً!",
      "غلط: ده ينفع بس لو أبعاد الـ Encoder والـ Decoder متساوية.",
      "غلط: مش هيركب مع s_t^T اللي طولها 4!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_30",
    "l": 63,
    "m": 8,
    "topic": "Transformer Position-Wise FFN Parameter Count (Lec 7)",
    "page": 28,
    "ref": "Original · Lec 7",
    "model": 1,
    "q": "In a standard Transformer encoder block with d_model = 512 and FFN inner dimension d_ff = 2048, how many weight parameters (ignoring biases) are in the two Linear layers of ONE FFN sublayer?",
    "opts": [
      "2,097,152 (two matrices: 512×2048 and 2048×512)",
      "262,144 (only 512×512)",
      "1,048,576 (only one projection)",
      "Depends on sentence length T"
    ],
    "a": 0,
    "why": "صح! الـ FFN بتكبر من 512 لـ 2048 وترجع من 2048 لـ 512 (2 × 512 × 2048 = 2,097,152 وزن)! وخلي بالك من التريكة: عدد الأوزان ثابت مهما زاد طول الجملة T لأنه نفس الـ MLP بيتطبق position-wise على كل توكن!",
    "wrong": [
      "",
      "غلط: الـ FFN بيضاعف البُعد لـ 4x (512 -> 2048) مش بيفضل 512×512.",
      "غلط: لازم مصفوفتين: واحدة توسّع (512->2048) وواحدة ترجّع (2048->512).",
      "غلط: تريكة شهيرة! عدد الأوزان لا يعتمد على طول الجملة T نهائياً!"
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_31",
    "l": 62,
    "m": 8,
    "topic": "Why Positional Encoding Uses Alternating Sin & Cos Frequencies (Lec 7)",
    "page": 34,
    "ref": "Original · Lec 7",
    "model": 1,
    "q": "Why does the original Transformer use sinusoidal PE functions with varying frequencies (10000^(2i/d_model)) instead of simply adding integers [0, 1, 2, ...]?",
    "opts": [
      "Integer positions grow unboundedly on long sentences and swamp embeddings; sin/cos stays bounded in [-1, 1] and lets relative offsets PE_{pos+k} be a linear transform of PE_{pos}",
      "Sinusoidal PE automatically removes stop words during attention",
      "Because GPUs cannot add integer numbers to floating-point matrices",
      "Because integers always give identical Softmax probabilities"
    ],
    "a": 0,
    "why": "صح! لو حطيت أرقام صحيحة 1, 2, ..., 500 في جملة طويلة هتغرق قيم الـ embedding الأصلية، والموديل ما شافش رقم 500 في التدريب! الـ sin/cos محصورة بين −1 و 1 وكمان بتخلي العلاقة النسبية (pos + k) سهلة الخطية!",
    "wrong": [
      "",
      "غلط: PE بيضيف إشارة ترتيب بس، ما بيمسحش أي كلمات.",
      "غلط: مشكلة رياضية وإحصائية في التعميم والنطاق، مش قيود GPU.",
      "غلط: لا، الأرقام بتختلف بس بتخرّب الـ scale والقدرة على التعميم لأطوال جديدة."
    ],
    "diff": "متوسط"
  },
  {
    "id": "ORIG_32",
    "l": 67,
    "m": 8,
    "topic": "Transformer Train Parallelism vs Inference Loop (Sec 8 v2)",
    "page": 53,
    "ref": "Original · Sec 8 v2",
    "model": 1,
    "q": "Why is Transformer Decoder training parallel across all target tokens, whereas inference MUST run sequentially step-by-step?",
    "opts": [
      "During training all ground-truth target tokens are known upfront (Teacher Forcing + Causal Mask), whereas at inference token t does not exist until step t−1 is generated",
      "Because GPUs disable CUDA cores during test time",
      "Because Cross-Attention is removed during training",
      "Because Causal Mask is turned off at inference and turns into a Bi-RNN"
    ],
    "a": 0,
    "why": "صح! في التدريب الجملة الصح كلها معاك، فبتدخلها مرة واحدة (Shifted Right) وتحط Causal Mask وتخلص كل الخطوات في ضربة واحدة! وقت الاختبار (Inference) انت ما تعرفش الكلمة التانية لسه غير لما تطلع الكلمة الأولى الأول، فتلف خطوة بخطوة (Autoregressive Loop)!",
    "wrong": [
      "",
      "غلط: سبب هندسي/رياضي بحت في الاعتمادية الزمنية.",
      "غلط: Cross-Attention شغالة في التدريب والاختبار الاتنين في الترجمة.",
      "غلط: في الاختبار الموديل بيولّد واحدة بواحدة فطبيعي مش شايف المستقبل."
    ],
    "diff": "متوسط"
  }
];
