// Verified ANU NLP Quiz 2 Bank (208 unique questions across Models 1-12)
window.quiz2Bank = [
 {
  "id": "QZ2_1_1",
  "l": 40,
  "m": 6,
  "topic": "RNN vs Feedforward",
  "q": "What distinguishes an RNN from a feedforward neural network?",
  "opts": [
   "Use of convolutional layers",
   "Weight sharing across time steps",
   "Absence of activation functions",
   "Parallel processing of inputs"
  ],
  "a": 1,
  "why": "اللي يميّز الـ RNN عن الشبكة العادية (Feed-forward) إنها بتعيد استخدام نفس مصفوفات الأوزان (Weight sharing) في كل خطوة زمنية، وكمان بتنقل الـ hidden state من خطوة للي بعدها.",
  "wrong": [
   "الـ Convolution خاص بـ CNN مش الـ RNN.",
   "",
   "الـ RNN أكيد فيها دوال تفعيل زي tanh وsigmoid.",
   "الـ RNN متسلسلة (sequential) مش parallel."
  ],
  "models": [
   "1.1",
   "8.1"
  ],
  "ref": "Quiz 2 · Models 1.1, 8.1"
 },
 {
  "id": "QZ2_1_2",
  "l": 40,
  "m": 6,
  "topic": "Vanilla RNN equation",
  "q": "In a vanilla RNN, the hidden state ht is typically computed as:",
  "opts": [
   "ht = σ(Wxt + b)",
   "ht = tanh(Whht−1 + Wxxt + b)",
   "ht = Wxt + Wht+1",
   "ht = ht−1 + xt"
  ],
  "a": 1,
  "why": "معادلة تحديث الحالة المخفية في الـ Vanilla RNN هي: hₜ = tanh(Wₕ hₜ₋₁ + Wₓ xₜ + b) — يعني نضرب الحالة السابقة في وزنها ونجمع عليها الكلمة الحالية في وزنها + bias ونعدّيهم على tanh.",
  "wrong": [
   "دي معادلة طبقة feed-forward عادية من غير hₜ₋₁.",
   "",
   "مش بنجمع hₜ₊₁ (المستقبل مش موجود هنا) ومفيش tanh.",
   "جمع بسيط من غير أوزان ولا دالة تفعيل مش RNN."
  ],
  "models": [
   "1.2",
   "9.1"
  ],
  "ref": "Quiz 2 · Models 1.2, 9.1"
 },
 {
  "id": "QZ2_1_3",
  "l": 42,
  "m": 6,
  "topic": "Vanishing gradients",
  "q": "The vanishing gradient problem mainly causes difficulty in:",
  "opts": [
   "Learning short-term dependencies",
   "Learning long-term dependencies",
   "Increasing batch size",
   "Improving computational speed"
  ],
  "a": 1,
  "why": "لما التدرّج (gradient) يتلاشى وهو راجع لورا في BPTT، الإشارة من الكلمات البعيدة بتصغر أوي فتضيع، فالشبكة بتتعلم العلاقات القريبة بس وتفشل في التبعيات طويلة المدى (long-term dependencies).",
  "wrong": [
   "العلاقات القريبة سهلة حتى مع التلاشي.",
   "",
   "حجم الدفعة (batch size) ده hyperparameter بتختاره انت.",
   "تلاشي التدرّج بيأثر على جودة التعلّم مش سرعة الحساب."
  ],
  "models": [
   "1.3",
   "7.2"
  ],
  "ref": "Quiz 2 · Models 1.3, 7.2"
 },
 {
  "id": "QZ2_1_4",
  "l": 40,
  "m": 6,
  "topic": "Many-to-One RNN",
  "q": "A many-to-one RNN architecture is typically used for:",
  "opts": [
   "Machine translation",
   "Sentiment analysis",
   "Language modeling",
   "Speech synthesis"
  ],
  "a": 1,
  "why": "في تحليل المشاعر (Sentiment analysis) بندخل جملة كاملة (كلمات كتير = Many) ونطلع في الآخر تصنيف واحد (Positive/Negative = One).",
  "wrong": [
   "الترجمة الآلية Many-to-Many (Seq2Seq).",
   "",
   "نمذجة اللغة بتطلع توزيع عند كل خطوة.",
   "تحويل النص لصوت Many-to-Many."
  ],
  "models": [
   "1.4",
   "8.3"
  ],
  "ref": "Quiz 2 · Models 1.4, 8.3"
 },
 {
  "id": "QZ2_1_5",
  "l": 45,
  "m": 6,
  "topic": "LSTM Forget Gate",
  "q": "Which component of an LSTM decides what information to discard?",
  "opts": [
   "Input gate",
   "Output gate",
   "Forget gate",
   "Cell state"
  ],
  "a": 2,
  "why": "بوابة النسيان (Forget gate fₜ) هي اللي بتطلع رقم من 0 لـ 1 وتقول للـ Cell State: انسى قد إيه من الذاكرة القديمة واحتفظ بقد إيه.",
  "wrong": [
   "بوابة الإدخال بتتحكم في كتابة الجديد.",
   "بوابة الخرج بتتحكم في اللي يطلع لـ hₜ.",
   "",
   "الـ Cell state هي الذاكرة نفسها مش البوابة اللي بتقرر."
  ],
  "models": [
   "1.5",
   "10.4"
  ],
  "ref": "Quiz 2 · Models 1.5, 10.4"
 },
 {
  "id": "QZ2_1_6",
  "l": 45,
  "m": 6,
  "topic": "LSTM Cell Update",
  "q": "Which expression best describes the LSTM cell-state update?",
  "opts": [
   "ct = ft ⊙ ct−1 + it ⊙ c̃t",
   "ct = ft + it + ot",
   "ct = tanh(xt)",
   "ct = ht − ht−1"
  ],
  "a": 0,
  "why": "تحديث سير الذاكرة في الـ LSTM هو: cₜ = fₜ ⊙ cₜ₋₁ + iₜ ⊙ c̃ₜ (نسيان جزء من القديم + إضافة جزء من المرشح الجديد بالضرب العنصري والجمع).",
  "wrong": [
   "",
   "جمع البوابات التلاتة ملوش معنى رياضي.",
   "ده تجاهل للذاكرة القديمة تمامًا.",
   "طرح الحالات مش معادلة الـ LSTM."
  ],
  "models": [
   "1.6",
   "11.5"
  ],
  "ref": "Quiz 2 · Models 1.6, 11.5"
 },
 {
  "id": "QZ2_1_7",
  "l": 47,
  "m": 6,
  "topic": "Bi-RNN Real-Time Limit",
  "q": "Why may a bidirectional RNN be unsuitable for strictly real-time prediction?",
  "opts": [
   "The backward direction requires access to future elements",
   "It cannot process numerical inputs",
   "It has no hidden state",
   "It cannot be trained with BPTT"
  ],
  "a": 0,
  "why": "في التنبؤ اللحظي (real-time زي إكمال الكلام وإنت بتكتب)، كلمات المستقبل لسه متكتبتش! والـ Backward RNN محتاج الجملة كلها لحد آخرها عشان يبدأ من اليمين للشمال.",
  "wrong": [
   "",
   "الـ Bi-RNN بيتعامل مع الأرقام والـ embeddings عادي.",
   "عنده hidden states في الاتجاهين.",
   "بيتدرب بالـ BPTT عادي جدًا."
  ],
  "models": [
   "1.7",
   "8.7"
  ],
  "ref": "Quiz 2 · Models 1.7, 8.7"
 },
 {
  "id": "QZ2_1_8",
  "l": 52,
  "m": 7,
  "topic": "Seq2Seq Bottleneck",
  "q": "The primary bottleneck of encoder-decoder RNNs without attention is:",
  "opts": [
   "Gradient clipping",
   "Fixed-size context vector",
   "Vocabulary size",
   "Learning rate scheduling"
  ],
  "a": 1,
  "why": "مشكلة عنق الزجاجة (Bottleneck) إن الـ Encoder مضطر يضغط الجملة كلها مهما طالت جوه متجه واحد بحجم ثابت (Fixed-size context vector).",
  "wrong": [
   "القص (Gradient clipping) ده حل للانفجار مش عنق الزجاجة.",
   "",
   "حجم القاموس مشكلة مختلفة.",
   "جدولة معدل التعلم ملهاش علاقة بضغط الجملة."
  ],
  "models": [
   "1.8",
   "9.8"
  ],
  "ref": "Quiz 2 · Models 1.8, 9.8"
 },
 {
  "id": "QZ2_1_9",
  "l": 73,
  "m": 9,
  "topic": "BLEU Limitation",
  "q": "A good human translation can still obtain a low BLEU score mainly because:",
  "opts": [
   "BLEU uses recall not precision",
   "Low n-gram overlap despite semantic equivalence",
   "BLEU ignores word order entirely",
   "BLEU doubles counts of stop-words"
  ],
  "a": 1,
  "why": "الـ BLEU بيقيس تطابق الـ n-grams الحرفي مع ترجمة مرجعية؛ فلو مترجم شاطر استخدم مرادفات تانية بنفس المعنى (low n-gram overlap) بياخد BLEU واطي ظلم!",
  "wrong": [
   "الـ BLEU مبني على الـ Precision (مع Brevity Penalty)، مش Recall.",
   "",
   "الـ BLEU بيحسب bigrams و3-grams و4-grams فبيراعي الترتيب.",
   "مش بيضاعف الـ stop-words بالعكس بيقيّد التكرار (clipping)."
  ],
  "models": [
   "1.9",
   "12.9"
  ],
  "ref": "Quiz 2 · Models 1.9, 12.9"
 },
 {
  "id": "QZ2_1_10",
  "l": 49,
  "m": 7,
  "topic": "Seq2Seq Final State",
  "q": "A Seq2Seq encoder processes the input sequence x1, x2, x3, x4 using a unidirectional\nRNN. Which representation is traditionally passed to the decoder in the basic fixed-\ncontext architecture?",
  "opts": [
   "The final encoder hidden state",
   "The first encoder hidden state",
   "The average of decoder hidden states",
   "The vocabulary embedding matrix"
  ],
  "a": 0,
  "why": "في الـ Seq2Seq التقليدي (من غير Attention)، آخر hidden state طلع من الـ Encoder (بعد ما خلص قراءة x₁..x₄) هو اللي بيتبعت يبدأ بيه الـ Decoder.",
  "wrong": [
   "",
   "أول حالة شافت أول كلمة بس!",
   "الـ Decoder لسه مبدأش أصلاً عشان ناخد متوسط حالاته.",
   "مصفوفة القاموس دي مجرد أوزان الكلمات مش تمثيل الجملة."
  ],
  "models": [
   "1.10"
  ],
  "ref": "Quiz 2 · Models 1.10"
 },
 {
  "id": "QZ2_1_11",
  "l": 50,
  "m": 7,
  "topic": "Teacher Forcing Inputs",
  "q": "A target sequence is \"I love NLP\", and the decoder uses teacher forcing. Assume the decoder starts with\na SOS token. Which inputs should it receive at successive prediction steps?",
  "opts": [
   "SOS, I, love",
   "I, love, NLP",
   "SOS, love, NLP",
   "SOS, I, NLP"
  ],
  "a": 0,
  "why": "مع Teacher Forcing، كل خطوة بنبعت الكلمة الصح اللي قبلها: نبدأ بـ SOS (عشان نتوقع I)، بعدين ندخّل I (نتوقع love)، بعدين ندخّل love (نتوقع NLP).",
  "wrong": [
   "",
   "ناقص SOS في البداية، وNLP في الآخر ملهاش خطوة تتوقعها بعدها في المدخلات هنا.",
   "نسى I ودخل love بدري.",
   "نط من I لـ NLP ونسى love."
  ],
  "models": [
   "1.11",
   "12.11"
  ],
  "ref": "Quiz 2 · Models 1.11, 12.11"
 },
 {
  "id": "QZ2_1_12",
  "l": 53,
  "m": 7,
  "topic": "Attention Purpose",
  "q": "In an attention-based Seq2Seq architecture, what is the primary purpose of the attention mechanism?",
  "opts": [
   "To replace the encoder completely.",
   "To allow the decoder to focus on relevant encoder hidden states at each decoding step.",
   "To ensure that input and output sequences have equal lengths.",
   "To eliminate the decoder's recurrent connections."
  ],
  "a": 1,
  "why": "هدف الـ Attention إن الـ Decoder في كل خطوة ترجمة يرجع يبص على كل حالات الـ Encoder ويركز بأوزان أعلى على الكلمات اللي بتهمه دلوقتي.",
  "wrong": [
   "الـ Encoder لسه موجود ومهم جدًا.",
   "",
   "Seq2Seq بالـ Attention لسه بتدعم أطوال مختلفة عادي.",
   "في Seq2Seq الـ Decoder لسه RNN/LSTM متكرر."
  ],
  "models": [
   "1.12"
  ],
  "ref": "Quiz 2 · Models 1.12"
 },
 {
  "id": "QZ2_1_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector Calc",
  "q": "Consider three encoder hidden states: h1 = [1, 0], h2 = [0, 2], h3 = [3, 1]. The attention weights are: α = [0.2,\n0.5, 0.3]. What is the resulting context vector?",
  "opts": [
   "[1.1, 1.3]",
   "[1.2, 1.5]",
   "[1.5, 1.1]",
   "[0.9, 1.2]"
  ],
  "a": 0,
  "why": "اضرب كل متجه في وزنه واجمع: 0.2×[1,0] + 0.5×[0,2] + 0.3×[3,1] = [0.2+0+0.9, 0+1.0+0.3] = [1.1, 1.3].",
  "wrong": [
   "",
   "تبديل في الحساب.",
   "عكست الإحداثيات.",
   "نسيت تضرب h₃ أو حسبت غلط."
  ],
  "models": [
   "1.13",
   "12.13"
  ],
  "ref": "Quiz 2 · Models 1.13, 12.13"
 },
 {
  "id": "QZ2_1_14",
  "l": 55,
  "m": 7,
  "topic": "Non-monotonic Alignment",
  "q": "A language pair has significantly different word orders. For example, the source sentence follows\nsubject-verb-object order, while the target language commonly follows subject-object-verb order. Which\nattention property is particularly useful?",
  "opts": [
   "Attention can learn non-monotonic alignment patterns.",
   "Attention forces source and target positions to match exactly.",
   "Attention prohibits reordering.",
   "Attention requires identical sentence lengths."
  ],
  "a": 0,
  "why": "لما ترتيب القواعد يتقلب بين لغتين (SVO -> SOV)، الـ Attention يقدر يعمل محاذاة غير رتيبة (non-monotonic alignment) يعني يقفز يركز على كلمة في آخر المصدر أولًا عادي.",
  "wrong": [
   "",
   "العكس تمامًا، مش بيجبر تطابق الأماكن.",
   "بيسمح بإعادة الترتيب بحرية.",
   "مبيشترطش تساوي الأطوال."
  ],
  "models": [
   "1.14",
   "3.12"
  ],
  "ref": "Quiz 2 · Models 1.14, 3.12"
 },
 {
  "id": "QZ2_1_15",
  "l": 57,
  "m": 8,
  "topic": "Query Role",
  "q": "In self-attention, what is the role of the Query matrix Q?",
  "opts": [
   "It represents what each token is looking for when interacting with other tokens.",
   "It stores the final output vocabulary probabilities.",
   "It contains the positional indices of all tokens.",
   "It represents the target labels during training."
  ],
  "a": 0,
  "why": "الـ Query (Q) في الـ Self-Attention هي 'السؤال': بتمثل كل كلمة وهي بتدور على إيه في باقي كلمات الجملة.",
  "wrong": [
   "",
   "احتمالات القاموس بتطلع من Linear + Softmax في الآخر.",
   "الترتيب ده شغل Positional Encoding.",
   "الـ Target labels في التدريب ملهاش علاقة بـ Q."
  ],
  "models": [
   "1.15",
   "12.15"
  ],
  "ref": "Quiz 2 · Models 1.15, 12.15"
 },
 {
  "id": "QZ2_1_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n1   1   1   0   2   1\nQ = 1   0   K = 0   1   V = 4   3\n0   1   1   1   6   5",
  "opts": [
   "[3.00, 2.00]",
   "[4.51, 3.51]",
   "[5.00, 4.00]",
   "[3.51, 4.51]"
  ],
  "a": 1,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [1, 1, 2]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [0.707, 0.707, 1.414]. (3) طبّق Softmax تطلع الأوزان [0.248, 0.248, 0.503]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [4.51, 3.51]!",
  "wrong": [
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "1.16",
   "12.16"
  ],
  "ref": "Quiz 2 · Models 1.16, 12.16"
 },
 {
  "id": "QZ2_1_17",
  "l": 66,
  "m": 8,
  "topic": "Transformer Structure",
  "q": "Which combination correctly describes a standard Transformer encoder-decoder structure?",
  "opts": [
   "Encoder: masked self-attention only. Decoder: unmasked self-attention only.",
   "Encoder: cross-attention only. Decoder: positional encoding and FFN only.",
   "Encoder: self-attention and FFN. Decoder: masked self-attention, encoder-decoder attention, and FFN.",
   "Encoder: FFN only. Decoder: self-attention without positional information."
  ],
  "a": 2,
  "why": "في الـ Transformer القياسي: الـ Encoder فيه Self-Attention (من غير قناع) + FFN؛ والـ Decoder فيه Masked Self-Attention + Encoder-Decoder (Cross) Attention + FFN.",
  "wrong": [
   "عكست القناع بين الإنكودر والديكودر!",
   "الـ Encoder مفيهوش Cross-Attention.",
   "",
   "الـ Encoder فيه Self-Attention أكيد، والـ Decoder فيه Positional Encoding."
  ],
  "models": [
   "1.17"
  ],
  "ref": "Quiz 2 · Models 1.17"
 },
 {
  "id": "QZ2_1_18",
  "l": 58,
  "m": 8,
  "topic": "Contextual Bank Meaning",
  "q": "A research team uses a Transformer to process the sentence: \"The bank approved the\nloan after reviewing the financial documents.\" The word bank receives a contextual\nrepresentation after passing through a self-attention layer. Which explanation best\ndescribes how this representation is produced?",
  "opts": [
   "The representation combines weighted information from the value vectors of tokens according to attention scores calculated using its query and the tokens' keys.",
   "The embedding of bank is replaced with the embedding of the most frequent meaning of the word.",
   "The representation is calculated by averaging all original word embeddings without considering their relationships.",
   "The representation depends only on the immediately preceding word because self-attention processes tokens sequentially."
  ],
  "a": 0,
  "why": "كلمة bank بتطلع متجه Q وتسأل باقي الكلمات (Keys زي loan وfinancial)، وتطلع أوزان، وتجمع متجهات الـ Value بتاعتهم بالأوزان دي عشان تفهم إنها 'بنك مالي' مش ضفة نهر!",
  "wrong": [
   "",
   "مش بيتبدل بأشهر معنى ثابت؛ ده معنى سياقي ديناميكي.",
   "مش متوسط أعمى من غير أوزان انتباه.",
   "الـ Self-Attention بيقرأ الجملة كلها بالتوازي مش كلمة كلمة."
  ],
  "models": [
   "1.18"
  ],
  "ref": "Quiz 2 · Models 1.18"
 },
 {
  "id": "QZ2_1_19",
  "l": 79,
  "m": 10,
  "topic": "BERT Fine-Tuning Recipe",
  "q": "Across SST-2, MNLI, SQuAD and CoNLL-2003, what stays the same and what changes in the BERT\nrecipe?",
  "opts": [
   "A new encoder is pre-trained for every task; the head stays the same.",
   "The pre-trained encoder is reused; only the input format and a small output head change per task.",
   "The pre-trained encoder is frozen and never updated, and only the tokenizer changes.",
   "The decoder is swapped for each task while the encoder is kept."
  ],
  "a": 1,
  "why": "وصفة BERT واحدة لكل المهام (SST-2, MNLI, SQuAD, NER): بناخد نفس الـ Pre-trained Encoder ونعيد تدريبه، واللي بيتغير بس شكل المدخل ([CLS]/[SEP]) ورأس صغيرة (output head) في الآخر!",
  "wrong": [
   "مبندربش Encoder جديد من الصفر لكل مهمة؛ بنعمل Fine-tuning لنفس الموديل.",
   "",
   "الأوزان بتتحدث في الـ Fine-tuning مش متجمدة، والـ Tokenizer ثابت.",
   "BERT مفيهوش Decoder أصلاً."
  ],
  "models": [
   "1.19"
  ],
  "ref": "Quiz 2 · Models 1.19"
 },
 {
  "id": "QZ2_1_20",
  "l": 63,
  "m": 8,
  "topic": "Position-wise FFN",
  "q": "A Transformer encoder applies a position-wise FFN to a sequence containing 50 token representations.\nAccording to the lecture, which statement describes this operation?",
  "opts": [
   "It applies the same nonlinear transformation independently to each token representation.",
   "It combines all 50 tokens into one vector before applying a nonlinear transformation.",
   "It calculates attention between the first and last tokens only.",
   "It changes the sequence into 50 independent language models."
  ],
  "a": 0,
  "why": "الـ Position-wise FFN هي نفس الشبكة غير الخطية (Linear + ReLU + Linear) بتتطبق على كل متجه كلمة لوحده باستقلال، من غير ما تخلط الكلمات ببعض.",
  "wrong": [
   "",
   "مبتجمعش الـ 50 كلمة في متجه واحد.",
   "دي شغلة الـ Self-Attention، مش FFN.",
   "مبتحولش الجملة لـ 50 LM منفصلين."
  ],
  "models": [
   "1.20"
  ],
  "ref": "Quiz 2 · Models 1.20"
 },
 {
  "id": "QZ2_1_21",
  "l": 76,
  "m": 10,
  "topic": "Why BERT Needs MLM",
  "q": "Why can BERT not be pre-trained with a standard next-word language-modeling objective while keeping\nbidirectional attention?",
  "opts": [
   "Bidirectional models have too many parameters to compute a softmax.",
   "A standard LM objective requires segment embeddings, which BERT lacks.",
   "Bidirectional attention cannot be parallelized on GPUs.",
   "With full bidirectional attention across stacked layers, each word could indirectly see itself, making the prediction trivial."
  ],
  "a": 3,
  "why": "عشان BERT ثنائي الاتجاه (بيشوف يمين وشمال في كل الطبقات)، لو جربت تخليه يتوقع الكلمة الجاية عادي، الكلمة هتشوف نفسها بشكل غير مباشر وتغش الإجابة فتبقى التنبؤات تافهة!",
  "wrong": [
   "عدد البارامترات ملوش علاقة بقدرة حساب Softmax.",
   "ممكن تتدرب LM من غير Segment Embeddings (زي GPT).",
   "الـ Bidirectional بيتحسب بالتوازي عادي زي الـ Encoder.",
   ""
  ],
  "models": [
   "1.21"
  ],
  "ref": "Quiz 2 · Models 1.21"
 },
 {
  "id": "QZ2_2_1",
  "l": 40,
  "m": 6,
  "topic": "Recurrent Connection Purpose",
  "q": "What is the main purpose of the recurrent connection in an RNN?",
  "opts": [
   "To preserve information from earlier time steps",
   "To increase the input vocabulary",
   "To remove the need for an output layer",
   "To make every time step independent"
  ],
  "a": 0,
  "why": "الوصلة الدائرية (Recurrent connection) وظيفتها تنقل ملخص الذاكرة (hₜ₋₁) من الخطوة اللي فاتت للخطوة الحالية عشان الموديل يفتكر اللي قرأه.",
  "wrong": [
   "",
   "حجم القاموس ثابت من البداية.",
   "لسه محتاجين Output layer عشان نطلع التوقعات.",
   "العكس، بتربط الخطوات ببعض."
  ],
  "models": [
   "2.1",
   "10.1"
  ],
  "ref": "Quiz 2 · Models 2.1, 10.1"
 },
 {
  "id": "QZ2_2_2",
  "l": 41,
  "m": 6,
  "topic": "BPTT Definition",
  "q": "Backpropagation Through Time (BPTT) is best described as:",
  "opts": [
   "A reinforcement learning algorithm",
   "A forward-only optimization technique",
   "Backpropagation applied over unrolled time steps",
   "A method to reduce model size"
  ],
  "a": 2,
  "why": "الـ BPTT هو ببساطة إننا نفرد الـ RNN عبر الخطوات الزمنية (unroll through time) ونعمل Backpropagation عادي يرجع الخطأ من الآخر للأول.",
  "wrong": [
   "ده مش Reinforcement Learning.",
   "الـ Backprop بيرجع للخلف (backward) مش أمامي فقط.",
   "",
   "مش بيقلل حجم الموديل."
  ],
  "models": [
   "2.2",
   "10.2"
  ],
  "ref": "Quiz 2 · Models 2.2, 10.2"
 },
 {
  "id": "QZ2_2_3",
  "l": 44,
  "m": 6,
  "topic": "Fixing Exploding Gradients",
  "q": "Exploding gradients are commonly addressed by:",
  "opts": [
   "Dropout",
   "Batch normalization",
   "Gradient clipping",
   "Weight decay"
  ],
  "a": 2,
  "why": "انفجار التدرجات (Exploding gradients) بيتحل فورًا بـ Gradient clipping: لو طول المتجه عدا حد معين، نقصّه ونصغّره في نفس اتجاهه.",
  "wrong": [
   "الـ Dropout لتقليل الـ Overfitting.",
   "الـ BatchNorm ملوش علاقة مباشرة بانفجار التدرجات في BPTT.",
   "",
   "الـ Weight decay ده Regularization."
  ],
  "models": [
   "2.3",
   "9.2"
  ],
  "ref": "Quiz 2 · Models 2.3, 9.2"
 },
 {
  "id": "QZ2_2_4",
  "l": 40,
  "m": 6,
  "topic": "One-to-Many Architecture",
  "q": "Which mapping best describes a one-to-many RNN architecture?",
  "opts": [
   "A sequence of inputs mapped to one label",
   "One input mapped to an output sequence",
   "One input mapped to one scalar only",
   "Two unrelated sequences mapped independently"
  ],
  "a": 1,
  "why": "One-to-Many يعني مدخل واحد ثابت (مثلاً صورة أو فكرة) يطلع منه تسلسل كلمات (زي Image Captioning).",
  "wrong": [
   "ده وصف Many-to-One.",
   "",
   "ده One-to-One.",
   "مش تسلسلين منفصلين."
  ],
  "models": [
   "2.4",
   "9.3"
  ],
  "ref": "Quiz 2 · Models 2.4, 9.3"
 },
 {
  "id": "QZ2_2_5",
  "l": 45,
  "m": 6,
  "topic": "Forget Gate Equation",
  "q": "Which equation corresponds to the forget gate?",
  "opts": [
   "ft = σ(Wf[ht−1, xt] + bf)",
   "ft = tanh(Woxt)",
   "ft = ft ⊙ ct−1",
   "ft = tanh(Wiht)"
  ],
  "a": 0,
  "why": "بوابة النسيان (fₜ) بتاخد الحالة السابقة hₜ₋₁ والكلمة الحالية xₜ وتعدّيهم على Sigmoid: fₜ = σ(W_f[hₜ₋₁, xₜ] + b_f).",
  "wrong": [
   "",
   "البوابات بتستخدم σ (Sigmoid من 0 لـ 1) مش tanh، وكمان ناقصة hₜ₋₁.",
   "ده جزء الضرب في الذاكرة مش معادلة البوابة.",
   "نفس الخطأ: tanh وغياب xₜ."
  ],
  "models": [
   "2.5",
   "9.5"
  ],
  "ref": "Quiz 2 · Models 2.5, 9.5"
 },
 {
  "id": "QZ2_2_6",
  "l": 45,
  "m": 6,
  "topic": "Forget Gate Near Zero",
  "q": "If the forget gate outputs values close to zero, the LSTM will:",
  "opts": [
   "Retain previous memory",
   "Amplify gradients",
   "Discard previous cell state",
   "Freeze the hidden state"
  ],
  "a": 2,
  "why": "لما fₜ ≈ 0، فلما نضربها في cₜ₋₁ الناتج يبقى صفر، يعني بتمسح الذاكرة القديمة من الـ cell state!",
  "wrong": [
   "الاحتفاظ بيحصل لما fₜ ≈ 1.",
   "التدرجات بتضعف مش بتتكبّر لما fₜ=0.",
   "",
   "ملهاش دعوة بتجميد hₜ."
  ],
  "models": [
   "2.6",
   "10.6"
  ],
  "ref": "Quiz 2 · Models 2.6, 10.6"
 },
 {
  "id": "QZ2_2_7",
  "l": 47,
  "m": 6,
  "topic": "Best Task for Bi-LSTM",
  "q": "Which task benefits MOST from bidirectional LSTMs?",
  "opts": [
   "Real-time speech recognition",
   "Next-word prediction",
   "Named entity recognition",
   "Online reinforcement learning"
  ],
  "a": 2,
  "why": "تسمية الكيانات (NER) بتكون الجملة كلها قدامنا، وفهم نوع الكلمة بيستفيد جدًا من اللي قبلها واللي بعدها، فـ Bi-LSTM ممتازة ليها!",
  "wrong": [
   "الـ Real-time ملوش مستقبل جاهز.",
   "توقع الكلمة الجاية (autocomplete) ممنوع يشوف المستقبل.",
   "",
   "الـ Online RL بيحصل لحظة بلحظة."
  ],
  "models": [
   "2.7",
   "7.8"
  ],
  "ref": "Quiz 2 · Models 2.7, 7.8"
 },
 {
  "id": "QZ2_2_8",
  "l": 53,
  "m": 7,
  "topic": "What Attention Enables",
  "q": "What does attention allow a decoder to do?",
  "opts": [
   "Weight and use different encoder states when generating each output",
   "Replace all recurrent weights with zeros",
   "Ignore the source sequence",
   "Force every output to use only the final encoder stat"
  ],
  "a": 0,
  "why": "الـ Attention بتسمح للـ Decoder يدي أوزان مختلفة ويستخدم كل حالات الـ Encoder وهو بيولد كل كلمة.",
  "wrong": [
   "",
   "الأوزان بتتعلم بالـ backprop مش أصفار.",
   "العكس، بتربطنا بالمصدر أحسن.",
   "ده وصف النظام القديم بدون Attention."
  ],
  "models": [
   "2.8",
   "8.8"
  ],
  "ref": "Quiz 2 · Models 2.8, 8.8"
 },
 {
  "id": "QZ2_2_9",
  "l": 39,
  "m": 5,
  "topic": "Interpreting Perplexity=4",
  "q": "A model has a perplexity of 4 on a test set. What does this indicate?",
  "opts": [
   "The model assigns an average probability of exactly 0.4 to every token.",
   "Its exponential average negative log-likelihood is 4.",
   "Its vocabulary contains four tokens.",
   "It makes exactly four errors per sentence."
  ],
  "a": 1,
  "why": "قانون الـ Perplexity هو PPL = exp(average NLL)؛ فمعنى PPL = 4 إن exp(متوسط الخسارة) = 4 (كأن الموديل محتار بالتساوي بين 4 اختيارات في كل خطوة).",
  "wrong": [
   "متوسط الاحتمال ساعتها 1/4 = 0.25، مش 0.4!",
   "",
   "الـ PPL ملوش علاقة مباشرة بحجم القاموس الكلي.",
   "ده مش عدد أخطاء في الجملة."
  ],
  "models": [
   "2.9"
  ],
  "ref": "Quiz 2 · Models 2.9"
 },
 {
  "id": "QZ2_2_10",
  "l": 50,
  "m": 7,
  "topic": "Exposure Bias at Inference",
  "q": "A Seq2Seq model is trained with teacher forcing. During inference, it generates an\nincorrect token at timestep t. Why might this error affect later predictions?",
  "opts": [
   "The encoder automatically changes its vocabulary.",
   "The decoder may condition subsequent predictions on its incorrect generated token.",
   "The model permanently loses its learned parameters.",
   "The decoder stops using its recurrent hidden state."
  ],
  "a": 1,
  "why": "وقت الامتحان (Inference) مفيش إجابة نموذجية، فلو الموديل طلع كلمة غلط عند خطوة t، بيدخلها تاني كمدخل للخطوة الجاية فتبني باقي الجملة على غلطة!",
  "wrong": [
   "قاموس الـ Encoder ثابت لا يتغير.",
   "",
   "الأوزان متجمدة في الـ Inference.",
   "الـ Decoder لسه بيستخدم الـ hidden state."
  ],
  "models": [
   "2.10"
  ],
  "ref": "Quiz 2 · Models 2.10"
 },
 {
  "id": "QZ2_2_11",
  "l": 50,
  "m": 7,
  "topic": "Reducing Teacher Forcing Ratio",
  "q": "A researcher decreases the teacher forcing ratio from 1.0 to 0.5 during training. What is the expected\neffect?",
  "opts": [
   "The decoder always receives ground-truth tokens.",
   "The decoder increasingly learns to handle its own generated predictions.",
   "The encoder becomes bidirectional.",
   "The model no longer needs a loss function."
  ],
  "a": 1,
  "why": "لما تقلل نسبة Teacher Forcing من 1.0 لـ 0.5، الموديل بيتدرب نص المرات على توقعاته هو (حتى لو غلطت)، فيتعود يتصرف لو غلط في الامتحان!",
  "wrong": [
   "لما النسبة 1.0 بس بياخد الصح دايمًا.",
   "",
   "مبيغيرش اتجاه الـ Encoder.",
   "لسه فيه Loss function أكيد."
  ],
  "models": [
   "2.11"
  ],
  "ref": "Quiz 2 · Models 2.11"
 },
 {
  "id": "QZ2_2_12",
  "l": 55,
  "m": 7,
  "topic": "Coverage Mechanism",
  "q": "A translation model repeatedly generates the same target word even when the source sentence contains\nseveral different words. The developers suspect that the attention mechanism is repeatedly focusing on\nthe same source positions. Which technique could help address this issue by tracking how much\nattention has already been assigned to source positions?",
  "opts": [
   "Teacher forcing",
   "Gradient clipping",
   "Word tokenization",
   "Coverage mechanism"
  ],
  "a": 3,
  "why": "لو الانتباه معلق على نفس الكلمات وبيكررها، الحل اسمه Coverage mechanism: بيتتبع مجموع الانتباه اللي اتوزع على كل كلمة مصدر لحد دلوقتي عشان يوزع الباقي بعدل.",
  "wrong": [
   "الـ Teacher forcing بيحل مشاكل التدريب مش تكرار كلمات المصدر.",
   "القص بيحل انفجار التدرجات.",
   "التقطيع ملوش علاقة بتكرار الانتباه.",
   ""
  ],
  "models": [
   "2.12"
  ],
  "ref": "Quiz 2 · Models 2.12"
 },
 {
  "id": "QZ2_2_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector from Exp",
  "q": "An attention mechanism calculates the exponentials of three alignment scores as (5, 3, 2). The\ncorresponding encoder hidden states are: h1 = (2, 1), h2 = (0, 4), h3 = (4, 2). What is the resulting context\nvector?",
  "opts": [
   "(2.10, 1.80)",
   "(1.80, 2.10)",
   "(2.00, 2.00)",
   "(1.50, 2.50)"
  ],
  "a": 1,
  "why": "الكلمة السحرية: exponentials معناها الـ exp اتحسب! اجمع 5+3+2=10 -> الأوزان (0.5, 0.3, 0.2). اضرب: 0.5×(2,1) + 0.3×(0,4) + 0.2×(4,2) = (1+0+0.8, 0.5+1.2+0.4) = (1.80, 2.10)!",
  "wrong": [
   "عكست X و Y! الإحداثي الأول 1.80 والتاني 2.10.",
   "",
   "ده متوسط تاني غلط.",
   "حساب غير دقيق."
  ],
  "models": [
   "2.13"
  ],
  "ref": "Quiz 2 · Models 2.13"
 },
 {
  "id": "QZ2_2_14",
  "l": 55,
  "m": 7,
  "topic": "Meaning of Attention Scores",
  "q": "At decoder timestep t, the model calculates attention scores between the current decoder state and all\nencoder hidden states. What do these scores represent?",
  "opts": [
   "The probability of generating each target vocabulary word.",
   "The relevance of each encoder hidden state to the current decoding step.",
   "The frequency of each source word in the training corpus.",
   "The similarity between consecutive decoder outputs."
  ],
  "a": 1,
  "why": "الـ Attention scores هي درجات التوافق/الأهمية اللي بتقيس قد إيه كل حالة في الـ Encoder مرتبطة بخطوة الـ Decoder الحالية.",
  "wrong": [
   "دي مش احتمالات القاموس؛ Softmax القاموس بييجي في آخر خطوة الـ Decoder.",
   "",
   "مش تكرار الكلمة في الداتا.",
   "بنقارن Decoder بـ Encoder."
  ],
  "models": [
   "2.14"
  ],
  "ref": "Quiz 2 · Models 2.14"
 },
 {
  "id": "QZ2_2_15",
  "l": 57,
  "m": 8,
  "topic": "Role of Key Matrix K",
  "q": "In the self-attention mechanism, what is the role of the Key matrix K?",
  "opts": [
   "It represents the information used to match against queries.",
   "It stores the final generated sentence.",
   "It determines the number of attention heads.",
   "It replaces the value matrix."
  ],
  "a": 0,
  "why": "المفتاح (Key K) في التشبيه هو 'اللافتة/العنوان' اللي بيتقارن مع الـ Query عشان نحسب قد إيه الكلمة دي مناسبة للسؤال.",
  "wrong": [
   "",
   "الجملة المتولدة في الآخر خالص.",
   "عدد الرؤوس ده hyperparameter.",
   "الـ Value هي V اللي بتشيل المحتوى."
  ],
  "models": [
   "2.15"
  ],
  "ref": "Quiz 2 · Models 2.15"
 },
 {
  "id": "QZ2_2_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n2   0   1   0   1   3\nQ = 0   1   K = 0   2   V = 2   4\n1   1   1   1   5   1",
  "opts": [
   "[2.89, 2.22]",
   "[3.00, 3.00]",
   "[1.89, 2.22]",
   "[4.00, 2.50]"
  ],
  "a": 0,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [2, 0, 2]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [1.414, 0.000, 1.414]. (3) طبّق Softmax تطلع الأوزان [0.446, 0.108, 0.446]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [2.89, 2.22]!",
  "wrong": [
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "2.16"
  ],
  "ref": "Quiz 2 · Models 2.16"
 },
 {
  "id": "QZ2_2_17",
  "l": 66,
  "m": 8,
  "topic": "Transformer Encoder Only",
  "q": "A company wants to develop a model that receives a complete customer complaint and produces a\ncontextualized representation for every token. It does not need to generate new text. Which architecture\nis the most appropriate according to the lecture?",
  "opts": [
   "Transformer decoder with causal masking only.",
   "Transformer encoder.",
   "Transformer decoder with cross-attention only.",
   "A decoder-only autoregressive language model."
  ],
  "a": 1,
  "why": "طالما عايز تمثيل سياقي (contextualized representation) لكل كلمة في شكوى كاملة ومش محتاج تولّد نص جديد، فـ Transformer Encoder (زي BERT) هو الأنسب!",
  "wrong": [
   "الـ Causal masking بيحرم الكلمة من رؤية اليمين ومعمول للتوليد.",
   "",
   "الـ Decoder لوحده مفيهوش Cross-Attention غير مع Encoder.",
   "الـ Autoregressive ده للتوليد."
  ],
  "models": [
   "2.17"
  ],
  "ref": "Quiz 2 · Models 2.17"
 },
 {
  "id": "QZ2_2_18",
  "l": 61,
  "m": 8,
  "topic": "Removing Cross-Attention",
  "q": "A sequence-to-sequence Transformer contains an encoder and decoder. A student\nremoves the additional attention layer between decoder self-attention and the FFN. What\ncapability is most directly affected?",
  "opts": [
   "The decoder's ability to calculate positional embeddings.",
   "The decoder's ability to use information from the encoder's representations.",
   "The encoder's ability to calculate self-attention scores.",
   "The decoder's ability to calculate its own query, key, and value vectors."
  ],
  "a": 1,
  "why": "الطبقة اللي بين Decoder Self-Attention والـ FFN هي الـ Cross-Attention! لو شلتها، الـ Decoder هيفقد القدرة إنه يبص على تمثيلات الـ Encoder ويترجم منها.",
  "wrong": [
   "الـ Positional embeddings بتتضاف في المدخل تحت.",
   "",
   "الـ Encoder Self-Attention ملوش دعوة بالـ Decoder.",
   "الـ Decoder لسه بيحسب Q, K, V لنفسه في Self-Attention."
  ],
  "models": [
   "2.18"
  ],
  "ref": "Quiz 2 · Models 2.18"
 },
 {
  "id": "QZ2_2_19",
  "l": 57,
  "m": 8,
  "topic": "Self-Attention vs Seq2Seq Attention",
  "q": "Which distinction between self-attention and traditional sequence-to-sequence attention is correct?",
  "opts": [
   "Both mechanisms always derive Q, K, and V from the same encoder hidden state.",
   "Self-attention requires an encoder-decoder architecture, whereas traditional attention does not.",
   "Traditional attention uses only values, whereas self-attention uses only queries and keys.",
   "Traditional attention uses encoder hidden states as keys and values and a decoder hidden state as the query; self-attention derives Q, K, and V from the same input sequence representation."
  ],
  "a": 3,
  "why": "الفرق الجوهري: في Seq2Seq Attention الـ Query من الـ Decoder والـ K/V من الـ Encoder؛ أما في Self-Attention فالتلاتة (Q, K, V) طالعين من نفس الجملة!",
  "wrong": [
   "ده يصف Self-Attention بس (وكمان مش دايمًا من الـ Encoder).",
   "العكس: الـ Cross-Attention هو اللي محتاج Encoder-Decoder.",
   "الاتنين بيستخدموا Q, K, V أو ما يقابلهم.",
   ""
  ],
  "models": [
   "2.19"
  ],
  "ref": "Quiz 2 · Models 2.19"
 },
 {
  "id": "QZ2_2_20",
  "l": 75,
  "m": 10,
  "topic": "Why BERT and GPT Split",
  "q": "The Transformer recap slide asks: do we actually need both halves (encoder and decoder)? Which\nconclusion best matches the BERT/GPT split?",
  "opts": [
   "Understanding-style tasks can run on the encoder alone and generation on the decoder alone, because cross-attention is only essential for sequence-to-sequence mapping.",
   "The encoder is always superior because it sees both directions.",
   "The decoder is superior for every task because it trains on 100% of tokens.",
   "Both halves are mandatory, because removing either one breaks self-attention."
  ],
  "a": 0,
  "why": "مهام الفهم بتكتفي بالـ Encoder لوحده (BERT)، ومهام التوليد بتكتفي بالـ Decoder لوحده (GPT)؛ والـ Cross-Attention محتاجينه بس لما نربط تسلسل بتسلسل تاني (زي الترجمة).",
  "wrong": [
   "",
   "الـ Encoder ميعرفش يولّد نصوص طبيعي.",
   "الـ Decoder بيشوف الشمال بس ومش مناسب لمهام الفهم الثنائي زي BERT.",
   "ثبت عمليًا إن كل نص لوحده عظيم في مجاله."
  ],
  "models": [
   "2.20"
  ],
  "ref": "Quiz 2 · Models 2.20"
 },
 {
  "id": "QZ2_2_21",
  "l": 77,
  "m": 10,
  "topic": "Next Sentence Prediction (NSP)",
  "q": "Which statement about Next Sentence Prediction (NSP) is correct?",
  "opts": [
   "It is trained in a separate stage after MLM is finished.",
   "90% of the pairs are true consecutive sentences.",
   "It is trained jointly with MLM; half the pairs are true next sentences, half are random, and the label is predicted from the [CLS] output.",
   "The prediction is read from the [SEP] output."
  ],
  "a": 2,
  "why": "الـ NSP بيتدرب مع الـ MLM في نفس الوقت: 50% جملتين ورا بعض بجد (IsNext) و50% جملة عشوائية (NotNext)، والتصنيف بيتاخد من توكن [CLS]!",
  "wrong": [
   "بيتدربوا سوا (jointly) مش على مرحلتين.",
   "النسبة 50% و50% مش 90%.",
   "",
   "التصنيف من [CLS] مش [SEP]."
  ],
  "models": [
   "2.21"
  ],
  "ref": "Quiz 2 · Models 2.21"
 },
 {
  "id": "QZ2_3_1",
  "l": 40,
  "m": 6,
  "topic": "RNN Hidden State Meaning",
  "q": "What does the hidden state of an RNN primarily represent?",
  "opts": [
   "The model's current summary of information from the sequence so far",
   "The complete training dataset",
   "The optimizer's learning rate",
   "The target labels for all future steps"
  ],
  "a": 0,
  "why": "الحالة المخفية hₜ هي ملخص الموديل الحالي لكل المعلومات اللي قرأها في التسلسل لحد اللحظة دي.",
  "wrong": [
   "",
   "مبتخزنش كل داتا التدريب.",
   "الـ learning rate ده رقم ثابت/مجدول للـ optimizer.",
   "ملهاش دعوة بتخزين المستقبل."
  ],
  "models": [
   "3.1",
   "11.1"
  ],
  "ref": "Quiz 2 · Models 3.1, 11.1"
 },
 {
  "id": "QZ2_3_2",
  "l": 42,
  "m": 6,
  "topic": "Vanilla RNN Training Issue",
  "q": "Which problem commonly affects vanilla RNNs during training?",
  "opts": [
   "Mode collapse",
   "Overfitting only on short sequences",
   "Vanishing and exploding gradients",
   "High memory consumption during inference"
  ],
  "a": 2,
  "why": "أشهر مشكلتين في تدريب الـ Vanilla RNN بسبب ضرب المشتقات عبر الزمن هما تلاشي التدرّجات أو انفجارها (Vanishing and exploding gradients).",
  "wrong": [
   "الـ Mode collapse ده في الـ GANs.",
   "مش مقتصر على الجمل القصيرة.",
   "",
   "استهلاك الذاكرة في الاستنتاج قليل لأن الحجم ثابت."
  ],
  "models": [
   "3.2",
   "12.2"
  ],
  "ref": "Quiz 2 · Models 3.2, 12.2"
 },
 {
  "id": "QZ2_3_3",
  "l": 41,
  "m": 6,
  "topic": "BPTT Gradient Accumulation",
  "q": "In BPTT, gradients are accumulated:",
  "opts": [
   "Only at the final time step",
   "Across all unrolled time steps",
   "Only at the input layer",
   "Only at the output layer"
  ],
  "a": 1,
  "why": "عشان نفس الأوزان بتتكرر في كل خطوة، فالـ BPTT بيجمع مساهمات التدرّج عبر كل الخطوات الزمنية المفردة (unrolled time steps).",
  "wrong": [
   "لو جمعنا آخر خطوة بس، الكلمات القديمة مش هتتعلّم.",
   "",
   "كل الطبقات والخطوات بتتحدّث.",
   "نفس الغلط."
  ],
  "models": [
   "3.3",
   "8.2"
  ],
  "ref": "Quiz 2 · Models 3.3, 8.2"
 },
 {
  "id": "QZ2_3_4",
  "l": 40,
  "m": 6,
  "topic": "Many-to-Many Architecture",
  "q": "Which mapping best describes a many-to-many RNN architecture?",
  "opts": [
   "A sequence mapped to an output at each time step",
   "One fixed input mapped to one class",
   "A single output mapped to many input sequences",
   "A set of unordered features mapped to one value"
  ],
  "a": 0,
  "why": "Many-to-Many معناها سلسلة مدخلات بتطلع مخرجات متعددة (سواء متزامنة خطوة بخطوة زي Sequence Labeling أو Encoder-Decoder).",
  "wrong": [
   "",
   "ده Many-to-One.",
   "ده Many-to-One (الاختيار C معكوس).",
   "ده Tabular ML مش RNN."
  ],
  "models": [
   "3.4",
   "10.3"
  ],
  "ref": "Quiz 2 · Models 3.4, 10.3"
 },
 {
  "id": "QZ2_3_5",
  "l": 45,
  "m": 6,
  "topic": "LSTM Hidden State Formula",
  "q": "The LSTM hidden state ht is computed as:",
  "opts": [
   "ht = ct",
   "ht = ot ⊙ tanh(ct)",
   "ht = ft ⊙ ct−1",
   "ht = σ(ct)"
  ],
  "a": 1,
  "why": "الحالة المخفية الظاهرة في الـ LSTM بتطلع من تمرير الـ Cell State على tanh وضربها في بوابة الخرج: hₜ = oₜ ⊙ tanh(cₜ).",
  "wrong": [
   "hₜ متفلترة بـ oₜ مش هي cₜ نفسها.",
   "",
   "ده جزء النسيان جوه معادلة cₜ.",
   "مش sigmoid للخلية مباشرة."
  ],
  "models": [
   "3.5",
   "10.5"
  ],
  "ref": "Quiz 2 · Models 3.5, 10.5"
 },
 {
  "id": "QZ2_3_6",
  "l": 45,
  "m": 6,
  "topic": "LSTM Input Gate Role",
  "q": "What is the role of the input gate in LSTM?",
  "opts": [
   "Clears the memory",
   "Scales new candidate information",
   "Normalizes the hidden state",
   "Computes attention scores"
  ],
  "a": 1,
  "why": "بوابة الإدخال (Input gate iₜ) بتشتغل زي الصمام اللي بيحدد قد إيه من المعلومة المرشحة الجديدة (c̃ₜ) يتكتب جوه سير الذاكرة.",
  "wrong": [
   "دي وظيفة Forget gate.",
   "",
   "دي مش Normalization.",
   "الانتباه حاجة تانية."
  ],
  "models": [
   "3.6",
   "11.6"
  ],
  "ref": "Quiz 2 · Models 3.6, 11.6"
 },
 {
  "id": "QZ2_3_7",
  "l": 47,
  "m": 6,
  "topic": "Why Bidirectional RNNs Help",
  "q": "Bidirectional RNNs are useful because they:",
  "opts": [
   "Reduce model size",
   "Process sequences in both directions",
   "Avoid vanishing gradients",
   "Require no labeled data"
  ],
  "a": 1,
  "why": "الـ Bi-RNN بتقرا الجملة من الشمال لليمين ومن اليمين للشمال فبتستفيد من السياق اللي قبل الكلمة واللي بعدها في نفس الوقت.",
  "wrong": [
   "الـ Bi-RNN بتضاعف الحجم مش بتقلله.",
   "",
   "لسه بتستخدم RNN/LSTM فالتلاشي مش بيتمنع تلقائيًا.",
   "محتاجة بيانات مصنفة للتدريب الموجه عادي."
  ],
  "models": [
   "3.7",
   "9.7"
  ],
  "ref": "Quiz 2 · Models 3.7, 9.7"
 },
 {
  "id": "QZ2_3_8",
  "l": 50,
  "m": 7,
  "topic": "Teacher Forcing Meaning",
  "q": "Teacher forcing refers to:",
  "opts": [
   "Freezing model weights",
   "Feeding ground-truth outputs during training",
   "Using attention mechanisms",
   "Regularizing recurrent weights"
  ],
  "a": 1,
  "why": "الـ Teacher forcing معناه وقت التدريب بندي للـ Decoder الكلمة الصح الحقيقية من الداتا (ground-truth) كمدخل للخطوة الجاية بدل ما نسيبه يبني على تخمينه.",
  "wrong": [
   "الأوزان بتتحدّث عادي بالـ backprop.",
   "",
   "الـ Attention آلية منفصلة.",
   "مش Regularization."
  ],
  "models": [
   "3.8",
   "10.8"
  ],
  "ref": "Quiz 2 · Models 3.8, 10.8"
 },
 {
  "id": "QZ2_3_9",
  "l": 49,
  "m": 7,
  "topic": "Prediction Steps Including EOS",
  "q": "A Seq2Seq model receives an input sequence of 15 tokens and generates an output sequence of 9\ntokens followed by EOS. How many prediction steps are required if EOS is predicted explicitly?",
  "opts": [
   "9",
   "15",
   "24",
   "10"
  ],
  "a": 3,
  "why": "هنا ركّز: الـ Decoder بيولّد 9 كلمات هدف + رمز نهاية <EOS> في الآخر! يبقى محتاج 9 + 1 = 10 خطوات تنبؤ.",
  "wrong": [
   "نسيت خطوة التنبؤ بـ EOS!",
   "15 ده طول المدخل، مش خطوات الـ Decoder.",
   "جمعت المدخل والمخرج غلط.",
   ""
  ],
  "models": [
   "3.9"
  ],
  "ref": "Quiz 2 · Models 3.9"
 },
 {
  "id": "QZ2_3_10",
  "l": 50,
  "m": 7,
  "topic": "Scheduled Sampling",
  "q": "A Seq2Seq model generates a sequence with a high training accuracy but frequently\nproduces repetitive outputs during inference. Which approach could help address the\ndiscrepancy between training and inference?",
  "opts": [
   "Increase the number of padding tokens.",
   "Use scheduled sampling during training.",
   "Remove the decoder's hidden state.",
   "Replace the softmax layer with an embedding layer."
  ],
  "a": 1,
  "why": "لما التدريب عالي بس الاستنتاج فيه تكرار، ده بسبب الفجوة بين Teacher Forcing والتوليد الحر (Exposure Bias). الحل هو Scheduled Sampling: نخلط بالتدريج بين الكلمة الصح وتوقع الموديل وقت التدريب!",
  "wrong": [
   "الـ Padding ملوش علاقة بالتكرار.",
   "",
   "حذف الـ hidden state يدمّر الـ Decoder.",
   "تبديل Softmax بـ Embedding ملوش معنى."
  ],
  "models": [
   "3.10"
  ],
  "ref": "Quiz 2 · Models 3.10"
 },
 {
  "id": "QZ2_3_11",
  "l": 45,
  "m": 6,
  "topic": "Fixing Long Seq2Seq Vanishing",
  "q": "A Seq2Seq model performs well on short sequences but fails on long sequences due to vanishing\ngradients. Which architectural modification can help preserve information over longer temporal\ndependencies?",
  "opts": [
   "Replace LSTM with a simple linear layer.",
   "Use LSTM or GRU recurrent units.",
   "Remove the recurrent connections.",
   "Reduce the output vocabulary to one token."
  ],
  "a": 1,
  "why": "لو الـ RNN العادي بيفشل في الجمل الطويلة بسبب تلاشي التدرّجات، التعديل المباشر نبدّله بـ LSTM أو GRU عشان عندهم بوابات تحفظ الذاكرة.",
  "wrong": [
   "الـ Linear layer هتمسح التسلسل كله.",
   "",
   "إلغاء الوصلات المتكررة يلغي الفهم الزمني.",
   "تقليص القاموس لكلمة واحدة يبوظ الموديل."
  ],
  "models": [
   "3.11"
  ],
  "ref": "Quiz 2 · Models 3.11"
 },
 {
  "id": "QZ2_3_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector 2-State Calc",
  "q": "Given encoder hidden states h1 = [2, 1], h2 = [4, 3] and attention weights α1 = 0.25, α2 = 0.75, calculate the\ncontext vector.",
  "opts": [
   "[3.5, 2.5]",
   "[3.0, 2.0]",
   "[4.0, 3.0]",
   "[2.5, 1.5]"
  ],
  "a": 0,
  "why": "0.25×[2,1] + 0.75×[4,3] = [0.5+3.0, 0.25+2.25] = [3.5, 2.5].",
  "wrong": [
   "",
   "حساب خاطئ.",
   "ده h₂ لوحده.",
   "ده قريب من h₁."
  ],
  "models": [
   "3.13"
  ],
  "ref": "Quiz 2 · Models 3.13"
 },
 {
  "id": "QZ2_3_14",
  "l": 53,
  "m": 7,
  "topic": "Additive Attention Formula",
  "q": "In additive attention, which expression best describes the attention score?",
  "opts": [
   "vT tanh(Wsst + Whhi)",
   "st + hi only",
   "softmax(Wsv)",
   "st / hi"
  ],
  "a": 0,
  "why": "الـ Additive Attention (Bahdanau) بتجمع إسقاط الـ decoder والـ encoder جوه tanh وتضربهم في متجه أوزان: vᵀ tanh(Wₛ sₜ + Wₕ hᵢ).",
  "wrong": [
   "",
   "جمع مباشر من غير أوزان ولا tanh مبيتعلمش.",
   "Softmax بتطبق على كل الـ scores بعدين.",
   "القسمة دي مش معادلة انتباه."
  ],
  "models": [
   "3.14"
  ],
  "ref": "Quiz 2 · Models 3.14"
 },
 {
  "id": "QZ2_3_15",
  "l": 57,
  "m": 8,
  "topic": "Value Matrix V Role",
  "q": "What is the role of the Value matrix V?",
  "opts": [
   "It contains the information that is aggregated using attention weights.",
   "It determines the vocabulary size.",
   "It calculates the positional encoding.",
   "It produces the softmax denominator only."
  ],
  "a": 0,
  "why": "مصفوفة القيم (Value V) هي اللي شايلة المحتوى/المعلومات الفعلية اللي بتتجمع بأوزان الانتباه عشان تطلع التمثيل السياقي الجديد.",
  "wrong": [
   "",
   "حجم القاموس بيتحدد من الـ Tokenizer.",
   "ده شغل Positional Encoding.",
   "مقام Softmax بيتحسب من درجات QKᵀ."
  ],
  "models": [
   "3.15"
  ],
  "ref": "Quiz 2 · Models 3.15"
 },
 {
  "id": "QZ2_3_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n1   2   1   0   2   0\nQ = 2   1   K = 0   1   V = 0   2\n1   0   1   1   4   4",
  "opts": [
   "[1.58, 2.00]",
   "[2.58, 2.87]",
   "[3.00, 3.00]",
   "[2.00, 2.58]"
  ],
  "a": 1,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [1, 2, 3]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [0.707, 1.414, 2.121]. (3) طبّق Softmax تطلع الأوزان [0.140, 0.284, 0.576]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [2.58, 2.87]!",
  "wrong": [
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "3.16"
  ],
  "ref": "Quiz 2 · Models 3.16"
 },
 {
  "id": "QZ2_3_17",
  "l": 64,
  "m": 8,
  "topic": "Residual Connection Equation",
  "q": "Suppose a Transformer layer receives input X(i-1) and produces a transformation Layer(X(i-1)). Which\nexpression correctly represents the residual connection described in the lecture?",
  "opts": [
   "X(i) = X(i-1) + Layer(X(i-1))",
   "X(i) = Layer(X(i-1)) - X(i-1)",
   "X(i) = Layer(X(i-1)) / X(i-1)",
   "X(i) = Softmax(Layer(X(i-1)))"
  ],
  "a": 0,
  "why": "الوصلة التخطية (Residual / Skip connection) بتجمع المدخل الأصلي على مخرج الطبقة: X^(i) = X^(i-1) + Layer(X^(i-1)) عشان التدرجات تعدي بسهولة.",
  "wrong": [
   "",
   "الـ Residual جمع مش طرح.",
   "مفيش قسمة على المدخل.",
   "Softmax بتحول لاحتمالات مش Residual."
  ],
  "models": [
   "3.17"
  ],
  "ref": "Quiz 2 · Models 3.17"
 },
 {
  "id": "QZ2_3_18",
  "l": 58,
  "m": 8,
  "topic": "Multiply Weights by V not X",
  "q": "A student implements self-attention using the following operations:\n1. Calculate Q, K, and V.\n2. Calculate the dot product between Q and K.\n3. Apply softmax.\n4. Multiply the resulting attention weights by the original input embeddings X.\nThe implementation produces unexpected results. What is the most important conceptual mistake?",
  "opts": [
   "Softmax should be applied before calculating the dot product.",
   "The query vectors should be multiplied by the value vectors instead of the key vectors.",
   "The attention weights should be applied to the value vectors V, not directly to the original input embeddings X.",
   "The key vectors should be normalized using layer normalization before calculating attention."
  ],
  "a": 2,
  "why": "الغلطة القاتلة إن الطالب ضرب أوزان الانتباه في X الخام بدل مصفوفة القيم المتعلّمة V! الأوزان لازم تتضرب في V = X W_V.",
  "wrong": [
   "الـ Softmax لازم ييجي بعد حساب درجات التشابه QKᵀ.",
   "الضرب القياسي بين Q و K صح مش V.",
   "",
   "الخطأ مش في LayerNorm على K."
  ],
  "models": [
   "3.18"
  ],
  "ref": "Quiz 2 · Models 3.18"
 },
 {
  "id": "QZ2_3_19",
  "l": 78,
  "m": 10,
  "topic": "ELECTRA vs MLM",
  "q": "Which limitation of MLM does ELECTRA directly address?",
  "opts": [
   "The 512-token position limit.",
   "The 30K WordPiece vocabulary.",
   "The lack of a decoder.",
   "Only about 15% of tokens produce a learning signal per batch, while ELECTRA's discriminator learns from 100% of tokens."
  ],
  "a": 3,
  "why": "عيب MLM إن 15% بس من الكلمات بتتعلّم في كل batch؛ أما ELECTRA فبتدرّب Discriminator يكشف الكلمة المتبدلة من الأصلية على 100% من كلمات الجملة!",
  "wrong": [
   "الـ 512 توكن دي خاصية Position Embeddings.",
   "القاموس 30K WordPiece لسه زي ما هو.",
   "ELECTRA برضه Encoder-only من غير Decoder.",
   ""
  ],
  "models": [
   "3.19"
  ],
  "ref": "Quiz 2 · Models 3.19"
 },
 {
  "id": "QZ2_3_20",
  "l": 79,
  "m": 10,
  "topic": "BERT NER Head",
  "q": "A hospital team wants to tag drug names and diseases in clinical notes. An engineer plans to fine-tune\nBERT by taking only the final [CLS] vector and adding one linear classifier. What is the best critique?",
  "opts": [
   "Nothing is wrong, since [CLS] attends to all tokens.",
   "NER needs a label per token, so the linear head should be applied to every token's output, not to a single sequence summary.",
   "They should replace WordPiece with character tokens first.",
   "They should add a decoder so tags can be generated."
  ],
  "a": 1,
  "why": "مهمة استخراج الكيانات (NER) محتاجة تصنيف لكل كلمة لوحدها (اسم دواء، مرض، أو O)، فبنحط Linear head فوق كل توكن، مش فوق [CLS] بس!",
  "wrong": [
   "[CLS] بيلخّص الجملة كلها لتصنيف الجملة (زي Sentiment) مش لوسم كل كلمة.",
   "",
   "WordPiece شغال ممتاز مع NER.",
   "الوسم أسهل وأدق بالـ Encoder مش محتاج Decoder."
  ],
  "models": [
   "3.20"
  ],
  "ref": "Quiz 2 · Models 3.20"
 },
 {
  "id": "QZ2_3_21",
  "l": 76,
  "m": 10,
  "topic": "Why 80-10-10 in BERT MLM",
  "q": "What is the main reason for the 80-10-10 strategy (80% [MASK], 10% random word, 10% unchanged)?",
  "opts": [
   "To enlarge the vocabulary with random words.",
   "To reduce the number of parameters in the output layer.",
   "To reduce the mismatch caused by [MASK] never appearing at fine-tuning time, and to force the model to keep good representations for every input token.",
   "To balance positive and negative pairs for NSP."
  ],
  "a": 2,
  "why": "تلات أسباب لـ 80-10-10: توكن [MASK] مش هيظهر أبدًا وقت الـ fine-tuning، فحطينا 10% عشوائي و10% زي ما هما عشان الموديل ميعتمدش على [MASK] بس ويطلع تمثيل كويس لكل كلمة!",
  "wrong": [
   "دي ملهاش دعوة بتوسيع القاموس.",
   "عدد البارامترات ثابت.",
   "",
   "دي تخص MLM مش NSP."
  ],
  "models": [
   "3.21"
  ],
  "ref": "Quiz 2 · Models 3.21"
 },
 {
  "id": "QZ2_4_1",
  "l": 40,
  "m": 6,
  "topic": "Final RNN Summary State",
  "q": "For a sequence x1, x2, ..., xT which hidden state is used to summarize the sequence at the final step in a\nstandard RNN?",
  "opts": [
   "h1",
   "h2 only",
   "hT",
   "The average of all inputs, necessarily"
  ],
  "a": 2,
  "why": "في الـ RNN العادي بعد قراءة x₁, x₂, ..., x_T، آخر حالة مخفية h_T هي اللي لمت ملخص الجملة كلها لحد الآخر.",
  "wrong": [
   "h₁ شافت أول كلمة بس.",
   "h₂ شافت أول كلمتين بس.",
   "",
   "الـ RNN بتمرر حₜ مش متوسط حسابي."
  ],
  "models": [
   "4.1",
   "12.1"
  ],
  "ref": "Quiz 2 · Models 4.1, 12.1"
 },
 {
  "id": "QZ2_4_2",
  "l": 41,
  "m": 6,
  "topic": "Unrolling RNN Through Time",
  "q": "What is the purpose of unrolling an RNN through time during training?",
  "opts": [
   "To represent recurrent computation as a sequence of connected operations",
   "To remove recurrent connections",
   "To convert the model into a CNN",
   "To avoid computing gradient"
  ],
  "a": 0,
  "why": "فرد الـ RNN عبر الزمن (Unrolling) معناه نحول الحلقة الدائرية لسلسلة عمليات متصلة خطوة ورا التانية عشان نقدر نطبق Backpropagation بسهولة.",
  "wrong": [
   "",
   "الـ Recurrent connections لسه موجودة ومش بتتشال.",
   "مبيحولهاش لـ CNN.",
   "الهدف كله هو حساب الـ gradients أصلاً!"
  ],
  "models": [
   "4.2",
   "11.2"
  ],
  "ref": "Quiz 2 · Models 4.2, 11.2"
 },
 {
  "id": "QZ2_4_3",
  "l": 40,
  "m": 6,
  "topic": "RNN Parallelism Drawback",
  "q": "What is a key drawback of RNNs compared to Transformers?",
  "opts": [
   "Poor performance on images",
   "Sequential computation limits parallelism",
   "High memory usage",
   "Need for labeled data"
  ],
  "a": 1,
  "why": "عيب الـ RNN القاتل قدام الـ Transformer إن كل خطوة t مستنية hₜ₋₁، فالحساب متسلسل (sequential) وبيمنع التوازي (parallelism) على الـ GPU.",
  "wrong": [
   "الـ CNN للصور، والـ RNN للتسلسلات.",
   "",
   "حجم ذاكرة الـ RNN ثابت، المشكلة في التسلسل الزمني.",
   "البيانات المصنفة مطلوبة لأي تدريب موجه."
  ],
  "models": [
   "4.3",
   "11.3"
  ],
  "ref": "Quiz 2 · Models 4.3, 11.3"
 },
 {
  "id": "QZ2_4_4",
  "l": 40,
  "m": 6,
  "topic": "RNN Most Suitable Task",
  "q": "Which task is MOST suitable for RNNs?",
  "opts": [
   "Image classification",
   "Object detection",
   "Time-series forecasting",
   "Static tabular regression"
  ],
  "a": 2,
  "why": "الـ RNN معمول للبيانات المتسلسلة عبر الزمن زي التنبؤ بالسلاسل الزمنية (Time-series forecasting) والنصوص!",
  "wrong": [
   "تصنيف الصور شغلة CNN / ViT.",
   "كشف الأجسام شغلة CNN.",
   "",
   "البيانات الجدولية الثابتة ملهاش ترتيب زمني."
  ],
  "models": [
   "4.4",
   "11.4"
  ],
  "ref": "Quiz 2 · Models 4.4, 11.4"
 },
 {
  "id": "QZ2_4_5",
  "l": 45,
  "m": 6,
  "topic": "LSTM Main Purpose",
  "q": "The main purpose of LSTM cells is to:",
  "opts": [
   "Reduce the number of parameters",
   "Increase inference speed",
   "Handle long-term dependencies",
   "Eliminate backpropagation"
  ],
  "a": 2,
  "why": "الهدف الأساسي من اختراع الـ LSTM هو معالجة التبعيات طويلة المدى (long-term dependencies) والتغلب على تلاشي التدرّج.",
  "wrong": [
   "الـ LSTM فيه 4 أضعاف بارامترات الـ RNN!",
   "أبطأ حسابيًا من الـ RNN البسيط.",
   "",
   "لسه بيتدرب بـ BPTT."
  ],
  "models": [
   "4.5",
   "12.4"
  ],
  "ref": "Quiz 2 · Models 4.5, 12.4"
 },
 {
  "id": "QZ2_4_6",
  "l": 45,
  "m": 6,
  "topic": "Forget Gate Always 1",
  "q": "What happens if the forget gate is always set to 1?",
  "opts": [
   "Memory is always erased",
   "Cell state grows uncontrollably",
   "No previous information is lost",
   "Output gate is disabled"
  ],
  "a": 2,
  "why": "لو بوابة النسيان دايمًا fₜ = 1، فالضرب 1 × cₜ₋₁ معناه الذاكرة القديمة بتعدي كاملة ومبتتنساش!",
  "wrong": [
   "النسيان بيحصل لما fₜ = 0.",
   "المعلومة بتحتفظ بيها؛ لو مفيش إضافات كبيرة مش شرط تنفجر، الأهم إنها بتحفظ القديم للأبد.",
   "",
   "بوابة الخرج مستقلة عن fₜ."
  ],
  "models": [
   "4.6",
   "9.6"
  ],
  "ref": "Quiz 2 · Models 4.6, 9.6"
 },
 {
  "id": "QZ2_4_7",
  "l": 47,
  "m": 6,
  "topic": "Bi-RNN Offline Advantage",
  "q": "What is a practical advantage ofa bidirectional RNN in offline sequence labeling?",
  "opts": [
   "It can use both preceding and following context",
   "It requires only the first token",
   "It guarantees zero training error",
   "It processes every token without any recurrence"
  ],
  "a": 0,
  "why": "في المهام اللي الجملة كلها متاحة فيها مسبقًا (offline sequence labeling)، الـ Bi-RNN بيشوف الكلمات اللي قبل واللي بعد فيفهم المعنى أدق!",
  "wrong": [
   "",
   "بيقرأ الجملة كلها مش أول كلمة بس.",
   "مفيش حاجة بتضمن zero error.",
   "هو لسه RNN مبيشتغلش بدون تكرار."
  ],
  "models": [
   "4.7",
   "10.7"
  ],
  "ref": "Quiz 2 · Models 4.7, 10.7"
 },
 {
  "id": "QZ2_4_8",
  "l": 53,
  "m": 7,
  "topic": "Additive Attention Pre-Softmax",
  "q": "In additive attention, what is typically computed before applying softmax?",
  "opts": [
   "A compatibility score between a decoder state and each encoder state",
   "The final vocabulary index",
   "The average sequence length",
   "The gradient clipping threshold"
  ],
  "a": 0,
  "why": "قبل تطبيق Softmax في الـ Additive Attention، بنحسب درجة التوافق (compatibility score) بين حالة الـ Decoder الحالية وكل حالة من حالات الـ Encoder.",
  "wrong": [
   "",
   "فهرس القاموس بيطلع في آخر خطوة في الـ Decoder.",
   "ملوش دعوة بمتوسط طول الجملة.",
   "القص بيحصل وقت الـ backward pass في التدريب."
  ],
  "models": [
   "4.8",
   "11.8"
  ],
  "ref": "Quiz 2 · Models 4.8, 11.8"
 },
 {
  "id": "QZ2_4_9",
  "l": 84,
  "m": 2,
  "topic": "Overfitting Diagnosis",
  "q": "During training, a model's loss decreases significantly, but its validation performance\ndeteriorates. Which explanation is most plausible?",
  "opts": [
   "The encoder has learned too many languages.",
   "The model is overfitting the training data.",
   "Teacher forcing has eliminated all training errors.",
   "The vocabulary is necessarily too small."
  ],
  "a": 1,
  "why": "لما خسارة التدريب تنزل جدًا بس أداء الـ validation يسوء، دي علامة الـ Overfitting الكلاسيكية: الموديل حفظ أمثلة التدريب بدل ما يعمّم!",
  "wrong": [
   "تعدد اللغات ملوش علاقة بانهيار الـ validation لوحده.",
   "",
   "الـ Teacher forcing بيساعد التدريب مش سبب فشل التعميم التلقائي هنا.",
   "لو القاموس صغير أوي مش شرط يعطي loss تدريب قليل جدًا."
  ],
  "models": [
   "4.9"
  ],
  "ref": "Quiz 2 · Models 4.9"
 },
 {
  "id": "QZ2_4_10",
  "l": 53,
  "m": 7,
  "topic": "Chatbot Forgetting Early Requests",
  "q": "A company builds a chatbot using a basic Seq2Seq architecture. Users often submit long messages\ncontaining multiple requests. The chatbot responds to only the last part of the message. Which\nmodification is most likely to improve its ability to access relevant information from different input\npositions?",
  "opts": [
   "Increase the output vocabulary.",
   "Introduce an attention mechanism.",
   "Remove recurrent connections.",
   "Replace the encoder with a one-hot representation."
  ],
  "a": 1,
  "why": "لما الشات بوت يرد على آخر حتة في الرسالة الطويلة بس، ده عشان آخر حالة في الـ Encoder نسيّت البداية (عنق الزجاجة). الحل إدخال Attention!",
  "wrong": [
   "توسيع القاموس مش هيحل نسيان البداية.",
   "",
   "إلغاء التكرار هيدمّر الذاكرة.",
   "الـ One-hot أسوأ بمراحل."
  ],
  "models": [
   "4.10"
  ],
  "ref": "Quiz 2 · Models 4.10"
 },
 {
  "id": "QZ2_4_11",
  "l": 49,
  "m": 7,
  "topic": "Role of EOS Token",
  "q": "A Seq2Seq model is trained on pairs of sentences where the target sequence contains a SOS token at\nthe beginning and EOS at the end. What is the role of EOS?",
  "opts": [
   "It identifies the beginning of the source sequence.",
   "It signals the end of the generated target sequence.",
   "It replaces the target embedding.",
   "It determines the encoder's hidden dimension."
  ],
  "a": 1,
  "why": "توكن النهاية <EOS> بيقول للـ Decoder: 'بس، الجملة خلصت هنا، وقف توليد!'",
  "wrong": [
   "توكين البداية اسمه SOS/BOS.",
   "",
   "الـ EOS نفسه ليه embedding ومش بيبدل حاجة.",
   "حجم الحالة بيتحدد في الكود (hidden_dim)."
  ],
  "models": [
   "4.11"
  ],
  "ref": "Quiz 2 · Models 4.11"
 },
 {
  "id": "QZ2_4_12",
  "l": 55,
  "m": 7,
  "topic": "Attention Disambiguating Bank",
  "q": "A model translates a sentence containing the word \"bank\" in a financial context. The attention\nmechanism focuses on surrounding words such as \"money\" and \"account\" while generating its\ntranslation. What is the likely benefit?",
  "opts": [
   "It helps the decoder access contextual information that can support the correct interpretation.",
   "It changes the dictionary definition of the word.",
   "It forces the model to select the most frequent meaning.",
   "It removes ambiguity from every possible sentence."
  ],
  "a": 0,
  "why": "لما الـ Attention يركز على 'money' و'account' وهو بيترجم 'bank'، بيدي للـ Decoder سياق واضح يخليه يختار معنى 'بنك مالي' مش ضفة نهر.",
  "wrong": [
   "",
   "معاني القاموس مبتتغيرش.",
   "العكس، بيختار المعنى السياقي الصح مش الأشهر وخلاص.",
   "مبيمنعش الغموض في 100% من كل جمل الكون، لكنه بيساعد."
  ],
  "models": [
   "4.12"
  ],
  "ref": "Quiz 2 · Models 4.12"
 },
 {
  "id": "QZ2_4_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector 3-State",
  "q": "An attention mechanism has weights [0.7, 0.2, 0.1]. If the corresponding encoder representations are [1,\n2], [3, 0], and [0, 4], what is the context vector?",
  "opts": [
   "[1.3, 1.8]",
   "[1.2, 2.0]",
   "[2.0, 1.3]",
   "[1.5, 1.5]"
  ],
  "a": 0,
  "why": "0.7×[1,2] + 0.2×[3,0] + 0.1×[0,4] = [0.7+0.6+0, 1.4+0+0.4] = [1.3, 1.8].",
  "wrong": [
   "",
   "غلط في الجمع.",
   "عكست الإحداثيات.",
   "حسبت متوسط تقريبًا غلط."
  ],
  "models": [
   "4.13"
  ],
  "ref": "Quiz 2 · Models 4.13"
 },
 {
  "id": "QZ2_4_14",
  "l": 54,
  "m": 7,
  "topic": "General Luong Attention",
  "q": "A model uses general Luong attention. Which expression is most appropriate?",
  "opts": [
   "stT Wa hi",
   "st + hi",
   "softmax(st)",
   "Wa(st − hi) without a scoring operation"
  ],
  "a": 0,
  "why": "انتباه Luong العام (Multiplicative/General) معادلته فيها مصفوفة أوزان في النص: sₜᵀ Wₐ hᵢ.",
  "wrong": [
   "",
   "الجمع المباشر من غير أوزان مش Luong.",
   "الـ Softmax بييجي بعد حساب الدرجات مش جواها لوحدها.",
   "الطرح هنا مش معادلة Luong."
  ],
  "models": [
   "4.14"
  ],
  "ref": "Quiz 2 · Models 4.14"
 },
 {
  "id": "QZ2_4_15",
  "l": 58,
  "m": 8,
  "topic": "Why Divide by sqrt(dk)",
  "q": "Why is the dot product divided by √dk in scaled dot-product attention?",
  "opts": [
   "To prevent dot-product magnitudes from becoming too large and causing softmax saturation.",
   "To increase the vocabulary size.",
   "To eliminate the need for trainable projections.",
   "To guarantee that every attention weight is equal."
  ],
  "a": 0,
  "why": "بنقسم على √dₖ عشان لما البُعد يكبر الضرب القياسي بيكبر أوي ويزق الـ Softmax لمناطق التشبّع فالمشتقة تموت (softmax saturation)!",
  "wrong": [
   "",
   "حجم القاموس ثابت ملوش دعوة.",
   "مصفوفات W_Q, W_K, W_V لسه موجودة وبتتدرب.",
   "القسمة مبتساويش الأوزان ببعض."
  ],
  "models": [
   "4.15"
  ],
  "ref": "Quiz 2 · Models 4.15"
 },
 {
  "id": "QZ2_4_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n0   1   1   0   3   1\nQ = 1   1   K = 0   1   V = 1   3\n2   0   1   1   2   2",
  "opts": [
   "[1.80, 2.20]",
   "[2.20, 1.80]",
   "[2.50, 2.50]",
   "[1.50, 2.00]"
  ],
  "a": 0,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [0, 1, 1]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [0.000, 0.707, 0.707]. (3) طبّق Softmax تطلع الأوزان [0.198, 0.401, 0.401]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [1.80, 2.20]!",
  "wrong": [
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "4.16"
  ],
  "ref": "Quiz 2 · Models 4.16"
 },
 {
  "id": "QZ2_4_17",
  "l": 62,
  "m": 8,
  "topic": "Learned vs Sinusoidal PE",
  "q": "Which statement correctly distinguishes learned positional embeddings from sinusoidal\npositional encodings?",
  "opts": [
   "Both methods are necessarily learned through backpropagation.",
   "Sinusoidal encodings are calculated using softmax, while learned embeddings use dot products.",
   "Learned positional embeddings are updated during training, while sinusoidal encodings use fixed mathematical functions.",
   "Learned positional embeddings can represent token meaning, whereas sinusoidal encodings represent only token identity."
  ],
  "a": 2,
  "why": "الـ Learned positional embeddings جدول بيتعلّم ويتحدّث أثناء التدريب (زي BERT)، أما الـ Sinusoidal فدي دوال رياضية ثابتة (sin وcos) مش بتتدرب!",
  "wrong": [
   "الـ Sinusoidal ثابتة ومش بتتدرب.",
   "ملهاش دعوة لا بـ Softmax ولا بـ Dot product.",
   "",
   "الاتنين بيمثلوا الموقع (position) مش معنى الكلمة."
  ],
  "models": [
   "4.17"
  ],
  "ref": "Quiz 2 · Models 4.17"
 },
 {
  "id": "QZ2_4_18",
  "l": 75,
  "m": 10,
  "topic": "BERT vs GPT Assignment",
  "q": "A product needs (i) to classify incoming support tickets by urgency and (ii) to draft a reply to each ticket.\nWhich assignment of models is most consistent with the lecture?",
  "opts": [
   "A fine-tuned BERT-style encoder for (i) and a GPT-style decoder for (ii).",
   "BERT for both, since drafting is just masked prediction.",
   "GPT for (i) only, because encoders cannot classify.",
   "A GPT-style decoder for (i) and BERT for (ii)."
  ],
  "a": 0,
  "why": "تصنيف التذاكر (فهم الجملة كلها) ← BERT Encoder-Only؛ كتابة رد جديد (توليد نص) ← GPT Decoder-Only!",
  "wrong": [
   "",
   "BERT مش معمول للتوليد.",
   "الـ Encoder يقدر يصنّف ممتاز وGPT للتوليد.",
   "عكست الاتنين!"
  ],
  "models": [
   "4.18"
  ],
  "ref": "Quiz 2 · Models 4.18"
 },
 {
  "id": "QZ2_4_19",
  "l": 58,
  "m": 8,
  "topic": "Scaling S=[92,124,22,8] with dk=64",
  "q": "A Transformer calculates attention scores for a particular query: S = [92, 124, 22, 8]. The key dimension\nis 64, and scaled dot-product attention is used. Which statement correctly describes the scaling\noperation?",
  "opts": [
   "Divide every score by 64 to make the attention probabilities sum to one.",
   "Divide every score by 8 to reduce the magnitude of dot products before applying softmax.",
   "Multiply every score by 8 to increase the distinction between tokens.",
   "Apply softmax first, then divide the probabilities by 8."
  ],
  "a": 1,
  "why": "القانون بيقسم على √dₖ مش dₖ! بما إن dₖ = 64، يبقى √64 = 8. تقسم كل درجة على 8 قبل تطبيق Softmax!",
  "wrong": [
   "دي مصيدة القسمة على dₖ (64) بدل جذرها!",
   "",
   "الضرب في 8 يضاعف الانفجار والمشكلة!",
   "التقسيم بيتعمل قبل Softmax مش بعدها."
  ],
  "models": [
   "4.19"
  ],
  "ref": "Quiz 2 · Models 4.19"
 },
 {
  "id": "QZ2_4_20",
  "l": 58,
  "m": 8,
  "topic": "No Trainable Params in Dot-Product",
  "q": "An engineer claims that scaled dot-product attention itself contains trainable parameters because it\ncalculates QKT and applies softmax. Which statement is correct according to the lecture?",
  "opts": [
   "Softmax learns a separate weight matrix for every token.",
   "The attention scores are directly learned as model parameters.",
   "The scaling factor is trained independently for every sequence position.",
   "The dot-product attention operation itself has no trainable parameters; trainable linear projections produce Q, K, and V."
  ],
  "a": 3,
  "why": "بلوك Scaled Dot-Product Attention نفسه (QKᵀ/√dₖ ثم Softmax ثم ×V) مفهوش أي بارامترات بتتدرب! البارامترات كلها جوه طبقات الـ Linear اللي بتطلع Q و K و V.",
  "wrong": [
   "الـ Softmax دالة رياضية ثابتة ملهاش أوزان.",
   "الدرجات ناتج حسابي مش أوزان.",
   "√dₖ ثابت معروف مسبقًا.",
   ""
  ],
  "models": [
   "4.20"
  ],
  "ref": "Quiz 2 · Models 4.20"
 },
 {
  "id": "QZ2_4_21",
  "l": 79,
  "m": 10,
  "topic": "Can BERT Generate Text via [MASK]?",
  "q": "A colleague claims: BERT can generate text if we append [MASK], predict it, append the answer, and\nrepeat. Evaluate this claim.",
  "opts": [
   "Correct: this is exactly how BERT was pre-trained.",
   "Correct: it is equivalent to GPT's causal masking.",
   "Incorrect: BERT cannot output tokens at all.",
   "Technically possible as a workaround, but poorly suited: BERT was never trained for left-to-right continuation, each step needs a fresh full pass, and the lecture states it excels at reading, not writing."
  ],
  "a": 3,
  "why": "ممكن كحيلة متعبة نظريًا، لكنه سيء جدًا لأن BERT متدربش على التوليد من الشمال لليمين وكل كلمة جديدة هتحتاج تمريرة كاملة للجملة من الأول؛ دوره القراءة والفهم مش الكتابة.",
  "wrong": [
   "BERT متدرب بـ MLM على 15% عشوائي مش توليد متسلسل.",
   "الـ Causal masking في GPT مختلف تمامًا.",
   "يقدر يتنبأ بتوكن مكان [MASK] تقنيًا، بس ده مش توليد طبيعي.",
   ""
  ],
  "models": [
   "4.21"
  ],
  "ref": "Quiz 2 · Models 4.21"
 },
 {
  "id": "QZ2_5_1",
  "l": 40,
  "m": 6,
  "topic": "RNN Weight Sharing",
  "q": "In a standard RNN, the same recurrent weight matrix is typically:",
  "opts": [
   "Reinitialized at every time step",
   "Shared across all time steps",
   "Different for each sequence position",
   "Updated only during inference"
  ],
  "a": 1,
  "why": "في الـ RNN القياسي، نفس مصفوفة الأوزان المتكررة Wₕ بتتشارك عبر كل الخطوات الزمنية (Shared across all time steps).",
  "wrong": [
   "إعادة تهيئتها تمسح التعلّم.",
   "",
   "لو اختلفت لكل موقع يبقى مفيش weight sharing ولا قبول أطوال متغيرة.",
   "بتتحدّث وقت التدريب وتُجمّد وقت الاستنتاج."
  ],
  "models": [
   "5.1"
  ],
  "ref": "Quiz 2 · Models 5.1"
 },
 {
  "id": "QZ2_5_2",
  "l": 40,
  "m": 6,
  "topic": "Hidden State Initialization",
  "q": "Hidden state initialization is commonly done by:",
  "opts": [
   "Random noise",
   "Zero vectors",
   "Learned embeddings",
   "Previous batch output"
  ],
  "a": 1,
  "why": "الـ hidden state الابتدائي h₀ عادة بيتعمله تهيئة بمتجه أصفار (Zero vectors).",
  "wrong": [
   "الضوضاء العشوائية نادرًا ومش القاعدة.",
   "",
   "الـ Embeddings بتدخل كـ xₜ.",
   "كل جملة مستقلة بنبدأها بأصفار مش بناتج دفعة تانية."
  ],
  "models": [
   "5.2"
  ],
  "ref": "Quiz 2 · Models 5.2"
 },
 {
  "id": "QZ2_5_3",
  "l": 42,
  "m": 6,
  "topic": "RNN Training Sequence Issue",
  "q": "Which sequence length issue affects RNN training most?",
  "opts": [
   "Fixed input size",
   "Long temporal dependencies",
   "Feature scaling",
   "Output dimensionality"
  ],
  "a": 1,
  "why": "أكتر مشكلة بتتعب تدريب الـ RNN هي التبعيات الزمنية الطويلة (Long temporal dependencies) بسبب تلاشي/انفجار التدرج.",
  "wrong": [
   "الـ RNN بيقبل أطوال متغيرة مش ثابتة.",
   "",
   "تقييس الخصائص دي خطوة عادية.",
   "أبعاد الخرج ثابتة على القاموس أو الفئات."
  ],
  "models": [
   "5.3"
  ],
  "ref": "Quiz 2 · Models 5.3"
 },
 {
  "id": "QZ2_5_4",
  "l": 40,
  "m": 6,
  "topic": "Sequence Labeling Outputs",
  "q": "In sequence labeling tasks, the output is typically:",
  "opts": [
   "One label per sequence",
   "One label per time step",
   "Random labels",
   "Continuous values only"
  ],
  "a": 1,
  "why": "في مهام وسم التسلسلات (زي NER وPOS Tagging) بنطلع label لكل خطوة زمنية/كلمة (One label per time step).",
  "wrong": [
   "ده Sequence classification (Many-to-One).",
   "",
   "مش عشوائية أكيد.",
   "التسمية بتطلع فئات/وسوم مش أرقام متصلة بس."
  ],
  "models": [
   "5.4",
   "12.3"
  ],
  "ref": "Quiz 2 · Models 5.4, 12.3"
 },
 {
  "id": "QZ2_5_5",
  "l": 45,
  "m": 6,
  "topic": "Hadamard Product ⊙",
  "q": "In the LSTM update equation, what does ⊙ represent?",
  "opts": [
   "Matrix inverse",
   "Element-wise multiplication",
   "Matrix concatenation",
   "Dot product over time"
  ],
  "a": 1,
  "why": "الرمز ⊙ في معادلات الـ LSTM معناه ضرب عنصر بعنصر (Element-wise multiplication / Hadamard product).",
  "wrong": [
   "مش معكوس مصفوفة.",
   "",
   "الدمج اسمه Concatenation.",
   "الضرب القياسي نقطة ·."
  ],
  "models": [
   "5.5",
   "12.5"
  ],
  "ref": "Quiz 2 · Models 5.5, 12.5"
 },
 {
  "id": "QZ2_5_6",
  "l": 45,
  "m": 6,
  "topic": "LSTM Output Gate Role",
  "q": "What is the main function of the output gate in an LSTM?",
  "opts": [
   "Controls how much cell-state information contributes to the hidden state",
   "Chooses which input tokens are valid",
   "Deletes all previous hidden states",
   "Computes the candidate cell state alone"
  ],
  "a": 0,
  "why": "بوابة الخرج (oₜ) بتتحكم في قد إيه من الـ Cell State المتخزن يظهر بره في الـ Hidden State hₜ.",
  "wrong": [
   "",
   "اختيار الكلمات الصالحة مش شغلة البوابة.",
   "دي بوابة النسيان وبس بتأثر على الـ Cell State.",
   "المرشح بيتحسب بـ tanh لوحده."
  ],
  "models": [
   "5.6",
   "12.6"
  ],
  "ref": "Quiz 2 · Models 5.6, 12.6"
 },
 {
  "id": "QZ2_5_7",
  "l": 36,
  "m": 5,
  "topic": "Context at Next-Token Prediction",
  "q": "In a language model that predicts the next token, which context is normally available at prediction time?",
  "opts": [
   "The preceding tokens",
   "The future reference tokens",
   "The complete target sentence",
   "Only tokens at even positions"
  ],
  "a": 0,
  "why": "وقت توقع الكلمة الجاية (Next-token prediction)، المتاح بس هو الكلمات اللي اتكتبت قبلها (preceding tokens)!",
  "wrong": [
   "",
   "المستقبل لسه محصلش وقت التوليد.",
   "الجملة الكاملة مش موجودة.",
   "المواضع الزوجية ده هبد."
  ],
  "models": [
   "5.7",
   "11.7"
  ],
  "ref": "Quiz 2 · Models 5.7, 11.7"
 },
 {
  "id": "QZ2_5_8",
  "l": 53,
  "m": 7,
  "topic": "Beyond LSTM for Long Range",
  "q": "Which mechanism further improves long-range dependency modeling beyond LSTM?",
  "opts": [
   "Dropout",
   "Batch normalization",
   "Attention",
   "Weight decay"
  ],
  "a": 2,
  "why": "الآلية اللي بتتفوق على الـ LSTM في ربط المسافات الطويلة جدًا هي الـ Attention (لأنها بتفتح مسار مباشر لأي كلمة).",
  "wrong": [
   "الـ Dropout لتقليل الـ Overfitting.",
   "الـ BatchNorm لتثبيت التنشيطات.",
   "",
   "الـ Weight decay ده Regularization."
  ],
  "models": [
   "5.8",
   "12.8"
  ],
  "ref": "Quiz 2 · Models 5.8, 12.8"
 },
 {
  "id": "QZ2_5_9",
  "l": 84,
  "m": 2,
  "topic": "Softmax Argmax on Logits [2,1,0]",
  "q": "A decoder produces logits [2, 1, 0] for a vocabulary of three tokens. Which token\nreceives the highest probability after softmax?",
  "opts": [
   "The first token",
   "The second token",
   "The third token",
   "All tokens receive equal probability."
  ],
  "a": 0,
  "why": "الـ Softmax دالة متزايدة رتيبة (monotonically increasing): أكبر رقم في الـ logits هو 2 (أول كلمة)، فبعد Softmax هياخد أعلى احتمال!",
  "wrong": [
   "",
   "1 أصغر من 2.",
   "0 أصغر رقم هياخد أقل احتمال.",
   "الدرجات مختلفة فالمخرجات مختلفة."
  ],
  "models": [
   "5.9"
  ],
  "ref": "Quiz 2 · Models 5.9"
 },
 {
  "id": "QZ2_5_10",
  "l": 49,
  "m": 7,
  "topic": "Variable Length in Seq2Seq",
  "q": "A translation model receives the source sentence \"She bought a new laptop yesterday\" and generates a\ntarget sentence containing a different number of tokens. Which statement explains why a Seq2Seq\narchitecture can handle this situation?",
  "opts": [
   "The encoder and decoder can process sequences of different lengths because the decoder generates the target sequence one token at a time.",
   "Each source token must correspond to exactly one target token, but padding removes this restriction.",
   "The decoder copies the source sequence and changes only the word order.",
   "The number of decoder time steps must always equal the number of encoder time steps."
  ],
  "a": 0,
  "why": "الـ Encoder بيقرأ طول N ويطلّع تمثيلات، والـ Decoder بيشتغل مستقل وبيولّد كلمة بكلمة لحد ما يقرر يطلع <EOS> فطول الترجمة M يختلف براحته!",
  "wrong": [
   "",
   "مفيش شرط تساوي الأطوال ولا حتى مع Padding.",
   "الترجمة بتغيّر الكلمات والقواعد مش نسخ.",
   "عدد خطوات الـ Decoder مستقل عن الـ Encoder."
  ],
  "models": [
   "5.10"
  ],
  "ref": "Quiz 2 · Models 5.10"
 },
 {
  "id": "QZ2_5_11",
  "l": 51,
  "m": 7,
  "topic": "Autoregressive Property",
  "q": "A model's decoder output is generated one token at a time. Which property makes this process\nautoregressive?",
  "opts": [
   "Each output token is generated independently of all previous tokens.",
   "Each output token is conditioned on previously generated tokens.",
   "All output tokens are generated simultaneously.",
   "The decoder only accesses the input embedding matrix."
  ],
  "a": 1,
  "why": "كلمة Autoregressive معناها إن كل كلمة بتتولّد مشروطة بالكلمات اللي اتولدت قبلها (conditioned on previously generated tokens)!",
  "wrong": [
   "لو مستقلة مش تبقى Autoregressive.",
   "",
   "التوليد التسلسلي خطوة بخطوة مش في لحظة واحدة.",
   "الـ Decoder عنده طبقات انتباه ومخفية كاملة."
  ],
  "models": [
   "5.11"
  ],
  "ref": "Quiz 2 · Models 5.11"
 },
 {
  "id": "QZ2_5_12",
  "l": 55,
  "m": 7,
  "topic": "Over-concentrated Attention",
  "q": "A researcher observes that the attention weights of a translation model become extremely concentrated\non one encoder position for nearly every decoder timestep. What might this indicate?",
  "opts": [
   "The model may be excessively focusing on one source position.",
   "The attention mechanism is necessarily optimal.",
   "The source sentence contains only one token.",
   "The decoder is generating all tokens simultaneously."
  ],
  "a": 0,
  "why": "لما الـ Attention يثبت ويركز على موضع واحد طول الترجمة تقريبًا، معناه إنه مركز بشكل مفرط ومعلق على كلمة واحدة ومحتاج آلية زي Coverage!",
  "wrong": [
   "",
   "المثالي إنه يتحرك حسب الكلمة اللي بيترجمها.",
   "لو كلمة واحدة مكانش لاحظ اختلاف التركيز.",
   "دي ملهاش علاقة بالتوازي."
  ],
  "models": [
   "5.12"
  ],
  "ref": "Quiz 2 · Models 5.12"
 },
 {
  "id": "QZ2_5_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector [0.5, 0.5]",
  "q": "A model produces attention weights [0.5, 0.5] for two encoder states: h1 = [2, 4], h2 = [6, 8]. What is the\ncontext vector?",
  "opts": [
   "[4, 6]",
   "[2, 4]",
   "[6, 8]",
   "[8, 12]"
  ],
  "a": 0,
  "why": "0.5×[2,4] + 0.5×[6,8] = [1+3, 2+4] = [4, 6].",
  "wrong": [
   "",
   "ده h₁.",
   "ده h₂.",
   "ده الجمع من غير ضرب في 0.5."
  ],
  "models": [
   "5.13"
  ],
  "ref": "Quiz 2 · Models 5.13"
 },
 {
  "id": "QZ2_5_14",
  "l": 55,
  "m": 7,
  "topic": "Attention Matrix Row Meaning",
  "q": "A researcher visualizes the attention matrix of a translation model. Rows correspond to target positions,\nand columns correspond to source positions. What does a row represent?",
  "opts": [
   "Attention distribution for one target decoding timestep over all source positions.",
   "Probability distribution over all target vocabulary words.",
   "Encoder embedding values for one source token.",
   "Decoder hidden-state dimensions."
  ],
  "a": 0,
  "why": "لما الصفوف تبقى للهدف (target) والأعمدة للمصدر (source)، فكل صف بيمثّل توزيع أوزان الانتباه لخطوة ترجمة واحدة على كل كلمات المصدر!",
  "wrong": [
   "",
   "دي مش احتمالات قاموس الهدف؛ مجموع الصف 1 على كلمات المصدر.",
   "الـ Embeddings دي مصفوفة تانية.",
   "الأبعاد مش هنا."
  ],
  "models": [
   "5.14"
  ],
  "ref": "Quiz 2 · Models 5.14"
 },
 {
  "id": "QZ2_5_15",
  "l": 58,
  "m": 8,
  "topic": "Encoder Self-Attention Visibility",
  "q": "A Transformer processes a sequence of 10 tokens. In self-attention, which tokens can a given token\nattend to in the encoder's standard unmasked self-attention layer?",
  "opts": [
   "Only the immediately preceding token.",
   "All tokens in the sequence, including itself.",
   "Only the first and last tokens.",
   "Only tokens with identical positional encodings."
  ],
  "a": 1,
  "why": "في الـ Encoder، الانتباه غير مقنّع (unmasked)، فكل كلمة في الـ 10 كلمات تقدر تبص على كل الـ 10 كلمات بما فيهم نفسها!",
  "wrong": [
   "الـ Encoder مش مقصور على الكلمة السابقة بس.",
   "",
   "بيشوف كل المواضع مش الأول والأخير بس.",
   "الـ Positional encodings مختلفة لكل موضع."
  ],
  "models": [
   "5.15"
  ],
  "ref": "Quiz 2 · Models 5.15"
 },
 {
  "id": "QZ2_5_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n1   -1   1   0   1   2\nQ = 0   1   K = 0   1   V = 3   1\n1   1   1   -1   2   4",
  "opts": [
   "[2.50, 2.50]",
   "[1.77, 3.17]",
   "[2.17, 2.77]",
   "[3.00, 2.00]"
  ],
  "a": 1,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [1, -1, 2]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [0.707, -0.707, 1.414]. (3) طبّق Softmax تطلع الأوزان [0.306, 0.074, 0.620]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [1.77, 3.17]!",
  "wrong": [
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "5.16"
  ],
  "ref": "Quiz 2 · Models 5.16"
 },
 {
  "id": "QZ2_5_17",
  "l": 62,
  "m": 8,
  "topic": "Updating Positions During Training",
  "q": "A Transformer must learn positional representations that are updated during training.\nWhich approach should the engineer choose?",
  "opts": [
   "Learned positional embeddings.",
   "Fixed sinusoidal positional encoding.",
   "Causal masking.",
   "Scaled dot-product attention."
  ],
  "a": 0,
  "why": "عشان مواقع الكلمات تتعلم وتتحدّث بالـ backprop أثناء التدريب، بنستخدم Learned positional embeddings (زي BERT/GPT)، مش الدوال الجيبية الثابتة.",
  "wrong": [
   "",
   "الـ Sinusoidal ثابتة مبتتحدثش في التدريب.",
   "القناع السببي لإخفاء المستقبل مش لترميز المكان.",
   "ده حساب الانتباه مش المكان."
  ],
  "models": [
   "5.17"
  ],
  "ref": "Quiz 2 · Models 5.17"
 },
 {
  "id": "QZ2_5_18",
  "l": 61,
  "m": 8,
  "topic": "Cross-Attention Q, K, V Sources",
  "q": "A translation model receives the English sentence \"The brown dog ran.\" While generating the first\nGerman token, the decoder uses an additional attention mechanism to retrieve relevant information from\nthe encoder. Which assignment of Q, K, and V is correct for this cross-attention mechanism?",
  "opts": [
   "Q comes from the previous decoder layer, while K and V come from the encoder outputs.",
   "Q comes from the encoder, while K and V come from the decoder.",
   "Q, K, and V all come from the encoder.",
   "Q, K, and V all come from the original input embeddings."
  ],
  "a": 0,
  "why": "قاعدة ذهبية في Cross-Attention: الـ Query جاي من طبقة الـ Decoder السابقة، والـ Key و Value جايين من مخرجات الـ Encoder!",
  "wrong": [
   "",
   "معكوسة: الـ Decoder هو اللي بيسأل (Q).",
   "ده لو كان Self-Attention في الـ Encoder.",
   "كلها بتطلع من مخرجات طبقات مش المدخلات الخام بس."
  ],
  "models": [
   "5.18"
  ],
  "ref": "Quiz 2 · Models 5.18"
 },
 {
  "id": "QZ2_5_19",
  "l": 60,
  "m": 8,
  "topic": "Preventing Future Access in Parallel",
  "q": "A team wants to train a decoder efficiently. They do not want to process one token at a time during\ntraining, but they must ensure that each position cannot access future tokens. Which solution best\nachieves this?",
  "opts": [
   "Remove all future tokens from the input sequence.",
   "Set the values of all previous tokens to zero.",
   "Set the attention scores of future positions to negative infinity before applying softmax.",
   "Apply positional encoding only to the final token."
  ],
  "a": 2,
  "why": "عشان ندرب الـ Decoder بالتوازي ومن غير ما الكلمة تبص قدام، بنحط درجات المستقبل بـ −∞ قبل الـ Softmax فتتحول لصفر (e⁻∞ = 0)!",
  "wrong": [
   "لو شلتهم مش هتدرّب بالتوازي على الجملة كلها.",
   "تصفير الـ Values بيبوّظ التجميع بس الأوزان لسه بتتسرق، والأصوب تصفير الأوزان بالماسك قبل Softmax.",
   "",
   "المكان مهم لكل الكلمات."
  ],
  "models": [
   "5.19"
  ],
  "ref": "Quiz 2 · Models 5.19"
 },
 {
  "id": "QZ2_5_20",
  "l": 76,
  "m": 10,
  "topic": "Why BERT Masks 15%",
  "q": "BERT masks about 15% of tokens. Which statement best captures the trade-off behind this number?",
  "opts": [
   "15% is the largest amount that fits into a 512-token window.",
   "Masking less makes training slow because few positions give a loss signal; masking more destroys the context needed to predict the hidden words.",
   "Masking more always improves accuracy but costs more memory.",
   "15% is chosen so that the NSP task receives enough positive pairs."
  ],
  "a": 1,
  "why": "لو خبّيت أقل من 15% التدريب هيبقى بطيء جدًا لأن إشارة الخسارة ضعيفة؛ ولو خبّيت أكتر السياق بيتدمّر والموديل مش هيعرف يخمن المخفي!",
  "wrong": [
   "الـ 15% ملهاش علاقة بحد الـ 512.",
   "",
   "التخبية الكتير بتدمّر السياق وتبوظ التعلّم.",
   "الـ NSP نسبة الـ IsNext فيها 50% منفصلة."
  ],
  "models": [
   "5.20"
  ],
  "ref": "Quiz 2 · Models 5.20"
 },
 {
  "id": "QZ2_5_21",
  "l": 76,
  "m": 10,
  "topic": "BERT 15% Signal vs GPT 100%",
  "q": "Team A trains a BERT-style MLM and Team B trains a GPT-style next-token model on the same corpus.\nTeam A complains about slower learning per batch. Which explanation fits the lecture?",
  "opts": [
   "BERT has fewer parameters than GPT.",
   "BERT cannot be parallelized, but GPT can.",
   "GPT uses segment embeddings, which speed up learning.",
   "In MLM only about 15% of tokens provide a loss signal per batch, whereas next-token prediction supervises 100% of positions."
  ],
  "a": 3,
  "why": "في BERT MLM حوالي 15% بس من الكلمات بتدي إشارة خسارة (loss signal) في كل دفعة؛ إنما GPT Next-token بيتوقع كل كلمة في الجملة (100% من المواضع) فيتعلّم أسرع لكل batch!",
  "wrong": [
   "BERT Base أصغر من GPT-3 أو قريب من GPT-2.",
   "الاتنين بيتعملهم Parallelization وقت التدريب!",
   "GPT مفيهوش Segment embeddings أصلاً.",
   ""
  ],
  "models": [
   "5.21"
  ],
  "ref": "Quiz 2 · Models 5.21"
 },
 {
  "id": "QZ2_6_1",
  "l": 40,
  "m": 6,
  "topic": "RNN Output at Step t",
  "q": "In an RNN, the output at time t is commonly computed from:",
  "opts": [
   "The current hidden state ht",
   "Only the final hidden state hT",
   "The optimizer state",
   "Only the first input x1"
  ],
  "a": 0,
  "why": "المخرج في الـ RNN عند الزمن t بيتحسب من الحالة المخفية الحالية hₜ (ŷₜ = softmax(U hₜ + b)).",
  "wrong": [
   "",
   "آخر حالة h_T تُستخدم لو تصنيف جملة كاملة بس.",
   "حالة الـ optimizer لتحديث الأوزان ملهاش علاقة بالتوقع.",
   "أول مدخل x₁ لوحده بينسى باقي الجملة."
  ],
  "models": [
   "6.1"
  ],
  "ref": "Quiz 2 · Models 6.1"
 },
 {
  "id": "QZ2_6_2",
  "l": 40,
  "m": 6,
  "topic": "Why RNN is Sequential",
  "q": "Why can standard RNN computation be difficult to parallelize across time steps?",
  "opts": [
   "Each step depends on the previous hidden state",
   "The input must always be an image",
   "The weights change at every step",
   "The output vocabulary is fixed"
  ],
  "a": 0,
  "why": "صعب تعمل Parallel للـ RNN عبر الزمن لأن خطوة t مستنية ناتج خطوة t−1 (hₜ بيعتمد على hₜ₋₁)!",
  "wrong": [
   "",
   "مبيشترطش صور، ده للنصوص والتسلسلات.",
   "الأوزان ثابتة ومتشاركة مش بتتغير.",
   "القاموس ثابت ومش سبب التسلسل."
  ],
  "models": [
   "6.2"
  ],
  "ref": "Quiz 2 · Models 6.2"
 },
 {
  "id": "QZ2_6_3",
  "l": 85,
  "m": 7,
  "topic": "Padding Mask in Batches",
  "q": "If an RNN processes a padded batch of variable-length sequences, what is a common reason to use a\nmask?",
  "opts": [
   "To prevent padded positions from contributing to loss or computation",
   "To increase the vocabulary size",
   "To make all sequences the same semantic length",
   "To replace the hidden state"
  ],
  "a": 0,
  "why": "لما نحط <PAD> لتسوية أطوال جمل الـ batch، بنستخدم Mask عشان خانات الـ Padding متأثرش على الحسابات ولا تدخل في الـ Loss (`ignore_index=0`)!",
  "wrong": [
   "",
   "الـ Padding مش بيزود القاموس ده توكن خاص.",
   "الطول الدلالي للجمل مبيتغيرش.",
   "الـ Hidden state لسه شغالة على الكلمات الحقيقية."
  ],
  "models": [
   "6.3"
  ],
  "ref": "Quiz 2 · Models 6.3"
 },
 {
  "id": "QZ2_6_4",
  "l": 45,
  "m": 6,
  "topic": "LSTM vs Vanilla RNN",
  "q": "Compared to vanilla RNNs, LSTMs generally:",
  "opts": [
   "Have fewer parameters",
   "Are faster to train",
   "Handle long sequences better",
   "Do not require BPTT"
  ],
  "a": 2,
  "why": "الـ LSTM مقارنة بالـ Vanilla RNN بتتعامل مع التسلسلات الطويلة أحسن بكتير بفضل سير الذاكرة والبوابات.",
  "wrong": [
   "الـ LSTM فيه 4× بارامترات أكتر!",
   "تدريبه أبطأ مش أسرع.",
   "",
   "لسه بيتدرب بـ BPTT."
  ],
  "models": [
   "6.4"
  ],
  "ref": "Quiz 2 · Models 6.4"
 },
 {
  "id": "QZ2_6_5",
  "l": 45,
  "m": 6,
  "topic": "Candidate Cell State Symbol",
  "q": "What is the candidate cell state in an LSTM commonly denoted by?",
  "opts": [
   "gt or c̃t",
   "ft",
   "ot",
   "ht−1"
  ],
  "a": 0,
  "why": "المعلومة المرشحة الجديدة في الـ LSTM بيرمز لها بـ c̃ₜ (أو أحيانًا gₜ).",
  "wrong": [
   "",
   "fₜ هي Forget gate.",
   "oₜ هي Output gate.",
   "hₜ₋₁ هي الحالة المخفية السابقة."
  ],
  "models": [
   "6.5"
  ],
  "ref": "Quiz 2 · Models 6.5"
 },
 {
  "id": "QZ2_6_6",
  "l": 45,
  "m": 6,
  "topic": "Input Gate Near Zero",
  "q": "If the input gate it is close to zero, what happens to the candidate information at that time step?",
  "opts": [
   "Very little candidate information is added to the cell",
   "All previous cell information is erased state",
   "The output gate becomes one",
   "The hidden state must equal the input"
  ],
  "a": 0,
  "why": "لما بوابة الإدخال iₜ ≈ 0، فحصل ضرب iₜ ⊙ c̃ₜ هيبقى صفر تقريبًا، يعني قليل جدًا من المعلومات الجديدة هيتكتب في الـ Cell State!",
  "wrong": [
   "",
   "مسح القديم شغلة Forget gate.",
   "بوابة الخرج مستقلة.",
   "hₜ مش بتساوي xₜ."
  ],
  "models": [
   "6.6"
  ],
  "ref": "Quiz 2 · Models 6.6"
 },
 {
  "id": "QZ2_6_7",
  "l": 49,
  "m": 7,
  "topic": "Encoder Responsibility",
  "q": "In an encoder-decoder RNN, what is the encoder responsible for?",
  "opts": [
   "Transforming the input sequence into representations for the decoder",
   "Selecting the optimizer",
   "Computing evaluation metrics only",
   "Generating labels without reading the input"
  ],
  "a": 0,
  "why": "دور الـ Encoder في Seq2Seq إنه يقرأ تسلسل المصدر ويحوله لتمثيلات مخفية (hidden representations) تفهمها الـ Decoder.",
  "wrong": [
   "",
   "اختيار الـ optimizer ده قرار المبرمج.",
   "تقييم الدقة بييجي بعد التوليد.",
   "لازم يقرأ المدخل أولاً."
  ],
  "models": [
   "6.7",
   "12.7"
  ],
  "ref": "Quiz 2 · Models 6.7, 12.7"
 },
 {
  "id": "QZ2_6_8",
  "l": 50,
  "m": 7,
  "topic": "Teacher Forcing Disadvantage",
  "q": "What is one potential disadvantage of teacher forcing?",
  "opts": [
   "Training and inference may use different previous-token inputs",
   "It prevents the decoder from learning token order",
   "It makes the target sequence unavailable",
   "It eliminates the need for an optimizer"
  ],
  "a": 0,
  "why": "عيب Teacher Forcing (Exposure bias) إن التدريب بياخد دايمًا الكلمات الصح بينما وقت الاستنتاج بياخد توقعاته هو اللي ممكن تغلط!",
  "wrong": [
   "",
   "العكس، بيتعلم الترتيب أسرع.",
   "التدريب فيه الجملة الهدف متاحة.",
   "لسه محتاجين Optimizer للتدريب."
  ],
  "models": [
   "6.8"
  ],
  "ref": "Quiz 2 · Models 6.8"
 },
 {
  "id": "QZ2_6_9",
  "l": 84,
  "m": 2,
  "topic": "Logits to Probabilities",
  "q": "A Seq2Seq model produces a probability distribution over its vocabulary at each\ntimestep. Which operation converts the decoder's output logits into probabilities?",
  "opts": [
   "ReLU",
   "Softmax",
   "Max pooling",
   "Batch normalization"
  ],
  "a": 1,
  "why": "العملية اللي بتحوّل درجات الـ Decoder الخام (logits) لاحتمالات موجبة مجموعها 1 على القاموس هي Softmax!",
  "wrong": [
   "ReLU بتطلع أرقام ≥ 0 مش احتمالات مجموعها 1.",
   "",
   "Max pooling للتصغير مش للاحتمالات.",
   "BatchNorm للتطبيع مش للتوزيع الاحتمالي."
  ],
  "models": [
   "6.9"
  ],
  "ref": "Quiz 2 · Models 6.9"
 },
 {
  "id": "QZ2_6_10",
  "l": 51,
  "m": 7,
  "topic": "Autoregressive Chatbot Inference",
  "q": "A chatbot uses a Seq2Seq model to generate responses. During inference, the decoder generates the\ntoken \"I\", followed by \"think\", followed by \"so\". How does the decoder determine the next token after\ngenerating \"think\"?",
  "opts": [
   "It uses only the original source sentence and ignores previously generated tokens.",
   "It conditions its prediction on the encoded source information and the previously generated target tokens.",
   "It restarts the encoder using the generated target sequence.",
   "It selects the most frequent word in the training dataset."
  ],
  "a": 1,
  "why": "عشان يتنبأ بالكلمة بعد 'I think so'، الـ Decoder بيشترط توقعه على تمثيلات المصدر المشفرة وكمان الكلمات اللي ولدها قبل كده ('I think so')!",
  "wrong": [
   "لو تجاهل اللي ولده هيفقد تماسك الرد.",
   "",
   "الـ Encoder خلص شغله على رسالة المستخدم ومش بيتعاد تشغيله على كلام الـ Decoder.",
   "مش مجرد أشهر كلمة عمياء."
  ],
  "models": [
   "6.10"
  ],
  "ref": "Quiz 2 · Models 6.10"
 },
 {
  "id": "QZ2_6_11",
  "l": 70,
  "m": 9,
  "topic": "Multilingual Target Language Control",
  "q": "A multilingual translation system uses one shared encoder-decoder model. A researcher observes that\nthe model sometimes generates the wrong target language. Which modification could help control the\noutput language?",
  "opts": [
   "Introduce a target-language control token.",
   "Remove the EOS token.",
   "Increase the number of decoder layers without conditioning.",
   "Replace the output softmax with max pooling."
  ],
  "a": 0,
  "why": "لو موديل واحد مشترك بيتلخبط ويولّد بلغة غلط، بنضيف توكن تحكم في الأول يحدد اللغة المطلوبة (زي <2ar> أو <2fr> target-language control token)!",
  "wrong": [
   "",
   "حذف EOS يخلي التوليد ميكفش.",
   "تزويد الطبقات من غير توجيه مش هيحدد اللغة.",
   "تبديل Softmax يبوّظ التنبؤ."
  ],
  "models": [
   "6.11"
  ],
  "ref": "Quiz 2 · Models 6.11"
 },
 {
  "id": "QZ2_6_12",
  "l": 55,
  "m": 7,
  "topic": "Uniform Attention Weights",
  "q": "A translation model has attention weights that are almost uniformly distributed across the entire source\nsentence for every target token. What could be a possible interpretation?",
  "opts": [
   "The attention mechanism may not be learning sufficiently selective alignments.",
   "The model has achieved perfect word alignment.",
   "The model no longer needs encoder hidden states.",
   "The decoder is guaranteed to generate shorter outputs."
  ],
  "a": 0,
  "why": "لو أوزان الـ Attention متوزعة بالتساوي على الجملة كلها دايمًا، معناه إن الميكانيزم لسه متعلمش يركز بانتقائية (selective alignments) على الكلمات المهمة!",
  "wrong": [
   "",
   "المحاذاة المثالية بتدي أوزان عالية للكلمات المقابلة مش متساوية.",
   "لسه بنعتمد على حالات الـ Encoder.",
   "ملهاش علاقة بقصر الطول."
  ],
  "models": [
   "6.12"
  ],
  "ref": "Quiz 2 · Models 6.12"
 },
 {
  "id": "QZ2_6_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector [0.75, 0.25]",
  "q": "Consider an attention mechanism with two hidden states: h1 = [1, 3], h2 = [5, 1]. The attention weights are\n[0.75, 0.25]. What is the context vector?",
  "opts": [
   "[2, 2.5]",
   "[3, 2]",
   "[4, 2.5]",
   "[1.5, 3]"
  ],
  "a": 0,
  "why": "0.75×[1,3] + 0.25×[5,1] = [0.75+1.25, 2.25+0.25] = [2, 2.5].",
  "wrong": [
   "",
   "غلط حسابي.",
   "عكست الوزن!",
   "حسبت جزء واحد غلط."
  ],
  "models": [
   "6.13"
  ],
  "ref": "Quiz 2 · Models 6.13"
 },
 {
  "id": "QZ2_6_14",
  "l": 55,
  "m": 7,
  "topic": "Diagonal Attention Heatmap",
  "q": "An attention matrix for a translation model shows a diagonal pattern. What is the most reasonable\ninterpretation?",
  "opts": [
   "Source and target tokens exhibit approximately monotonic alignment.",
   "The model is ignoring the source sequence.",
   "Every target token attends to the same source position.",
   "The model uses no attention mechanism."
  ],
  "a": 0,
  "why": "ظهور خط قطري (diagonal pattern) في خريطة الـ Attention معناه إن كلمات المصدر والهدف ماشية بترتيب شبه متوازي ومرتب (monotonic alignment)!",
  "wrong": [
   "",
   "لو متجاهل مكنش بقى في قطر واضح.",
   "لو مركز على مكان واحد كانت هتبقى عمود واحد منور.",
   "ده ناتج الـ Attention نفسه."
  ],
  "models": [
   "6.14"
  ],
  "ref": "Quiz 2 · Models 6.14"
 },
 {
  "id": "QZ2_6_15",
  "l": 57,
  "m": 8,
  "topic": "Q, K, V Projection Shapes",
  "q": "A self-attention layer receives a sequence represented by a matrix X of shape (5, 128). The learned\nprojection matrices WQ, WK, WV each have shape (128, 64). What is the shape of each resulting matrix?",
  "opts": [
   "(5, 128)",
   "(5, 64)",
   "(64, 5)",
   "(128, 64)"
  ],
  "a": 1,
  "why": "اضرب المصفوفات: X أبعادها (5, 128) × W أبعادها (128, 64) ← المصفوفة الناتجة (Q, K, V) أبعادها (5, 64)!",
  "wrong": [
   "ده حجم X الأصلي.",
   "",
   "المصفوفات مش مقلوبة.",
   "ده حجم مصفوفات الأوزان W."
  ],
  "models": [
   "6.15"
  ],
  "ref": "Quiz 2 · Models 6.15"
 },
 {
  "id": "QZ2_6_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n2   1   1   1   2   4\nQ = 1   0   K = 1   0   V = 4   2\n0   1   0   1   6   1",
  "opts": [
   "[3.13, 3.01]",
   "[4.00, 3.00]",
   "[2.13, 3.01]",
   "[3.50, 2.50]"
  ],
  "a": 0,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [3, 2, 1]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [2.121, 1.414, 0.707]. (3) طبّق Softmax تطلع الأوزان [0.576, 0.284, 0.140]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [3.13, 3.01]!",
  "wrong": [
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "6.16"
  ],
  "ref": "Quiz 2 · Models 6.16"
 },
 {
  "id": "QZ2_6_17",
  "l": 57,
  "m": 8,
  "topic": "Distinguishing Q, K, V",
  "q": "Which statement correctly distinguishes the three vectors in self-attention?",
  "opts": [
   "Query represents the information being weighted, Key represents the final output, and Value determines positional information.",
   "Query determines the output dimension, Key represents the original token, and Value calculates softmax.",
   "Query represents the probe, Key represents the item being compared, and Value represents the information being weighted.",
   "Query and Key are identical, while Value is used only for positional encoding."
  ],
  "a": 2,
  "why": "Q هي الـ probe (الباحث)، و K هي اللي بتتقارن معاها (اللافتة)، و V هي المعلومات اللي بتتجمع بالأوزان!",
  "wrong": [
   "عكس كل الأدوار.",
   "خلبطة في معنى الـ Key والـ Value.",
   "",
   "Q و K مختلفة عن بعض ولهم مصفوفتين W_Q, W_K."
  ],
  "models": [
   "6.17"
  ],
  "ref": "Quiz 2 · Models 6.17"
 },
 {
  "id": "QZ2_6_18",
  "l": 60,
  "m": 8,
  "topic": "Missing Causal Mask Leakage",
  "q": "An AI team trains a Transformer decoder to predict the next token in a sentence. During training, the\ndecoder is accidentally allowed to attend to all future tokens. The model achieves unusually high training\naccuracy but performs poorly when generating new text. What is the most likely reason?",
  "opts": [
   "The decoder cannot learn positional information when all tokens are visible.",
   "The model is prevented from using its query vectors during training.",
   "The encoder's representations are being averaged incorrectly.",
   "The model can access future target tokens during training, creating information leakage that is unavailable during autoregressive generation."
  ],
  "a": 3,
  "why": "السماح للـ Decoder يشوف كلمات المستقبل وقت التدريب بيعمل تسريب معلومات (information leakage)، فيغش الإجابة ويطلع دقة وهمية وتنهار وقت التوليد الفعلي!",
  "wrong": [
   "الـ Positional embeddings بتشتغل عادي حتى من غير ماسك.",
   "الـ Queries شغالة عادي.",
   "ده Decoder-only مش Cross-Attention.",
   ""
  ],
  "models": [
   "6.18"
  ],
  "ref": "Quiz 2 · Models 6.18"
 },
 {
  "id": "QZ2_6_19",
  "l": 75,
  "m": 10,
  "topic": "BERT 512 Position Limit",
  "q": "Which statement about BERT's position information is correct?",
  "opts": [
   "It uses learned position embeddings for indices 0 to 511, which limits the input length to 512 tokens.",
   "It uses fixed sinusoidal encodings, so any sequence length is allowed.",
   "It uses no position information because bidirectional attention is order-aware.",
   "It uses position embeddings only for the second sentence of a pair."
  ],
  "a": 0,
  "why": "BERT بيستخدم Learned position embeddings للمواضع من 0 لـ 511، وده اللي بيحط حد أقصى للطول = 512 توكن!",
  "wrong": [
   "",
   "الـ Sinusoidal بتاع الـ Transformer الأصلي مش BERT.",
   "الـ Bidirectional attention لا يفهم الترتيب لوحده!",
   "الـ Position embeddings بتتحط لكل التوكنات."
  ],
  "models": [
   "6.19"
  ],
  "ref": "Quiz 2 · Models 6.19"
 },
 {
  "id": "QZ2_6_20",
  "l": 79,
  "m": 10,
  "topic": "BERT Sentence Pair (QQP)",
  "q": "A forum wants to detect whether two posted questions mean the same thing (as in QQP). Which setup is\nappropriate?",
  "opts": [
   "Single-sentence input with a start/end span head.",
   "Sentence-pair input [CLS] S1 [SEP] S2 [SEP] with a linear classifier on [CLS].",
   "Two separate decoders with cross-attention between them.",
   "Masked prediction of S2 given S1 with no classifier."
  ],
  "a": 1,
  "why": "لتصنيف تطابق سؤالين (QQP/MNLI) بندخلهم كزوج: [CLS] S1 [SEP] S2 [SEP] وبنحط مصنّف خطي فوق توكن [CLS]!",
  "wrong": [
   "الـ Start/End span ده بتاع SQuAD مش QQP.",
   "",
   "BERT Encoder مش Decoderين.",
   "لازم رأس تصنيف متدربة."
  ],
  "models": [
   "6.20"
  ],
  "ref": "Quiz 2 · Models 6.20"
 },
 {
  "id": "QZ2_6_21",
  "l": 77,
  "m": 10,
  "topic": "Critique of NSP",
  "q": "A researcher notices NSP negatives pair a sentence with a random sentence from another document (for\nexample, a sentence about penguins after a sentence about a store). Which critique is most valid?",
  "opts": [
   "Random negatives are too hard, so the model never learns.",
   "The task can often be solved by detecting a topic change instead of judging real coherence, so it may teach little about sentence relationships.",
   "NSP uses the [SEP] output, which is unreliable.",
   "Positive pairs are always longer than negatives, so length is the signal."
  ],
  "a": 1,
  "why": "أكبر نقد للـ NSP إن السلبات العشوائية جاية من موضوع تاني خالص (زي بطاريق بعد سوبرماركت)، فالموديل بيحلها بكشف تغيّر الموضوع (topic change) بدل فهم الترابط الدقيق بين الجمل!",
  "wrong": [
   "بالعكس دي سهلة أوي عشان المواضيع مختلفة!",
   "",
   "التنبؤ في NSP على [CLS] مش [SEP].",
   "الطول ملوش علاقة بكونهم متتابعين."
  ],
  "models": [
   "6.21"
  ],
  "ref": "Quiz 2 · Models 6.21"
 },
 {
  "id": "QZ2_7_1",
  "l": 40,
  "m": 6,
  "topic": "RNN Parameter Sharing True",
  "q": "Which statement is TRUE?",
  "opts": [
   "LSTMs eliminate the need for backpropagation",
   "RNNs cannot model sequences",
   "LSTMs are a special case of feedforward networks",
   "RNNs share parameters across time steps"
  ],
  "a": 3,
  "why": "فعلاً: الـ RNNs بتشارك نفس مصفوفات الأوزان عبر كل الخطوات الزمنية (share parameters across time steps).",
  "wrong": [
   "الـ LSTM بتحتاج BPTT عادي.",
   "الـ RNN مصممة أصلاً لنمذجة التسلسلات.",
   "الـ LSTM متكررة مش مجرد Feed-forward.",
   ""
  ],
  "models": [
   "7.1"
  ],
  "ref": "Quiz 2 · Models 7.1"
 },
 {
  "id": "QZ2_7_3",
  "l": 45,
  "m": 6,
  "topic": "When to Prefer LSTM",
  "q": "When would you prefer an LSTM over a simple RNN?",
  "opts": [
   "Very short sequences",
   "Static feature vectors",
   "Long-range temporal dependencies",
   "Linear regression tasks"
  ],
  "a": 2,
  "why": "بنفضّل LSTM على الـ Simple RNN لما تكون التسلسلات طويلة وفيها تبعيات زمنية بعيدة (Long-range temporal dependencies).",
  "wrong": [
   "في الجمل القصيرة جدًا Simple RNN أرخص وكافي.",
   "الـ Static features بتاخد FFN.",
   "",
   "للانحدار الخطي مش محتاجين LSTM."
  ],
  "models": [
   "7.3"
  ],
  "ref": "Quiz 2 · Models 7.3"
 },
 {
  "id": "QZ2_7_4",
  "l": 45,
  "m": 6,
  "topic": "LSTM Gate Activation",
  "q": "Which activation function is commonly used to produce LSTM gate values?",
  "opts": [
   "Sigmoid",
   "Softmax",
   "ReLU",
   "Linear"
  ],
  "a": 0,
  "why": "البوابات (f, i, o) بتطلع قيم بين 0 و 1 تفتح وتقفل، وده بتعمله دالة Sigmoid (σ)!",
  "wrong": [
   "",
   "Softmax لتوزيع الاحتمالات على الفئات/القاموس.",
   "ReLU بتطلع أرقام أكبر من 1 ومش محصورة.",
   "الخطي مفهوش تحكم بوابة 0..1."
  ],
  "models": [
   "7.4"
  ],
  "ref": "Quiz 2 · Models 7.4"
 },
 {
  "id": "QZ2_7_5",
  "l": 45,
  "m": 6,
  "topic": "Candidate Cell State c̃t",
  "q": "What is the purpose of the candidate cell-state vector c̃t?",
  "opts": [
   "It provides proposed new information that may be written to the cell state",
   "It stores the final class prediction",
   "It determines the sequence length",
   "It replaces the forget gate"
  ],
  "a": 0,
  "why": "المتجه المرشح c̃ₜ = tanh(...) بيقترح المعلومات الجديدة اللي ممكن تتكتب في الـ Cell state (بعد ما تضرب في بوابة الإدخال iₜ).",
  "wrong": [
   "",
   "التصنيف النهائي في طبقة الإخراج.",
   "الطول من المدخل.",
   "الـ Forget gate ليها معادلة منفصلة."
  ],
  "models": [
   "7.5"
  ],
  "ref": "Quiz 2 · Models 7.5"
 },
 {
  "id": "QZ2_7_6",
  "l": 45,
  "m": 6,
  "topic": "Output Gate Near Zero",
  "q": "If the output gate ot is close to zero, the LSTM hidden state will generally:",
  "opts": [
   "Expose very little of the transformed cell state",
   "Erase the cell state completely",
   "Set the forget gate to zero",
   "Stop the sequence from being processed"
  ],
  "a": 0,
  "why": "لما oₜ ≈ 0، فحصل ضرب oₜ ⊙ tanh(cₜ) يبقى قريب من الصفر، يعني الذاكرة جوه الخلية cₜ لسه محفوظة بس مش بنعرض منها غير جزء ضئيل في hₜ!",
  "wrong": [
   "",
   "البوابة اللي بتمسح الخلية هي Forget gate.",
   "الـ Forget gate مستقلة.",
   "التسلسل بيكمل عادي."
  ],
  "models": [
   "7.6"
  ],
  "ref": "Quiz 2 · Models 7.6"
 },
 {
  "id": "QZ2_7_7",
  "l": 50,
  "m": 7,
  "topic": "Teacher Forcing Input",
  "q": "During teacher forcing, the decoder's next input during training is typically:",
  "opts": [
   "The ground-truth previous target token",
   "The model's most recent predicted token in every case",
   "A random token from the vocabulary",
   "The final encoder hidden state only"
  ],
  "a": 0,
  "why": "وقت Teacher Forcing بندخّل للـ Decoder الكلمة الصح الحقيقية السابقة من الداتا (ground-truth previous target token).",
  "wrong": [
   "",
   "الاعتماد على توقع الموديل نفسه ده Free-running / Inference.",
   "مش كلمة عشوائية.",
   "ده Initialization أول مرة بس."
  ],
  "models": [
   "7.7"
  ],
  "ref": "Quiz 2 · Models 7.7"
 },
 {
  "id": "QZ2_7_9",
  "l": 51,
  "m": 7,
  "topic": "Low Diversity in Seq2Seq",
  "q": "A researcher notices that a Seq2Seq model's training loss decreases after every epoch,\nbut the generated outputs become less diverse. Which explanation is most plausible?",
  "opts": [
   "The model may be learning to favor high-frequency or generic output patterns.",
   "The model has automatically increased its vocabulary size.",
   "The encoder has stopped processing the input.",
   "The decoder has become non-autoregressive."
  ],
  "a": 0,
  "why": "لما الخسارة تنزل والتوليد يطلع ردود عامة ومكررة، ده معناه الموديل اتعلم يراهن على الأنماط المضمونة والأكثر تكرارًا (high-frequency generic patterns)!",
  "wrong": [
   "",
   "حجم القاموس ثابت.",
   "لو وقف قراءة المدخل مش هيرد أصلاً.",
   "لسه Autoregressive."
  ],
  "models": [
   "7.9"
  ],
  "ref": "Quiz 2 · Models 7.9"
 },
 {
  "id": "QZ2_7_10",
  "l": 53,
  "m": 7,
  "topic": "Long Paragraph Omission Fix",
  "q": "A translation system uses a vanilla Seq2Seq architecture. The encoder processes a long paragraph, but\nthe decoder receives only the final encoder hidden state. The model frequently omits important\ninformation from the beginning of the paragraph. Which modification would most directly address this\nlimitation?",
  "opts": [
   "Increase the vocabulary size.",
   "Remove the decoder's recurrent connections.",
   "Replace the encoder with a word-level classifier.",
   "Introduce attention so the decoder can access information from multiple encoder hidden states."
  ],
  "a": 3,
  "why": "لو الموديل بينسى أول فقرة طويلة لأن الـ Decoder واخد آخر حالة فقط، الحل المباشر إدخال Attention عشان يرجع لكل حالات الـ Encoder!",
  "wrong": [
   "توسيع القاموس مش هيحل النسيان.",
   "لو شلت التكرار هتضيع الذاكرة.",
   "مصنف الكلمات مبيترجمش جمل.",
   ""
  ],
  "models": [
   "7.10"
  ],
  "ref": "Quiz 2 · Models 7.10"
 },
 {
  "id": "QZ2_7_11",
  "l": 49,
  "m": 7,
  "topic": "Basic Seq2Seq Transfer",
  "q": "A Seq2Seq encoder processes the input sequence x1, x2, x3, x4 using a unidirectional RNN. Which\nrepresentation is traditionally passed to the decoder in the basic fixed-context architecture?",
  "opts": [
   "The final encoder hidden state",
   "The first encoder hidden state",
   "The average of decoder hidden states",
   "The vocabulary embedding matrix"
  ],
  "a": 0,
  "why": "في النسخة التقليدية (fixed-context)، آخر حالة مخفية في الـ Encoder (final encoder hidden state) هي اللي بتتسلّم للـ Decoder.",
  "wrong": [
   "",
   "أول حالة شافت أول كلمة بس.",
   "الـ Decoder لسه مبدأش.",
   "الـ Embedding بتاع الكلمات المفردة."
  ],
  "models": [
   "7.11"
  ],
  "ref": "Quiz 2 · Models 7.11"
 },
 {
  "id": "QZ2_7_12",
  "l": 55,
  "m": 7,
  "topic": "Coverage for Omitted Words",
  "q": "A translation model uses an attention mechanism but still produces translations that omit important\nsource words. The developers discover that the model repeatedly attends to some source positions\nwhile barely attending to others. Which approach is most directly designed to encourage better coverage\nof the source sequence?",
  "opts": [
   "Removing the decoder hidden state.",
   "Increasing the target vocabulary size.",
   "Using a coverage mechanism to track accumulated attention over source positions.",
   "Replacing the encoder with a feedforward classifier."
  ],
  "a": 2,
  "why": "لما الموديل يعلق على كلمات ويسيب كلمات من المصدر من غير ترجمة، بنستخدم Coverage mechanism يتتبع مجموع الانتباه لكل موضع مصدر!",
  "wrong": [
   "حذف الحالة يدمر التوليد.",
   "القاموس مش المشكلة.",
   "",
   "مش ترجمة."
  ],
  "models": [
   "7.12"
  ],
  "ref": "Quiz 2 · Models 7.12"
 },
 {
  "id": "QZ2_7_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector (2,1,1)",
  "q": "An attention mechanism calculates the exponentials of three alignment scores as (2, 1, 1). The\ncorresponding encoder hidden states are: h1 = (1, 0), h2 = (0, 2), h3 = (2, 2). What is the resulting context\nvector?",
  "opts": [
   "(1.00, 1.00)",
   "(0.50, 1.00)",
   "(1.50, 1.50)",
   "(2.00, 2.00)"
  ],
  "a": 0,
  "why": "الأسس (2,1,1) مجموعهم 4 -> الأوزان (0.5, 0.25, 0.25). Context = 0.5×(1,0) + 0.25×(0,2) + 0.25×(2,2) = (0.5+0+0.5, 0+0.5+0.5) = (1.00, 1.00).",
  "wrong": [
   "",
   "قسمت غلط.",
   "حسبت جزء كبير غلط.",
   "ضربت قبل التطبيع."
  ],
  "models": [
   "7.13"
  ],
  "ref": "Quiz 2 · Models 7.13"
 },
 {
  "id": "QZ2_7_14",
  "l": 56,
  "m": 7,
  "topic": "What is Context Vector",
  "q": "In the attention mechanism, what is the context vector?",
  "opts": [
   "A weighted sum of encoder hidden states.",
   "A concatenation of all decoder vocabulary distributions.",
   "The embedding of the EOS token.",
   "The average of all target token probabilities."
  ],
  "a": 0,
  "why": "متجه السياق (Context vector) هو ببساطة متوسط موزون لحالات الـ Encoder بأوزان الانتباه (weighted sum of encoder hidden states)!",
  "wrong": [
   "",
   "ملوش دعوة بتوزيع القاموس.",
   "مش embedding لـ EOS.",
   "مش متوسط احتمالات."
  ],
  "models": [
   "7.14"
  ],
  "ref": "Quiz 2 · Models 7.14"
 },
 {
  "id": "QZ2_7_15",
  "l": 58,
  "m": 8,
  "topic": "Attention Output Shape (8,8)x(8,64)",
  "q": "A self-attention layer has an attention matrix of shape (8, 8) and a value matrix of shape (8, 64). What is\nthe output shape?",
  "opts": [
   "(8, 8)",
   "(64, 8)",
   "(8, 64)",
   "(64, 64)"
  ],
  "a": 2,
  "why": "اضرب مصفوفة الأوزان (8, 8) في مصفوفة القيم V (8, 64) ← الناتج بياخد عدد صفوف الأولى وأعمدة التانية = (8, 64)!",
  "wrong": [
   "(8, 8) ده حجم مصفوفة الأوزان مش الخرج.",
   "البُعد مقلوب.",
   "",
   "التربيع غير موجود."
  ],
  "models": [
   "7.15"
  ],
  "ref": "Quiz 2 · Models 7.15"
 },
 {
  "id": "QZ2_7_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n1   0   1   0   1   1\nQ = 1   2   K = 0   1   V = 2   3\n2   1   1   1   4   2",
  "opts": [
   "[2.00, 2.00]",
   "[2.40, 1.80]",
   "[3.00, 2.00]",
   "[1.80, 2.40]"
  ],
  "a": 1,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [1, 0, 1]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [0.707, 0.000, 0.707]. (3) طبّق Softmax تطلع الأوزان [0.401, 0.198, 0.401]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [2.40, 1.80]!",
  "wrong": [
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "7.16"
  ],
  "ref": "Quiz 2 · Models 7.16"
 },
 {
  "id": "QZ2_7_17",
  "l": 59,
  "m": 8,
  "topic": "Multi-Head Need",
  "q": "A research team observes that a single attention head tends to focus on nearby words.\nHowever, the task requires capturing several types of relationships simultaneously, such\nas subject-verb relationships and long-distance dependencies. Which modification is\nmost appropriate?",
  "opts": [
   "Replace attention with a single feed-forward network.",
   "Introduce multiple attention heads that can learn different relationships between tokens.",
   "Increase the number of positional embeddings without changing the attention mechanism.",
   "Remove the query and key projections and use only value vectors."
  ],
  "a": 1,
  "why": "لو رأس واحدة بتلقط الكلمات القريبة بس وعايزين نلقط علاقات نحوية ومسافات طويلة في نفس الوقت، نضيف Multi-Head Attention عشان كل رأس تتخصص في علاقة!",
  "wrong": [
   "الـ FFN مبيعملش مزج بين الكلمات.",
   "",
   "الـ Positional embeddings مبتحلش تعدد العلاقات.",
   "من غير Q و K مفيش انتباه أصلاً."
  ],
  "models": [
   "7.17"
  ],
  "ref": "Quiz 2 · Models 7.17"
 },
 {
  "id": "QZ2_7_18",
  "l": 67,
  "m": 8,
  "topic": "Why Transformer Suits MT",
  "q": "A research group develops a Transformer for neural machine translation. The model contains:\n•   An encoder that generates contextualized source representations.\n•   A decoder that predicts target tokens autoregressively.\n•   Positional embeddings in both components.\n•   Masked self-attention in the decoder.\n•   An additional attention mechanism connecting decoder and encoder representations.\nWhich statement best explains why this architecture is suitable for machine translation?",
  "opts": [
   "The encoder generates the target sentence, while the decoder only calculates positional embeddings.",
   "The decoder can access all future target tokens to improve translation accuracy.",
   "The encoder creates contextualized source representations, while the decoder uses previous target information and attends to source representations to generate target tokens.",
   "The encoder and decoder independently process the same sentence without exchanging information."
  ],
  "a": 2,
  "why": "الـ Transformer مناسب للترجمة لأن الـ Encoder بيعمل تمثيلات سياقية غنية للمصدر، والـ Decoder بيستعمل اللي اتولّد قبل كده ويرجع للـ Encoder بالـ Cross-Attention عشان يترجم صح!",
  "wrong": [
   "الـ Encoder بيقرا المصدر مش بيولّد الهدف.",
   "الـ Decoder ممنوع يشوف المستقبل بفضل الماسك.",
   "",
   "لازم يتبادلوا معلومات عبر الـ Cross-Attention."
  ],
  "models": [
   "7.18"
  ],
  "ref": "Quiz 2 · Models 7.18"
 },
 {
  "id": "QZ2_7_19",
  "l": 81,
  "m": 10,
  "topic": "Email Autocomplete: GPT vs BERT",
  "q": "A startup wants a feature that continues the user's half-written email sentence. They propose BERT\nbecause it is the strongest language-understanding model. What is the best response?",
  "opts": [
   "A decoder-only causal model fits better: it is trained to predict the next token from left context, which is exactly the autocomplete task, while BERT has no decoder and is not trained for this.",
   "Agreed: bidirectional context always gives better continuations.",
   "Use BERT but mask the last 15% of the email.",
   "Use BERT-Large, since more layers allow generation."
  ],
  "a": 0,
  "why": "تكملة إيميل بيتكتب دي مهمة توليد من الشمال لليمين (Autocomplete)، ودي شغلة Decoder-Only Causal model زي GPT، مش BERT اللي مفيهوش Decoder ومش متدرب يكمل جمل!",
  "wrong": [
   "",
   "السياق اليمين مش موجود وإنت لسه بتكتب الإيميل!",
   "حط [MASK] في الآخر دي حيلة ضعيفة مش توليد طبيعي.",
   "عدد الطبقات في BERT-Large مبيخليهوش Decoder للتوليد."
  ],
  "models": [
   "7.19"
  ],
  "ref": "Quiz 2 · Models 7.19"
 },
 {
  "id": "QZ2_7_20",
  "l": 75,
  "m": 10,
  "topic": "BERT vs ELMo Bidirectionality",
  "q": "A researcher argues: ELMo already uses both left and right context, so BERT's bidirectionality is not\nnew. What is the strongest rebuttal using the lecture?",
  "opts": [
   "ELMo uses a Transformer, BERT uses LSTMs.",
   "ELMo cannot handle the word bank.",
   "ELMo concatenates two separate left-to-right and right-to-left LSTMs (a shallow combination), while BERT fuses left and right context deeply in every layer.",
   "ELMo is trained on less text, nothing more."
  ],
  "a": 2,
  "why": "ELMo بيدمج دمج سطحي (shallow) لاتجاه L→R وR→L من LSTMs منفصلين في الآخر بس؛ أما BERT فبيدمج اليمين والشمال بعمق في كل طبقة من طبقات الـ Transformer!",
  "wrong": [
   "العكس! ELMo بيستخدم LSTM وBERT بيستخدم Transformer.",
   "ELMo بيعالج bank سياقيًا برضه.",
   "",
   "الفرق جوهري في المعمارية وعمق الدمج مش حجم الداتا بس."
  ],
  "models": [
   "7.20"
  ],
  "ref": "Quiz 2 · Models 7.20"
 },
 {
  "id": "QZ2_7_21",
  "l": 76,
  "m": 10,
  "topic": "MLM Loss Over All 100% Tokens",
  "q": "A developer masks 15% of tokens correctly but computes the cross-entropy loss over all positions. What\nis the most likely effect?",
  "opts": [
   "The model becomes autoregressive.",
   "Training becomes impossible because gradients vanish.",
   "The model learns NSP for free.",
   "The loss is diluted by the 85% of positions where the answer is simply the visible input token, so the learning signal for the hard masked positions is weakened."
  ],
  "a": 3,
  "why": "لو حسبت الـ Loss على 100% من الكلمات، الـ 85% اللي مكشوفين أصلًا سهل ينسخوا نفسهم فيخففوا (dilute) إشارة التعلم على الـ 15% المخفيين المهمين!",
  "wrong": [
   "وجود الماسك مش بيحوله لـ Autoregressive.",
   "التدرجات بتحسب عادي ومبتختفيش.",
   "الـ NSP ده تصنيف تاني بين جملتين.",
   ""
  ],
  "models": [
   "7.21"
  ],
  "ref": "Quiz 2 · Models 7.21"
 },
 {
  "id": "QZ2_8_4",
  "l": 45,
  "m": 6,
  "topic": "LSTM Cell vs Hidden State",
  "q": "What is a key distinction between the LSTM cell state and hidden state?",
  "opts": [
   "The cell state carries internal memory, while the hidden state is the exposed representation",
   "The hidden state is never used by later time steps",
   "The cell state is the model's loss value",
   "They are always identical by definition"
  ],
  "a": 0,
  "why": "الـ Cell state cₜ هي الذاكرة الداخلية طويلة المدى اللي ماشية على السير، أما الـ Hidden state hₜ فهي النسخة الظاهرة المتفلترة اللي بتخرج بره للخطوة أو الطبقة الجاية!",
  "wrong": [
   "",
   "الـ Hidden state بتُستخدم في الخطوة الجاية أكيد.",
   "الـ Cell state متجه ذاكرة مش قيمة الخسارة.",
   "الـ Hidden state = oₜ ⊙ tanh(cₜ) فمش متطابقين."
  ],
  "models": [
   "8.4"
  ],
  "ref": "Quiz 2 · Models 8.4"
 },
 {
  "id": "QZ2_8_5",
  "l": 45,
  "m": 6,
  "topic": "Sigmoid Gate Range",
  "q": "What range can a sigmoid gate output?",
  "opts": [
   "−1 to 1",
   "0 to 1",
   "0 to infinity",
   "−infinity to infinity"
  ],
  "a": 1,
  "why": "دالة الـ Sigmoid (σ) دايمًا مخرجها محصور بين 0 (اقفل تمامًا) و 1 (عدّي تمامًا)!",
  "wrong": [
   "−1 لـ 1 ده مدى الـ tanh.",
   "",
   "ReLU من 0 لـ ∞.",
   "الخطي من −∞ لـ ∞."
  ],
  "models": [
   "8.5"
  ],
  "ref": "Quiz 2 · Models 8.5"
 },
 {
  "id": "QZ2_8_6",
  "l": 45,
  "m": 6,
  "topic": "LSTM Two States",
  "q": "Which pair of states is maintained by an LSTM cell?",
  "opts": [
   "Hidden state and cell state",
   "Input state and label state",
   "Query state and key state",
   "Forward state and optimizer state"
  ],
  "a": 0,
  "why": "خلية الـ LSTM بتحافظ على حالتين مع بعض: Hidden state (hₜ) و Cell state (cₜ).",
  "wrong": [
   "",
   "مفيش الحاجات دي في الـ LSTM.",
   "Q و K دول بتوع الـ Attention.",
   "دول مش حالات الخلية."
  ],
  "models": [
   "8.6"
  ],
  "ref": "Quiz 2 · Models 8.6"
 },
 {
  "id": "QZ2_8_9",
  "l": 49,
  "m": 7,
  "topic": "Never Predicting EOS",
  "q": "A model generates a translation but never predicts EOS, continuing until a predefined maximum length.\nWhich problem does this indicate?",
  "opts": [
   "The model has failed to learn an appropriate termination behavior.",
   "The encoder has generated too many hidden states.",
   "The embedding dimension is too small by definition.",
   "The decoder is necessarily using beam search."
  ],
  "a": 0,
  "why": "لو الموديل بيكمل توليد لحد ما يخبط في الحد الأقصى ومش بيطلع <EOS>، معناه إنه فشل يتعلّم سلوك التوقف الصح (termination behavior)!",
  "wrong": [
   "",
   "عدد حالات الـ Encoder على قد جملة المصدر ومش السبب.",
   "الـ Embedding dim ملوش علاقة بـ EOS.",
   "الجريدي برضه ممكن ينسى EOS عادي."
  ],
  "models": [
   "8.9"
  ],
  "ref": "Quiz 2 · Models 8.9"
 },
 {
  "id": "QZ2_8_10",
  "l": 52,
  "m": 7,
  "topic": "Dropped Negation in Seq2Seq",
  "q": "A Seq2Seq decoder generates the following output: \"Please cancel the order.\" However,\nthe source message was: \"Please do not cancel the order.\" The model has generated a\nfluent sentence but changed the intended meaning. Which explanation is most\nreasonable?",
  "opts": [
   "The decoder is incapable of generating negative sentences.",
   "The model failed to preserve or correctly use important source information, particularly the negation.",
   "Seq2Seq models always remove negation during decoding.",
   "The source sentence must contain fewer tokens than the generated sentence."
  ],
  "a": 1,
  "why": "لما يطلع 'Cancel the order' بدل 'Do not cancel'، فرغم إن الجملة الإنجليزي شكلها سليم نحويًا (fluent)، الموديل فشل يحفظ المعلومة المهمة من المصدر وهي النفي (negation)!",
  "wrong": [
   "الـ Decoder يقدر يطلع نفي عادي لو انتبه للمصدر.",
   "",
   "أكيد مبيمسحش النفي دايمًا.",
   "الطول ملوش علاقة بمسح النفي."
  ],
  "models": [
   "8.10"
  ],
  "ref": "Quiz 2 · Models 8.10"
 },
 {
  "id": "QZ2_8_11",
  "l": 49,
  "m": 7,
  "topic": "Initializing Decoder with Encoder",
  "q": "A student initializes the decoder with the encoder's final hidden state and begins generating the target\nsentence. What is the purpose of this initialization in a basic Seq2Seq architecture?",
  "opts": [
   "It provides the decoder with information about the source sequence before target generation begins.",
   "It ensures the decoder generates the same number of tokens as the encoder.",
   "It prevents the decoder from using previously generated target tokens.",
   "It converts the source sentence directly into its final translation."
  ],
  "a": 0,
  "why": "تهيئة الـ Decoder بآخر حالة في الـ Encoder بتديله ملخص عن جملة المصدر عشان يبدأ يترجم بناءً عليها مش من الفراغ.",
  "wrong": [
   "",
   "ملهاش علاقة بتساوي الطول.",
   "الـ Decoder لسه بيستخدم الكلمات اللي ولدها.",
   "لسه الـ Decoder هيولّد كلمة بكلمة."
  ],
  "models": [
   "8.11"
  ],
  "ref": "Quiz 2 · Models 8.11"
 },
 {
  "id": "QZ2_8_12",
  "l": 53,
  "m": 7,
  "topic": "Attention Dynamic Focus",
  "q": "A translation system uses a traditional Seq2Seq architecture without attention. The decoder receives a\nfixed-size context vector representing the entire source sentence. The developers introduce attention to\nimprove translation quality. What is the main advantage of this modification?",
  "opts": [
   "It removes the need for an encoder because the decoder can directly access the source vocabulary.",
   "It allows the decoder to dynamically focus on different encoder hidden states at different decoding steps.",
   "It guarantees that every source word is translated exactly once.",
   "It forces the decoder to generate target words in the same order as the source words."
  ],
  "a": 1,
  "why": "أهم ميزة في إضافة Attention لـ Seq2Seq إن الـ Decoder يقدر يركز ديناميكيًا (dynamically focus) على حالات encoder مختلفة مع كل كلمة جديدة بيولّدها.",
  "wrong": [
   "الـ Encoder أساسي ولا يمكن الاستغناء عنه هنا.",
   "",
   "عادي كلمة تترجم مرتين أو متترجمش.",
   "الـ Attention بيكسر الترتيب الخطي وقت الحاجة."
  ],
  "models": [
   "8.12"
  ],
  "ref": "Quiz 2 · Models 8.12"
 },
 {
  "id": "QZ2_8_13",
  "l": 56,
  "m": 7,
  "topic": "Softmax Weight First Position",
  "q": "An attention mechanism has three scores: e = [2, 1, 0]. Using the approximation e2 = 7.389, e1 = 2.718,\nand e0 = 1, what is the approximate attention weight for the first position?",
  "opts": [
   "0.245",
   "0.665",
   "0.500",
   "0.090"
  ],
  "a": 1,
  "why": "هنا e²=7.389، e¹=2.718، e⁰=1 -> المجموع = 7.389 + 2.718 + 1 = 11.107. وزن أول موضع = 7.389 / 11.107 ≈ 0.665!",
  "wrong": [
   "0.245 ده وزن الموضع التاني (2.718 / 11.107).",
   "",
   "مش نص.",
   "0.090 ده وزن الموضع التالت (1 / 11.107)."
  ],
  "models": [
   "8.13"
  ],
  "ref": "Quiz 2 · Models 8.13"
 },
 {
  "id": "QZ2_8_14",
  "l": 56,
  "m": 7,
  "topic": "Context Vector Dimensionality",
  "q": "A translation system uses attention. The encoder produces five hidden states, each with dimension 64.\nThe decoder calculates attention weights over these states. What is the dimensionality of the resulting\ncontext vector?",
  "opts": [
   "5",
   "320",
   "64",
   "69"
  ],
  "a": 2,
  "why": "بنجمع 5 متجهات كل واحد طوله 64 بأوزانها (weighted sum)، فالجمع مبيغيّرش أبعاد المتجه — الناتج برضه متجه طوله 64!",
  "wrong": [
   "5 ده عدد حالات الـ Encoder (عدد الأوزان) مش طول الـ Context Vector.",
   "320 ده لو عملت Concat لكل الحالات، مش Weighted Sum!",
   "",
   "جمعت أبعاد ملهاش علاقة."
  ],
  "models": [
   "8.14"
  ],
  "ref": "Quiz 2 · Models 8.14"
 },
 {
  "id": "QZ2_8_15",
  "l": 55,
  "m": 7,
  "topic": "Higher Score -> Higher Weight",
  "q": "A query has scaled attention scores [1, 2]. Which position receives the higher softmax attention weight?",
  "opts": [
   "The first position.",
   "The second position.",
   "Both positions equally.",
   "Neither position."
  ],
  "a": 1,
  "why": "في Softmax للأرقام [1, 2]، التاني (2) أكبر من الأول (1)، فالتاني ياخد الوزن الأكبر (e² / (e¹+e²) ≈ 0.731).",
  "wrong": [
   "1 أصغر من 2.",
   "",
   "متساويين لو الدرجات متساوية.",
   "مجموعهم 1 فمستحيل الاتنين صفر."
  ],
  "models": [
   "8.15"
  ],
  "ref": "Quiz 2 · Models 8.15"
 },
 {
  "id": "QZ2_8_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n1   1   1   0   2   3\nQ = 2   0   K = 0   1   V = 4   1\n0   2   1   1   1   5",
  "opts": [
   "[1.99, 3.51]",
   "[2.50, 2.50]",
   "[3.51, 1.99]",
   "[2.99, 4.51]"
  ],
  "a": 0,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [1, 1, 2]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [0.707, 0.707, 1.414]. (3) طبّق Softmax تطلع الأوزان [0.248, 0.248, 0.503]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [1.99, 3.51]!",
  "wrong": [
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "8.16"
  ],
  "ref": "Quiz 2 · Models 8.16"
 },
 {
  "id": "QZ2_8_17",
  "l": 64,
  "m": 8,
  "topic": "Role of Residual Connections",
  "q": "An engineer removes residual connections from a deep Transformer architecture. After training, the\nmodel becomes harder to optimize, and its performance degrades. Which explanation best matches the\nrole of residual connections?",
  "opts": [
   "They introduce positional information into the input sequence.",
   "They convert attention scores into probabilities.",
   "They prevent the model from learning nonlinear transformations.",
   "They allow information from earlier representations to be added to the output of a layer, helping optimization."
  ],
  "a": 3,
  "why": "الـ Residual connections بتجمع مدخل الطبقة على مخرجها (X + Layer(X))، وده بيعمل طريق سريع للتدرجات وينعم التدريب في الموديلات العميقة!",
  "wrong": [
   "ده شغل Positional encoding.",
   "ده شغل Softmax.",
   "مش بتمنع اللاخطية، دي مجرد وصلة جمع.",
   ""
  ],
  "models": [
   "8.17"
  ],
  "ref": "Quiz 2 · Models 8.17"
 },
 {
  "id": "QZ2_8_18",
  "l": 59,
  "m": 8,
  "topic": "Why Different Linear Projections per Head",
  "q": "Why is it useful to apply different learned linear projections before calculating attention\nin multiple heads?",
  "opts": [
   "To ensure that all heads learn exactly the same attention distribution.",
   "To eliminate the need for value vectors.",
   "To guarantee that the model does not require positional encodings.",
   "To allow different heads to attend to different relationships or representation subspaces."
  ],
  "a": 3,
  "why": "وجود إسقاطات خطية (W_Q, W_K, W_V) مختلفة لكل رأس بيخلي كل رأس تتعلم تركز على نوع علاقة أو subspace مختلف (واحد للنحو، واحد للضمائر، إلخ)!",
  "wrong": [
   "إحنا عايزينهم مختلفين مش متطابقين.",
   "الـ Value vectors لسه مطلوبة في كل رأس.",
   "لسه محتاجين Positional encodings.",
   ""
  ],
  "models": [
   "8.18"
  ],
  "ref": "Quiz 2 · Models 8.18"
 },
 {
  "id": "QZ2_8_19",
  "l": 79,
  "m": 10,
  "topic": "BERT Extractive QA Setup",
  "q": "A company wants to answer employee questions by returning the exact sentence span from an HR\npolicy document. Which design matches BERT's extractive QA setup?",
  "opts": [
   "Input [CLS] Question [SEP] Passage [SEP]; predict start and end token positions in the passage.",
   "Input a single sentence; apply a linear layer on [CLS] to output yes/no.",
   "Input the passage only; apply a linear layer on every token for NER-style tags.",
   "Input two passages; predict IsNext/NotNext."
  ],
  "a": 0,
  "why": "في استخراج إجابة حرفية (Extractive QA زي SQuAD) بندخل لـ BERT: [CLS] Question [SEP] Passage [SEP] وبنطلع رأس Start ورأس End يحددوا بداية ونهاية المقطع جوه الفقرة!",
  "wrong": [
   "",
   "ده تصنيف جملة واحدة زي SST-2.",
   "ده وسم كلمات زي NER.",
   "ده وصف NSP في التدريب المسبق."
  ],
  "models": [
   "8.19"
  ],
  "ref": "Quiz 2 · Models 8.19"
 },
 {
  "id": "QZ2_8_20",
  "l": 75,
  "m": 10,
  "topic": "Transformer -> BERT Changes",
  "q": "Which option correctly lists the changes from the original Transformer to BERT?",
  "opts": [
   "Keep the decoder stack; remove the encoder; add causal masking.",
   "Keep the encoder stack (unmasked self-attention + FFN); remove the decoder and cross-attention; add segment embeddings and [CLS]/[SEP].",
   "Keep both stacks; replace cross-attention with segment embeddings.",
   "Keep the encoder; remove the FFN; add a softmax over the vocabulary at every layer."
  ],
  "a": 1,
  "why": "عشان نحول الـ Transformer الأصلي لـ BERT: سيبنا الـ Encoder stack (unmasked self-attention + FFN)، شلنا الـ Decoder و Cross-Attention، وزوّدنا Segment embeddings و[CLS]/[SEP]!",
  "wrong": [
   "الـ Decoder-only + Causal mask ده GPT مش BERT.",
   "",
   "شلنا الـ Decoder والـ Cross-Attention تمامًا.",
   "الـ FFN أساسي في كل طبقة Encoder."
  ],
  "models": [
   "8.20"
  ],
  "ref": "Quiz 2 · Models 8.20"
 },
 {
  "id": "QZ2_8_21",
  "l": 78,
  "m": 10,
  "topic": "RoBERTa Dropping NSP",
  "q": "RoBERTa used 10x more data, trained longer, and dropped NSP. What is the most reasonable\ninterpretation?",
  "opts": [
   "NSP is the main reason BERT works, so removing it needed more data to compensate.",
   "Dropping NSP was done to make the model generative.",
   "NSP does not appear to be essential; scale and training length carry much of the gain.",
   "Dropping NSP proves that sentence-pair tasks cannot be solved by BERT."
  ],
  "a": 2,
  "why": "RoBERTa زود الداتا 10× ودرّب أطول وشال الـ NSP وحقق نتائج أحسن! ده يثبت إن NSP مش أساسي وإن حجم الداتا ومدة التدريب هم اللي شالوا معظم الكفاءة.",
  "wrong": [
   "النتائج اتحسنت بدون NSP مش إنه كان السبب.",
   "RoBERTa لسه Encoder-only للتصنيف والفهم مش توليد.",
   "",
   "RoBERTa حل مهام أزواج الجمل NLI بامتياز من غير NSP."
  ],
  "models": [
   "8.21"
  ],
  "ref": "Quiz 2 · Models 8.21"
 },
 {
  "id": "QZ2_9_4",
  "l": 45,
  "m": 6,
  "topic": "Why Sigmoid in LSTM Gates",
  "q": "Why do LSTMs often use sigmoid activations in their gates?",
  "opts": [
   "To produce gate values that can regulate information flow",
   "To guarantee every value is negative",
   "To normalize each sequence to unit length",
   "To compute a probability distribution over vocabulary"
  ],
  "a": 0,
  "why": "عشان دالة Sigmoid بتطلع أرقام من 0 لـ 1 فبتشتغل زي البوابة: 0 يعني امنع، 1 يعني افتح وعدّي المعلومات!",
  "wrong": [
   "",
   "الـ Sigmoid كلها موجبة بين 0 و 1.",
   "التطبيع لطول الوحدة ده L2 norm.",
   "توزيع القاموس بيستخدم Softmax."
  ],
  "models": [
   "9.4"
  ],
  "ref": "Quiz 2 · Models 9.4"
 },
 {
  "id": "QZ2_9_9",
  "l": 52,
  "m": 7,
  "topic": "Traditional Seq2Seq on 60-Word Manuals",
  "q": "Why does traditional seq2seq (without attention) degrade sharply on 60-word technical\nmanuals?",
  "opts": [
   "It forces source length N to equal target length M on every translated sentence.",
   "It packs the entire source sentence into one final encoder vector without revisiting it.",
   "It disconnects the encoder parameters from decoder cross-entropy loss during training.",
   "It cannot emit an end-of-sequence marker when generating long technical sentences."
  ],
  "a": 1,
  "why": "على الكتيّبات الطويلة (60 كلمة)، الـ Seq2Seq العادي بيعصر الجملة كلها في آخر متجه بس من غير ما يرجع لها (Information Bottleneck) فينهار!",
  "wrong": [
   "عادي N و M يختلفوا في Seq2Seq.",
   "",
   "التدريب لسه End-to-End متصل بالـ Loss.",
   "لسه يقدر يطلع EOS عادي."
  ],
  "models": [
   "9.9"
  ],
  "ref": "Quiz 2 · Models 9.9"
 },
 {
  "id": "QZ2_9_10",
  "l": 49,
  "m": 7,
  "topic": "Why MT Lengths Differ in Seq2Seq",
  "q": "A Seq2Seq model is trained to translate English sentences into Arabic. The training data contains\nsentences with different source and target lengths. Which property of the architecture makes this\npossible?",
  "opts": [
   "The decoder must generate exactly one target token for every source token.",
   "The encoder removes all source words that do not have direct translations.",
   "The decoder generates the target sequence autoregressively, allowing its length to differ from the source sequence.",
   "The encoder and decoder must always contain the same number of layers."
  ],
  "a": 2,
  "why": "لأن الـ Decoder بيولّد الترجمة كلمة بكلمة (autoregressively) لحد ما يختار يتوقف بـ <EOS>، فطول الهدف ممكن يختلف براحته عن طول المصدر!",
  "wrong": [
   "ملوش علاقة بعدد كلمات واحد لواحد.",
   "الـ Encoder مش بيمسح كلمات.",
   "",
   "عدد الطبقات ممكن يختلف عادي."
  ],
  "models": [
   "9.10"
  ],
  "ref": "Quiz 2 · Models 9.10"
 },
 {
  "id": "QZ2_9_11",
  "l": 49,
  "m": 7,
  "topic": "Removing EOS from Target Training",
  "q": "A Seq2Seq model uses an encoder and decoder, but the developer removes the special end-of-sequence\ntoken from the target training data. Which problem is most likely?",
  "opts": [
   "The encoder can no longer calculate hidden states.",
   "The decoder loses an explicit learned signal indicating when a generated sequence should terminate.",
   "The model becomes unable to use teacher forcing.",
   "The decoder is forced to generate one token for every source token."
  ],
  "a": 1,
  "why": "لو شلت <EOS> من داتا التدريب، الـ Decoder هيفقد الإشارة المتعلّمة اللي بتقوله إمتى يقف توليد (termination signal)!",
  "wrong": [
   "الـ Encoder بيشتغل على جملة المصدر ملوش دعوة بـ EOS الهدف.",
   "",
   "الـ Teacher forcing لسه شغال على باقي الكلمات.",
   "مفيش إجبار على تساوي الأطوال."
  ],
  "models": [
   "9.11"
  ],
  "ref": "Quiz 2 · Models 9.11"
 },
 {
  "id": "QZ2_9_12",
  "l": 55,
  "m": 7,
  "topic": "Attention Resolving River Bank",
  "q": "A translation model generates the word \"bank\" while translating a sentence about a river. The source\nsentence contains the phrase \"near the river bank\". How does attention help the decoder generate the\nappropriate translation?",
  "opts": [
   "It selects the most frequent translation of \"bank\" from the vocabulary.",
   "It removes all source words unrelated to the target word before encoding.",
   "It assigns higher attention to relevant encoder states based on their compatibility with the current decoder state.",
   "It forces the decoder to translate every source word in its original position."
  ],
  "a": 2,
  "why": "وهو بيترجم كلمة bank، الـ Attention بيدي أوزان عالية لكلمات السياق في الـ Encoder زي river اللي متوافقة مع حالة الـ Decoder الحالية فبيترجمها 'ضفة' صح!",
  "wrong": [
   "مش مجرد أشهر كلمة في القاموس.",
   "الـ Encoder مش بيمسح الكلمات غير المتعلقة.",
   "",
   "بيسمح بإعادة الترتيب عادي."
  ],
  "models": [
   "9.12"
  ],
  "ref": "Quiz 2 · Models 9.12"
 },
 {
  "id": "QZ2_9_13",
  "l": 56,
  "m": 7,
  "topic": "Normalize Exp (4,2,1,1)",
  "q": "At decoder step t, a 4-token source sentence produces encoder hidden states s1 = (2, 0), s2 = (0, 4), s3 =\n(4, 2), s4 = (2, 6). Comparing current decoder state ht with each sk yields exponentiated attention scores\nexp(score(ht, sk)) = (4, 2, 1, 1). What are the normalized attention weights (a1(t), a2(t), a3(t), a4(t))?",
  "opts": [
   "(0.25, 0.25, 0.25, 0.25)",
   "(0.40, 0.20, 0.10, 0.10)",
   "(4.00, 2.00, 1.00, 1.00)",
   "(0.50, 0.25, 0.125, 0.125)"
  ],
  "a": 3,
  "why": "هنا القيم بالفعل بعد الـ exp: (4, 2, 1, 1)! اجمعهم = 4+2+1+1 = 8. اقسم على 8 يطلع (0.50, 0.25, 0.125, 0.125)!",
  "wrong": [
   "متساوية بس لو القيم متساوية.",
   "قسمت على 10 بدل 8!",
   "نسيت تقسم على المجموع 8!",
   ""
  ],
  "models": [
   "9.13"
  ],
  "ref": "Quiz 2 · Models 9.13"
 },
 {
  "id": "QZ2_9_14",
  "l": 55,
  "m": 7,
  "topic": "Attention Weights Interpretability Caveat",
  "q": "A student claims that attention weights represent the exact percentage of meaning contributed by each\nsource word to the generated target word. Which response is most accurate?",
  "opts": [
   "Correct, because attention weights directly measure semantic importance in a mathematically exact way.",
   "Correct, because an attention weight of 0.8 means the source word contributes exactly 80% of the target word's meaning.",
   "Incorrect, because attention weights are only used during training and have no role during inference.",
   "Incorrect, because attention weights indicate how the model distributes attention over encoder states, but should not automatically be interpreted as exact measures of semantic contribution."
  ],
  "a": 3,
  "why": "تصحيح مهم: أوزان الانتباه بتورينا الموديل وزّع تركيزه إزاي على حالات الـ Encoder، بس مش بالضرورة نعتبرها نسبة رياضية مطلقة لتفسير مساهمة المعنى!",
  "wrong": [
   "مش مقياس دلالي رياضي مطلق للمعنى.",
   "0.8 لا تعني حرفيًا 80% من المعنى؛ فيه طبقات تانية.",
   "الأوزان بتتحسب في التدريب والاختبار الاتنين.",
   ""
  ],
  "models": [
   "9.14"
  ],
  "ref": "Quiz 2 · Models 9.14"
 },
 {
  "id": "QZ2_9_15",
  "l": 58,
  "m": 8,
  "topic": "Self-Attention Long Subject-Verb",
  "q": "Consider the sentence: \"The book that the students borrowed was interesting.\" A Transformer needs to\nbuild a contextual representation for \"was\". How can self-attention help?",
  "opts": [
   "It allows \"was\" to incorporate information from relevant tokens across the sentence, potentially including \"book\".",
   "It restricts \"was\" to attending only to the immediately preceding word.",
   "It replaces \"was\" with the most frequent verb in the dataset.",
   "It assigns the same representation to \"was\" in every sentence."
  ],
  "a": 0,
  "why": "في 'The book that the students borrowed was interesting'، الـ Self-Attention بتربط 'was' مباشرة بـ 'book' في خطوة واحدة O(1) مهما كانت بعيدة!",
  "wrong": [
   "",
   "الانتباه في الـ Encoder بيشوف الجملة كلها مش الكلمة اللي قبله بس.",
   "مبيبدلهاش بأشهر فعل.",
   "بيبني تمثيل سياقي مختلف لكل جملة."
  ],
  "models": [
   "9.15"
  ],
  "ref": "Quiz 2 · Models 9.15"
 },
 {
  "id": "QZ2_9_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention\noutput corresponding to the first token?\n2   -1   1   0   3   2\nQ = 1   1   K = 0   1   V = 1   4\n0   1   1   -1   5   0",
  "opts": [
   "[3.50, 1.50]",
   "[4.21, 0.79]",
   "[2.21, 1.79]",
   "[4.00, 2.00]"
  ],
  "a": 1,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [2, -1, 3]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [1.414, -0.707, 2.121]. (3) طبّق Softmax تطلع الأوزان [0.318, 0.038, 0.644]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [4.21, 0.79]!",
  "wrong": [
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "9.16"
  ],
  "ref": "Quiz 2 · Models 9.16"
 },
 {
  "id": "QZ2_9_17",
  "l": 66,
  "m": 8,
  "topic": "Transformer Encoder Final Outputs",
  "q": "A Transformer encoder processes a sentence containing four tokens. After passing through several\nencoder layers, what do the final token representations represent?",
  "opts": [
   "Contextualized representations in which each token can incorporate information from other tokens.",
   "Four independent static word embeddings that never incorporate surrounding context.",
   "One probability distribution representing the next four tokens.",
   "Four decoder states that can only attend to previous positions."
  ],
  "a": 0,
  "why": "بعد ما الكلمات تعدي على طبقات الـ Transformer Encoder، المخرج النهائي بيكون تمثيلات سياقية غنية (contextualized representations) لكل توكن شايلة معلومات الجملة كلها!",
  "wrong": [
   "",
   "التمثيل الثابت مبيفهمش السياق.",
   "مش توزيع احتمالات الكلمات الأربعة الجاية.",
   "حالات الديكودر السببية دي في GPT/Decoder."
  ],
  "models": [
   "9.17"
  ],
  "ref": "Quiz 2 · Models 9.17"
 },
 {
  "id": "QZ2_9_18",
  "l": 62,
  "m": 8,
  "topic": "Removing Positional Encoding Effect",
  "q": "A student removes positional encodings from a Transformer encoder but keeps self-attention, FFN,\nresidual connections, and layer normalization unchanged. What is the main consequence?",
  "opts": [
   "The model loses the ability to calculate dot products.",
   "The model cannot calculate value vectors.",
   "The model automatically becomes an autoregressive language model.",
   "The model has no explicit information about token positions and may treat different token orderings as equivalent."
  ],
  "a": 3,
  "why": "لو شلت الـ Positional Encodings من الـ Encoder، الموديل مش هيعرف الترتيب خالص وهيعامل الجمل المتشقلبة كأنها متساوية (Bag of Words)!",
  "wrong": [
   "الضرب القياسي لسه شغال عادي.",
   "متجهات V لسه بتتحسب عادي.",
   "مبيتحولش لسببي إلا لو حطينا Causal Mask.",
   ""
  ],
  "models": [
   "9.18"
  ],
  "ref": "Quiz 2 · Models 9.18"
 },
 {
  "id": "QZ2_9_19",
  "l": 63,
  "m": 8,
  "topic": "Why FFN is Necessary",
  "q": "A student claims that the FFN layer in a Transformer is unnecessary because self-attention already\ncombines information from different tokens. Which response is most accurate?",
  "opts": [
   "The FFN calculates the attention weights between all tokens.",
   "The FFN replaces the key and value projections.",
   "The FFN provides nonlinear transformations of each token representation, complementing the information mixing performed by attention.",
   "The FFN is responsible for preventing access to future tokens."
  ],
  "a": 2,
  "why": "الـ Self-Attention مجرد متوسطات موزونة (خطية)، فبنحتاج الـ FFN عشان يطبق تحويلات غير خطية (nonlinear transformations) على كل توكن ويدي قدرة تعلم عميقة!",
  "wrong": [
   "الـ Self-Attention هو اللي بيحسب أوزان الانتباه.",
   "الـ K و V ليهم مصفوفات W_K, W_V.",
   "",
   "منع المستقبل ده شغل Causal Mask."
  ],
  "models": [
   "9.19"
  ],
  "ref": "Quiz 2 · Models 9.19"
 },
 {
  "id": "QZ2_9_20",
  "l": 75,
  "m": 10,
  "topic": "Missing Segment Embeddings in NLI",
  "q": "A student builds an NLI model with the input [CLS] S1 [SEP] S2 [SEP] but forgets to add segment\nembeddings. What is the best prediction?",
  "opts": [
   "The model cannot run at all.",
   "The explicit A/B marking is lost; the model must infer sentence membership indirectly from [SEP] and position, which likely hurts sentence-pair tasks.",
   "It will automatically learn to generate S2.",
   "Nothing changes, because segment embeddings only matter for single sentences."
  ],
  "a": 1,
  "why": "لو نسيت Segment embeddings في مهمة زوج جمل [CLS] S1 [SEP] S2 [SEP]، الموديل مش هيموت بس هيفقد الإشارة الصريحة اللي بتفرق الجملة A عن B وده غالباً يضعف الأداء!",
  "wrong": [
   "هيشتغل برمجياً عادي لأن الكل مجموع بنفس الأبعاد.",
   "",
   "BERT مش بيولّد S2.",
   "في مهام الجملتين Segment Embeddings مهمة للفصل بين A و B."
  ],
  "models": [
   "9.20"
  ],
  "ref": "Quiz 2 · Models 9.20"
 },
 {
  "id": "QZ2_9_21",
  "l": 76,
  "m": 10,
  "topic": "100% [MASK] Mismatch Critique",
  "q": "A student implements MLM but replaces every selected token with [MASK] (100%, no random or\nunchanged cases). The model pre-trains fine, but token-level fine-tuning is weaker than expected. Best\nexplanation?",
  "opts": [
   "Pre-training never exposed the model to real, uncorrupted tokens at the positions that matter, and [MASK] never appears at fine-tuning time, so there is a train/fine-tune mismatch.",
   "100% masking makes the softmax overflow.",
   "The model has learned to ignore segment embeddings.",
   "Masking 100% of the selected tokens turns MLM into NSP."
  ],
  "a": 0,
  "why": "لو استبدلت الـ 15% كلهم بـ [MASK] (100% بدل 80-10-10)، الموديل وقت التدريب مش بيشوف كلمات سليمة في المواضع المتعلمة، ووقت الـ Fine-tuning مفيش [MASK] أصلاً، فيحصل فجوة (train/fine-tune mismatch)!",
  "wrong": [
   "",
   "الماسك مبيعملش overflow في Softmax.",
   "مفيش علاقة بالـ Segment embeddings.",
   "الـ NSP مهمة منفصلة على [CLS]."
  ],
  "models": [
   "9.21"
  ],
  "ref": "Quiz 2 · Models 9.21"
 },
 {
  "id": "QZ2_10_9",
  "l": 51,
  "m": 7,
  "topic": "Autoregressive Factorization Formula",
  "q": "Which probability factorization correctly describes autoregressive conditioned\nprediction in a seq2seq decoder?",
  "opts": [
   "P(Y | X) = ∏i=1|Y| P(yi | X)",
   "P(y | X) for a single target class label y",
   "P(Y | X) = ∏i=1|Y| P(yi | yi+1, ..., y|Y|)",
   "P(Y | X) = ∏i=1|Y| P(yi | X, y1, ..., yi−1)"
  ],
  "a": 3,
  "why": "القانون الصحيح للـ Autoregressive Seq2Seq: P(Y|X) = ∏ P(yᵢ | X, y₁, ..., yᵢ₋₁) — يعني كل كلمة مشروطة بالمصدر X وبكل كلمات الهدف اللي طلعت قبلها!",
  "wrong": [
   "هنا نسى الاعتماد على الكلمات السابقة y₁..yᵢ₋₁.",
   "دي حالة تصنيف فئة واحدة y.",
   "هنا معتمد على المستقبل yᵢ₊₁!",
   ""
  ],
  "models": [
   "10.9"
  ],
  "ref": "Quiz 2 · Models 10.9"
 },
 {
  "id": "QZ2_10_10",
  "l": 51,
  "m": 7,
  "topic": "Conditioned on Source + Target Prefix",
  "q": "A model is trained on the following examples: Input: \"How are you?\" → Target: \"I am fine.\" and Input:\n\"Where are you?\" → Target: \"I am here.\" During inference, the decoder generates \"I am\" and must\nchoose the next word. Which information should influence this decision?",
  "opts": [
   "Only the frequency of \"fine\" in the entire training dataset.",
   "Only the first word of the source sentence.",
   "Only the previous decoder token, without considering the source.",
   "The encoded source information and the previously generated target sequence."
  ],
  "a": 3,
  "why": "الـ Decoder عشان يختار الكلمة بعد 'I am' (هل هي fine ولا here؟) لازم يرجع يبص على تمثيل جملة المصدر ('How' ولا 'Where') وكمان الكلمات اللي اتكتبت قبل كده ('I am')!",
  "wrong": [
   "التكرار العام مش هيفرق How عن Where.",
   "مش أول كلمة بس؛ السياق كله.",
   "لو تجاهل المصدر هيتوه ومش هيعرف المستخدم سأل عن إيه.",
   ""
  ],
  "models": [
   "10.10"
  ],
  "ref": "Quiz 2 · Models 10.10"
 },
 {
  "id": "QZ2_10_11",
  "l": 55,
  "m": 7,
  "topic": "Attention Weights Without Softmax",
  "q": "A researcher uses attention scores directly as context-vector weights without applying softmax. What is\nthe most likely issue?",
  "opts": [
   "The weights are not necessarily normalized and may not form a probability distribution.",
   "The context vector must always become zero.",
   "The encoder states become one-hot vectors.",
   "The decoder automatically switches to greedy search."
  ],
  "a": 0,
  "why": "من غير Softmax، درجات التشابه الخام ممكن تبقى سالبة ومش مطبّعة، ومش هتعمل توزيع احتمالي مجموعُه 1!",
  "wrong": [
   "",
   "مش شرط تبقى صفر.",
   "ملوش علاقة بـ One-hot.",
   "البحث الجريدي مرحلة تانية في التوليد."
  ],
  "models": [
   "10.11"
  ],
  "ref": "Quiz 2 · Models 10.11"
 },
 {
  "id": "QZ2_10_12",
  "l": 55,
  "m": 7,
  "topic": "Shifting Attention Weights Across Steps",
  "q": "A Seq2Seq model uses attention at every decoder step. At one step, the attention weights are (0.10, 0.15,\n0.60, 0.15). At the next step, they become (0.50, 0.20, 0.10, 0.20). What does this change indicate?",
  "opts": [
   "The encoder has changed its hidden states between decoder steps.",
   "The decoder is dynamically focusing on different source positions as it generates different target tokens.",
   "The model has permanently removed the third encoder state.",
   "The attention mechanism is producing invalid probability distributions."
  ],
  "a": 1,
  "why": "تغيّر الأوزان من (0.10, 0.15, 0.60, 0.15) لـ (0.50, 0.20, 0.10, 0.20) بين خطوتين بيدل على إن الـ Decoder بيركز ديناميكيًا على مواضع مصدر مختلفة مع كل كلمة جديدة!",
  "wrong": [
   "حالات الـ Encoder ثابتة ومبتتغيرش أثناء فك الشفرة.",
   "",
   "مفيش مسح لحالات الـ Encoder.",
   "مجموع الاتنين = 1.00 فالتوزيع سليم تمامًا!"
  ],
  "models": [
   "10.12"
  ],
  "ref": "Quiz 2 · Models 10.12"
 },
 {
  "id": "QZ2_10_13",
  "l": 56,
  "m": 7,
  "topic": "Context Vector 4-State Calc",
  "q": "At decoder step t, a 4-token source sentence produces encoder hidden states s1 = (2, 0), s2 = (0, 4), s3 =\n(4, 2), s4 = (2, 6) with normalized attention weights (0.50, 0.25, 0.125, 0.125). What is the exact context\nvector c(t) = Σk=14 ak(t) sk ?",
  "opts": [
   "(1.75, 2.00)",
   "(14.00, 16.00)",
   "(2.00, 3.00)",
   "(1.40, 1.60)"
  ],
  "a": 0,
  "why": "0.5×(2,0) + 0.25×(0,4) + 0.125×(4,2) + 0.125×(2,6) = (1+0+0.5+0.25, 0+1+0.25+0.75) = (1.75, 2.00).",
  "wrong": [
   "",
   "نسيت تقسم على مجموع الأسس 8.",
   "حساب غلط.",
   "تقريب/جمع غلط."
  ],
  "models": [
   "10.13"
  ],
  "ref": "Quiz 2 · Models 10.13"
 },
 {
  "id": "QZ2_10_14",
  "l": 54,
  "m": 7,
  "topic": "Additive vs Dot-Product Attention",
  "q": "In an additive attention mechanism, the alignment score is calculated using a learned neural network\nthat combines the decoder state and encoder hidden state. How does this differ from basic dot-product\nattention?",
  "opts": [
   "Additive attention does not require encoder hidden states.",
   "Additive attention uses a learned scoring function rather than relying directly on the dot product between the two states.",
   "Dot-product attention can only be used with convolutional neural networks.",
   "Dot-product attention always produces uniform attention weights."
  ],
  "a": 1,
  "why": "الـ Additive Attention بتستخدم شبكة عصبية متعلّمة (W₁, W₂, v) عشان تحسب التوافق بدل ما تضرب المتجهين في بعض مباشرة (dot product).",
  "wrong": [
   "الـ Additive لسه محتاجة حالات الـ Encoder أكيد.",
   "",
   "الـ Dot-product شغال في Seq2Seq وTransformers مش CNN بس.",
   "مبيطلعش أوزان متساوية إلا لو الدرجات متساوية."
  ],
  "models": [
   "10.14"
  ],
  "ref": "Quiz 2 · Models 10.14"
 },
 {
  "id": "QZ2_10_15",
  "l": 55,
  "m": 7,
  "topic": "Softmax on [2, 0, -2]",
  "q": "A model calculates attention scores for three positions as [2, 0, -2]. Which statement is correct after\napplying softmax?",
  "opts": [
   "The first position receives the highest weight.",
   "The second position receives the highest weight.",
   "The third position receives the highest weight.",
   "All positions receive equal weights."
  ],
  "a": 0,
  "why": "أكبر درجة في [2, 0, −2] هي أول موضع (2)، فبعد الـ Softmax هياخد أعلى وزن!",
  "wrong": [
   "",
   "0 أقل من 2.",
   "−2 أصغر رقم هياخد أقل وزن.",
   "الدرجات مختلفة فالأوزان مختلفة."
  ],
  "models": [
   "10.15"
  ],
  "ref": "Quiz 2 · Models 10.15"
 },
 {
  "id": "QZ2_10_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Given the following Query (Q), Key (K), and Value (V) matrices, what is the attention output\ncorresponding to the first token?\n1   2   1   1   2   1\nQ = 2   2   K = 0   1   V = 3   5\n1   0   1   0   4   2",
  "opts": [
   "[2.56, 2.28]",
   "[3.00, 3.00]",
   "[2.28, 2.56]",
   "[3.56, 3.28]"
  ],
  "a": 0,
  "why": "بالترتيب يا هندسة: (1) اضرب أول صف في Q في كل صفوف K عشان نجيب Q₁·Kᵀ = [3, 2, 1]. (2) اقسم على √dₖ = √2 ≈ 1.414 يطلع [2.121, 1.414, 0.707]. (3) طبّق Softmax تطلع الأوزان [0.576, 0.284, 0.140]. (4) اضرب كل وزن في صف الـ Value المقابل واجمعهم يطلع الناتج [2.56, 2.28]!",
  "wrong": [
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "10.16"
  ],
  "ref": "Quiz 2 · Models 10.16"
 },
 {
  "id": "QZ2_10_17",
  "l": 79,
  "m": 10,
  "topic": "Why BERT Can't Generate Naturally",
  "q": "Why does the lecture say BERT cannot generate text naturally?",
  "opts": [
   "It has too few parameters to store a vocabulary.",
   "WordPiece cannot represent words that need generation.",
   "It has no decoder and is trained with bidirectional masked prediction, not left-to-right next- token prediction.",
   "Segment embeddings prevent the model from predicting new tokens."
  ],
  "a": 2,
  "why": "BERT مفيهوش Decoder، ومتدرب على توقع كلمات مخفية ثنائي الاتجاه (MLM) مش على التنبؤ بالكلمة الجاية من الشمال لليمين (causal left-to-right LM)!",
  "wrong": [
   "عنده بارامترات كتير جدًا (110M–340M).",
   "WordPiece يقدر يمثل أي كلمة.",
   "",
   "الـ Segment embeddings مش مانع للتوليد."
  ],
  "models": [
   "10.17"
  ],
  "ref": "Quiz 2 · Models 10.17"
 },
 {
  "id": "QZ2_10_18",
  "l": 79,
  "m": 10,
  "topic": "Exploiting BERT on 500 Reviews",
  "q": "A small company has only 500 labeled movie reviews but millions of unlabeled sentences. Which\napproach best exploits the BERT paradigm?",
  "opts": [
   "Train a Transformer from scratch on the 500 reviews.",
   "Start from a pre-trained BERT (learned from unlabeled text via MLM/NSP) and fine-tune it with a linear head on [CLS] using the 500 labeled reviews.",
   "Run only NSP on the reviews and skip fine-tuning.",
   "Use a start/end span head, since reviews are long."
  ],
  "a": 1,
  "why": "عندك 500 مراجعة مصنفة بس؟ يبقى مستحيل تدرب Transformer من الصفر! ابدأ بـ Pre-trained BERT (فاهم اللغة من ملايين الجمل) واعمله Fine-tuning برأس تصنيف خطية فوق [CLS]!",
  "wrong": [
   "500 مثال مش كفاية لتدريب Transformer من الصفر.",
   "",
   "NSP لوحدها مش بتصنف Sentiment من غير Fine-tuning.",
   "Start/End span بتاع QA مش تصنيف مراجعة كاملة."
  ],
  "models": [
   "10.18"
  ],
  "ref": "Quiz 2 · Models 10.18"
 },
 {
  "id": "QZ2_10_19",
  "l": 65,
  "m": 8,
  "topic": "Layer Normalization Definition",
  "q": "During training, an engineer notices unstable activation distributions in a Transformer. Which operation\nis specifically designed to normalize features within an individual sequence element?",
  "opts": [
   "Batch normalization across all tokens in the entire dataset.",
   "Softmax across all attention heads.",
   "Positional encoding across the sequence dimension.",
   "Layer normalization across features within the same minibatch element."
  ],
  "a": 3,
  "why": "الـ Layer Normalization بتطبّع القيم عبر الخصائص (features) داخل كل عنصر لوحده في الدفعة (within the same minibatch element)، عكس BatchNorm اللي بيطبّع عبر الدفعة كلها!",
  "wrong": [
   "الـ BatchNorm عبر الدفعة، والسؤال بيقول داخل العنصر الواحد.",
   "الـ Softmax بيحوّل لاحتمالات مش تطبيع تنشيطات.",
   "ده شغل Positional Encoding.",
   ""
  ],
  "models": [
   "10.19"
  ],
  "ref": "Quiz 2 · Models 10.19"
 },
 {
  "id": "QZ2_10_20",
  "l": 58,
  "m": 8,
  "topic": "Replacing V with K in Output Sum",
  "q": "A researcher replaces the weighted sum of value vectors with a weighted sum of key vectors. Which\noriginal function of self-attention is being changed?",
  "opts": [
   "The mechanism that calculates similarity between queries and keys.",
   "The mechanism that aggregates information from the value vectors to construct the attention output.",
   "The mechanism that introduces positional information.",
   "The mechanism that adds residual connections."
  ],
  "a": 1,
  "why": "الضرب في الأوزان هو مرحلة تجميع المحتوى من مصفوفة القيم V؛ لو بدّلت V بـ K يبقى إنت غيّرت آلية تجميع المعلومات لتكوين المخرج النهائي!",
  "wrong": [
   "التشابه لسه بيتحسب بـ QKᵀ.",
   "",
   "ملهاش دعوة بالترتيب.",
   "الـ Residual connections ملهاش علاقة بـ V."
  ],
  "models": [
   "10.20"
  ],
  "ref": "Quiz 2 · Models 10.20"
 },
 {
  "id": "QZ2_10_21",
  "l": 75,
  "m": 10,
  "topic": "Why BERT-Large is 3x Params not 2x",
  "q": "BERT-Base has 12 layers, hidden size 768, 110M parameters. BERT-Large has 24 layers, hidden size\n1024, 340M parameters. Why is the parameter count about 3x and not about 2x?",
  "opts": [
   "Layers double, and per-layer weight matrices grow roughly with the square of the hidden size (about 1.8x), so the stack grows by about 3.5x; embeddings grow less, bringing the total to about 3x.",
   "BERT-Large adds a decoder stack.",
   "BERT-Large triples the WordPiece vocabulary.",
   "BERT-Large uses three times as many attention heads per layer."
  ],
  "a": 0,
  "why": "الطبقات اتضاعفت (12→24 = 2×)، وكمان البُعد زاد من 768 لـ 1024 والمصفوفات جوه كل طبقة بتكبر مع مربع البُعد ((1024/768)² ≈ 1.78×)! فـ 2 × 1.78 ≈ 3.5× للطبقات، ومع الـ embeddings المحصلة الكلية ≈ 3× (110M → 340M)!",
  "wrong": [
   "",
   "BERT-Large لسه Encoder-only مفيهوش Decoder.",
   "القاموس 30K في الاتنين.",
   "عدد الرؤوس زاد من 12 لـ 16 (مش 3×) وبيلعبش دور الأساسي في الكتلة."
  ],
  "models": [
   "10.21"
  ],
  "ref": "Quiz 2 · Models 10.21"
 },
 {
  "id": "QZ2_11_9",
  "l": 55,
  "m": 7,
  "topic": "Highest Weight in [0.1, 0.2, 0.5, 0.2]",
  "q": "An attention mechanism produces weights [0.1, 0.2, 0.5, 0.2]. What does this distribution\nindicate?",
  "opts": [
   "The third encoder position receives the highest attention.",
   "The first encoder position receives the highest attention.",
   "All positions receive equal attention.",
   "The decoder ignores the encoder representations."
  ],
  "a": 0,
  "why": "أكبر رقم في [0.1, 0.2, 0.5, 0.2] هو 0.5 في الخانة التالتة، يبقى تالت موضع في الـ Encoder واخد أعلى انتباه!",
  "wrong": [
   "",
   "الموضع الأول واخد 0.1 بس.",
   "الأوزان مش متساوية.",
   "مفيش تجاهل."
  ],
  "models": [
   "11.9"
  ],
  "ref": "Quiz 2 · Models 11.9"
 },
 {
  "id": "QZ2_11_10",
  "l": 50,
  "m": 7,
  "topic": "Early Error Propagation at Inference",
  "q": "A student trains a Seq2Seq model using teacher forcing. During training, the decoder receives the\ncorrect previous target token. During inference, it receives its own prediction. Suppose the model\nincorrectly generates one word early in the sentence. What may happen next?",
  "opts": [
   "The incorrect word may affect subsequent decoder predictions, causing further errors.",
   "The decoder automatically replaces the incorrect word with the correct training target.",
   "The encoder immediately recalculates the source representation using the correct target sentence.",
   "The model ignores the incorrect word because decoder predictions are independent."
  ],
  "a": 0,
  "why": "وقت الـ Inference الـ Decoder بيدخل توقعه هو للخطوة الجاية؛ فلو غلط في كلمة بدري ممكن الغلطة تأثر على باقي التوقعات الجاية (error propagation)!",
  "wrong": [
   "",
   "وقت الاستنتاج مفيش إجابة نموذجية يتبدل بيها.",
   "الـ Encoder مبيعدش الحساب على الهدف.",
   "التوقعات معتمدة على اللي قبلها مش مستقلة."
  ],
  "models": [
   "11.10"
  ],
  "ref": "Quiz 2 · Models 11.10"
 },
 {
  "id": "QZ2_11_11",
  "l": 53,
  "m": 7,
  "topic": "Changing Scoring Function",
  "q": "A researcher changes the attention scoring function but keeps the encoder and decoder architectures\nunchanged. Which part of the model is directly modified?",
  "opts": [
   "The method used to compute alignment scores.",
   "The source vocabulary.",
   "The number of target tokens.",
   "The EOS token definition."
  ],
  "a": 0,
  "why": "تغيير دالة حساب درجة الانتباه (مثلاً من Dot-product لـ Additive) بيعدّل طريقة حساب درجات المحاذاة (alignment scores) بس، من غير تغيير بنية الـ Encoder/Decoder!",
  "wrong": [
   "",
   "القاموس ملوش علاقة.",
   "طول الهدف ملوش علاقة.",
   "EOS ثابت."
  ],
  "models": [
   "11.11"
  ],
  "ref": "Quiz 2 · Models 11.11"
 },
 {
  "id": "QZ2_11_12",
  "l": 55,
  "m": 7,
  "topic": "Unnormalized Weights Sum > 1",
  "q": "A translation model uses attention to generate a sentence. At a particular step, the attention weights\nassigned to the encoder states are (0.20, 0.30, 0.50). What would happen if the weights were instead\n(0.20, 0.30, 0.70), without any other changes?",
  "opts": [
   "The attention weights would still sum to one, so the distribution would remain valid.",
   "The model would automatically normalize the weights during the context-vector multiplication.",
   "The decoder would ignore the third encoder state.",
   "The weights would no longer form a valid normalized attention distribution because they sum to more than one."
  ],
  "a": 3,
  "why": "0.20 + 0.30 + 0.70 = 1.20 > 1! توزيع الانتباه لازم يجمع لواحد (بفضل Softmax)، فلما يزيد عن 1 ميبقاش توزيع احتمالي مطبّع صالح.",
  "wrong": [
   "المجموع 1.20 مش 1!",
   "الموديل مبيعدش التطبيع أثناء الضرب في V.",
   "بل هيكبر وزنه فوق الطبيعي.",
   ""
  ],
  "models": [
   "11.12"
  ],
  "ref": "Quiz 2 · Models 11.12"
 },
 {
  "id": "QZ2_11_13",
  "l": 55,
  "m": 7,
  "topic": "Softmax of [1, 1, 1, 1]",
  "q": "An attention mechanism generates scores [1, 1, 1, 1]. After applying softmax, what is the attention weight\nassigned to each position?",
  "opts": [
   "0.1",
   "0.2",
   "0.25",
   "1.0"
  ],
  "a": 2,
  "why": "لو الـ 4 درجات متساوية [1, 1, 1, 1]، فـ Softmax بيوزع الواحد بالتساوي على الأربعة: 1 ÷ 4 = 0.25 لكل موضع!",
  "wrong": [
   "0.1 مجموعهم 0.4 مش 1.",
   "0.2 مجموعهم 0.8 مش 1.",
   "",
   "1.0 ده المجموع الكلي مش وزن كل واحد."
  ],
  "models": [
   "11.13"
  ],
  "ref": "Quiz 2 · Models 11.13"
 },
 {
  "id": "QZ2_11_14",
  "l": 55,
  "m": 7,
  "topic": "Why Apply Softmax to Alignment Scores",
  "q": "A student implements attention by calculating the similarity between the current decoder state and every\nencoder hidden state. The scores are then passed through softmax. Why is softmax applied?",
  "opts": [
   "To convert the alignment scores into normalized non-negative weights that sum to one.",
   "To transform the encoder hidden states into one-hot vectors.",
   "To guarantee that the decoder attends to only one source word.",
   "To increase the dimensionality of the context vector."
  ],
  "a": 0,
  "why": "الـ Softmax بيحوّل درجات التوافق الخام لأوزان موجبة ومطبّعة مجموعها بيساوي 1 (توزيع احتمالي نظيف).",
  "wrong": [
   "",
   "الـ Encoder states بتفضل متجهات كثيفة مش One-hot.",
   "بيوزع الأوزان بنسب على الكل، مش بالضرورة كلمة واحدة فقط.",
   "ملوش علاقة بتغيير أبعاد الـ Context Vector."
  ],
  "models": [
   "11.14"
  ],
  "ref": "Quiz 2 · Models 11.14"
 },
 {
  "id": "QZ2_11_15",
  "l": 54,
  "m": 7,
  "topic": "Additive vs Dot-Product Tradeoff",
  "q": "Two attention models are compared. Model A uses additive attention, while Model B uses dot-product\nattention. Both perform similarly. Which statement is most accurate?",
  "opts": [
   "Additive attention always requires fewer parameters.",
   "Dot-product attention always produces better alignments.",
   "Both can learn useful alignments, but their scoring functions and computational properties differ.",
   "The two mechanisms are mathematically identical in every implementation."
  ],
  "a": 2,
  "why": "الاتنين يقدروا يتعلموا محاذاة ممتازة، بس بيختلفوا في دالة حساب السكور والتكلفة الحسابية وعدد المعاملات (Additive عنده شبكة عصبية منفصلة، Dot-product أسرع وبدون أوزان إضافية لو الأبعاد متساوية).",
  "wrong": [
   "الـ Additive فيها مصفوفات W₁, W₂, v فمعاملاتها أكتر مش أقل!",
   "مش قاعدة إن الـ Dot-product دايمًا أحسن محاذاة.",
   "",
   "معادلاتهم الرياضية مختلفة تمامًا."
  ],
  "models": [
   "11.15"
  ],
  "ref": "Quiz 2 · Models 11.15"
 },
 {
  "id": "QZ2_11_16",
  "l": 58,
  "m": 8,
  "topic": "Scaled dot-product matrix",
  "q": "Consider a simple transformer model with a single attention head. The following are the input sequences\nand the corresponding query (Q), key (K), and value (V) matrices. Multiply the resulting softmax matrix\nwith the value (V) matrix. What is the resulting matrix? (round to the nearest whole number)\n1   0   1   1   0   1   1   2   3\nQ = 0   1   0   K = 0   1   0   V = 4   5   6\n1   1   1   1   1   1   7   8   9",
  "opts": [
   "[[4, 5, 6], [4, 5, 6], [4, 5, 6]]",
   "[[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
   "[[4, 5, 6], [4, 5, 6], [4.733, 5.733, 6.733]]",
   "[[2, 4, 6], [4, 5, 6], [6, 6, 6]]"
  ],
  "a": 0,
  "why": "احسبها خطوة خطوة لـ token 1: قيس الضرب القياسي Q₁·Kᵀ = [2, 0, 2]، اقسم على √dₖ = √3 ≈ 1.732 يطلع [1.155, 0.000, 1.155]. طبّق Softmax تطلع الأوزان [0.432, 0.136, 0.432]، واضربها في صفوف V يطلع أول صف [4.00, 5.00, 6.00] (لما تقربه لأقرب عدد صحيح يدي [4, 5, 6]؛ وللصف التاني والثالث الترتيب المقرّب في الاختيار A هو الأقرب).",
  "wrong": [
   "",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax.",
   "الحساب هنا ناتج عن نسيان القسمة على √dₖ، أو تبديل الإحداثيات، أو حساب غير صحيح لوزن Softmax."
  ],
  "models": [
   "11.16"
  ],
  "ref": "Quiz 2 · Models 11.16"
 },
 {
  "id": "QZ2_11_17",
  "l": 63,
  "m": 8,
  "topic": "Complementary Roles: Self-Attention vs FFN",
  "q": "Which statement best describes the complementary roles of self-attention and the\nposition-wise FFN?",
  "opts": [
   "Self-attention introduces nonlinearities, while the FFN calculates relationships between every pair of tokens.",
   "Both operations perform exactly the same transformation but use different parameter names.",
   "Self-attention mixes information across tokens, while the FFN applies nonlinear transformations to individual token representations.",
   "The FFN generates positional embeddings, while self-attention performs layer normalization."
  ],
  "a": 2,
  "why": "الـ Self-Attention بيمزج المعلومات بين الكلمات وبعضها (linear weighted mix)، والـ FFN بيطبّق تحويلات غير خطية عميقة على كل كلمة لوحدها!",
  "wrong": [
   "عكس الأدوار! اللاخطية في FFN والمزج في Self-Attention.",
   "وظيفتهم مختلفة تمامًا.",
   "",
   "الـ Positional Encoding والـ LayerNorm مكونات تانية."
  ],
  "models": [
   "11.17"
  ],
  "ref": "Quiz 2 · Models 11.17"
 },
 {
  "id": "QZ2_11_18",
  "l": 79,
  "m": 10,
  "topic": "BERT Fine-Tuning Table",
  "q": "Which row of the BERT fine-tuning table is correct?",
  "opts": [
   "NER: linear layer on [CLS] only.",
   "MNLI: single sentence; linear layer on every token.",
   "Extractive QA: input [CLS] Question [SEP] Passage [SEP]; output is a start and end token span.",
   "SST-2: sentence pair; start/end span output."
  ],
  "a": 2,
  "why": "جدول تطبيقات BERT: الاستخراج (Extractive QA / SQuAD) مدخله [CLS] Question [SEP] Passage [SEP] ومخرجه بداية ونهاية المقطع (start & end span)!",
  "wrong": [
   "NER بيحط Linear على كل توكن مش [CLS] بس.",
   "MNLI زوج جمل وفوق [CLS].",
   "",
   "SST-2 جملة واحدة وتصنيف ثنائي فوق [CLS]."
  ],
  "models": [
   "11.18"
  ],
  "ref": "Quiz 2 · Models 11.18"
 },
 {
  "id": "QZ2_11_19",
  "l": 58,
  "m": 8,
  "topic": "Why Divide by sqrt(dk) (M11)",
  "q": "Why is the dot product in scaled dot-product attention divided by the square root of the key dimension?",
  "opts": [
   "To guarantee that all attention scores become positive.",
   "To guarantee that all tokens receive equal attention.",
   "To reduce the number of attention heads automatically.",
   "To prevent dot-product magnitudes from becoming excessively large, which can push softmax into regions with very small gradients."
  ],
  "a": 3,
  "why": "لما يكبر البُعد dₖ، الضرب القياسي بيكبر أوي، وده بيزق الـ Softmax لمنطقة التشبّع (tiny gradients)، فبنقسم على √dₖ عشان نحافظ على التباين = 1!",
  "wrong": [
   "الـ exp في Softmax بيضمن الموجب سواء قسمنا أو لا.",
   "مبيخليش الأوزان متساوية.",
   "عدد الرؤوس ثابت.",
   ""
  ],
  "models": [
   "11.19"
  ],
  "ref": "Quiz 2 · Models 11.19"
 },
 {
  "id": "QZ2_11_20",
  "l": 78,
  "m": 10,
  "topic": "Mobile Latency -> DistilBERT",
  "q": "A team must run a BERT-like classifier on phones with strict latency limits, and can accept a small\naccuracy loss. Which choice is best justified by the lecture?",
  "opts": [
   "DistilBERT, which retains about 97% of the accuracy while being about 60% faster.",
   "BERT-Large, since it has the highest accuracy.",
   "ALBERT, because fewer distinct parameters necessarily means faster inference.",
   "RoBERTa, because more training data makes inference faster."
  ],
  "a": 0,
  "why": "للتشغيل السريع على الموبايل مع قبول نقص بسيط جدًا في الدقة: DistilBERT بيحتفظ بحوالي 97% من دقة BERT وبسرعة أعلى 60%!",
  "wrong": [
   "",
   "BERT-Large بطيء وثقيل جدًا على الموبايل.",
   "ALBERT بيوفر في التخزين بمشاركة الأوزان بس لسه بيمشي في كل الطبقات فسرعة الـ forward مبتقلش بنفس النسبة!",
   "RoBERTa نفس حجم/سرعة BERT الأساسي في الاستنتاج."
  ],
  "models": [
   "11.20"
  ],
  "ref": "Quiz 2 · Models 11.20"
 },
 {
  "id": "QZ2_11_21",
  "l": 76,
  "m": 10,
  "topic": "Why Loss on Unchanged 10% in MLM",
  "q": "A student asks: if 10% of the selected tokens are left unchanged, the model sees the true word and could\njust copy it, so why is the loss still computed there?",
  "opts": [
   "The unchanged tokens are used to compute the NSP label.",
   "The model cannot tell which selected tokens are masked, replaced, or kept, so it must build a useful contextual representation for every position, not only for [MASK] positions.",
   "It is a mistake in the original paper.",
   "It keeps the sequence length equal to 512."
  ],
  "a": 1,
  "why": "الموديل وهو بيتدرب مبيعرفش أنهي كلمة من الـ 15% اتسابت صح وأنهي اتبدلت بعشوائية وأنهي اتعملها [MASK]! فبيضطر يبني تمثيل سياقي قوي لكل الكلمات مش لـ [MASK] بس!",
  "wrong": [
   "",
   "",
   "دي فكرة مقصودة وعبقرية في ورقة BERT الأصلية.",
   "ملهاش علاقة بحد الـ 512."
  ],
  "models": [
   "11.21"
  ],
  "ref": "Quiz 2 · Models 11.21"
 },
 {
  "id": "QZ2_12_10",
  "l": 53,
  "m": 7,
  "topic": "Why Attention Beats Long-Sentence Drop",
  "q": "A researcher notices that a model with attention performs better on long sentences than the same model\nwithout attention. Which explanation is most plausible?",
  "opts": [
   "Attention reduces dependence on a single fixed-size context vector.",
   "Attention removes the need for the encoder.",
   "Attention makes all encoder states identical.",
   "Attention prevents the decoder from using previous outputs."
  ],
  "a": 0,
  "why": "الانتباه بيحسّن الجمل الطويلة لأنه بيقلل الاعتماد على متجه واحد مضغوط ثابت الحجم ويسمح للـ Decoder يبص على كل حالات المصدر!",
  "wrong": [
   "",
   "الـ Encoder لسه موجود وأساسي.",
   "حالات الـ Encoder بتفضل مختلفة لكل كلمة.",
   "الـ Decoder لسه بيستخدم مخرجاته السابقة."
  ],
  "models": [
   "12.10"
  ],
  "ref": "Quiz 2 · Models 12.10"
 },
 {
  "id": "QZ2_12_12",
  "l": 55,
  "m": 7,
  "topic": "Interpreting α=(0.70, 0.20, 0.10)",
  "q": "At a particular decoding step, an attention mechanism assigns the following weights to three encoder\nhidden states: α = (0.70, 0.20, 0.10). Which interpretation is most accurate?",
  "opts": [
   "The first source word must be the first word generated by the decoder.",
   "The first encoder state contains 70% of the original sentence information.",
   "The first encoder state contributes most strongly to the current context vector.",
   "The decoder will completely ignore the second and third encoder states."
  ],
  "a": 2,
  "why": "الوزن 0.70 لأول حالة في الـ Encoder معناه إن الحالة الأولى ليها أكبر مساهمة في تكوين الـ Context Vector في الخطوة دي.",
  "wrong": [
   "الترتيب ممكن يتغير، مفيش إجبار إن الأولى تكون أول كلمة.",
   "الوزن بيمثل درجة التركيز في الخطوة دي مش إن 70% من معلومات الجملة هناك.",
   "",
   "0.20 و 0.10 قيم موجبة ليها مساهمة مش متجاهلة."
  ],
  "models": [
   "12.12"
  ],
  "ref": "Quiz 2 · Models 12.12"
 },
 {
  "id": "QZ2_12_14",
  "l": 53,
  "m": 7,
  "topic": "Attention Limits on Long Sequences",
  "q": "A translation model uses an attention mechanism but still performs poorly on long sequences. Which\nstatement is most accurate?",
  "opts": [
   "Attention eliminates every limitation associated with long sequences.",
   "Attention improves access to source information but does not automatically solve every long-sequence modeling problem.",
   "Attention prevents the model from learning word alignment.",
   "Attention guarantees perfect translation if the encoder is bidirectional."
  ],
  "a": 1,
  "why": "الـ Attention بيحسّن الوصول لكلمات المصدر جدًا، بس ده مش سحر يحل كل مشاكل التسلسلات الطويلة لوحده (زي التكلفة الحسابية أو الأخطاء التراكمية).",
  "wrong": [
   "",
   "",
   "بالعكس، الـ Attention بيعلّم المحاذاة.",
   "مفيش ضمان للترجمة المثالية 100%."
  ],
  "models": [
   "12.14"
  ],
  "ref": "Quiz 2 · Models 12.14"
 },
 {
  "id": "QZ2_12_17",
  "l": 60,
  "m": 8,
  "topic": "Causal Mask Accessible Positions",
  "q": "Consider a decoder processing five positions. For the third position, which positions\nshould be accessible through causal self-attention?",
  "opts": [
   "Positions 3, 4, and 5 only.",
   "Positions 1, 2, 3, 4, and 5.",
   "Positions 1, 2, and 3 only.",
   "Positions 4 and 5 only."
  ],
  "a": 2,
  "why": "عند الموضع رقم 3 من أصل 5 مواضع، الانتباه السببي (Causal Self-Attention) بيسمحله يشوف نفسه واللي قبله بس: المواضع 1 و 2 و 3 فقط (ويحجب 4 و 5)!",
  "wrong": [
   "دول المستقبل ماعدا 3!",
   "دي الرؤية الكاملة من غير قناع.",
   "",
   "دول المستقبل الممنوعين!"
  ],
  "models": [
   "12.17"
  ],
  "ref": "Quiz 2 · Models 12.17"
 },
 {
  "id": "QZ2_12_18",
  "l": 58,
  "m": 8,
  "topic": "Attention Weights A=[0.08, 0.91, 0.01, 0]",
  "q": "For a particular token, a self-attention head produces the attention weights A = [0.08, 0.91, 0.01, 0]. Which\ninterpretation is most accurate?",
  "opts": [
   "The second token contributes the largest weighted value-vector contribution to the output.",
   "The second token is guaranteed to be the most semantically important word in the entire sentence.",
   "The fourth token is deleted from the original input sequence.",
   "The first token receives 91% of the attention."
  ],
  "a": 0,
  "why": "أكبر وزن هو 0.91 عند تاني توكن، فمعناه إن متجه الـ Value بتاع تاني توكن بيساهم بأكبر وزن في تكوين المتجه المخرج!",
  "wrong": [
   "",
   "الأوزان بتوضح مساهمة الـ Value في الحساب ده مش حكم لغوي مطلق على الجملة كلها.",
   "وزن صفر معناه مساهمته في المجموع صفر، مش اتمسح من المدخل.",
   "0.91 عند التاني مش الأول (0.08)."
  ],
  "models": [
   "12.18"
  ],
  "ref": "Quiz 2 · Models 12.18"
 },
 {
  "id": "QZ2_12_19",
  "l": 61,
  "m": 8,
  "topic": "Missing Cross-Attention in MT Decoder",
  "q": "A developer builds a Transformer decoder but generates each output token using only decoder self-\nattention. The model is intended to translate a source sentence into another language. What is missing?",
  "opts": [
   "A positional encoding layer in the encoder.",
   "A second softmax applied to the input embeddings.",
   "A residual connection between the source and target token embeddings.",
   "An additional attention mechanism that uses encoder outputs as keys and values."
  ],
  "a": 3,
  "why": "لو بتبني Transformer Decoder للترجمة ومستخدم بس Self-Attention على الهدف، ففين جملة المصدر؟ ناقصك Cross-Attention (Encoder-Decoder attention) ياخد K و V من مخرجات الـ Encoder!",
  "wrong": [
   "",
   "تطبيق Softmax تاني على المدخلات ملوش معنى.",
   "الـ Residual بيتحط جوه نفس الستاك مش بين مدخلات مصدر وهدف بأطوال مختلفة.",
   ""
  ],
  "models": [
   "12.19"
  ],
  "ref": "Quiz 2 · Models 12.19"
 },
 {
  "id": "QZ2_12_20",
  "l": 75,
  "m": 10,
  "topic": "2,000-Token Contracts in BERT-Base",
  "q": "A law-tech team feeds 2,000-token contracts into BERT-Base. What problem should they expect, and\nwhat is a sensible fix?",
  "opts": [
   "The vocabulary is too small, so they should enlarge it to 2,000 tokens.",
   "The segment embedding fails above 512, so they should remove [SEP].",
   "The decoder will run out of memory, so they should add cross-attention.",
   "Learned positions stop at 512, so the input must be truncated or split into chunks (for example, with overlap) and the results combined."
  ],
  "a": 3,
  "why": "BERT-Base متعلم لحد 512 توكن بس (Learned positions 0..511)! فلو دخلت عقد من 2000 توكن لازم يا تقطعه/تقصه يا تقسمه لأجزاء متداخلة (overlapping chunks) وتجمع النتايج.",
  "wrong": [
   "توسيع القاموس مبيزودش حد الطول (512).",
   "المشكلة في Position Embeddings مش Segment Embeddings.",
   "BERT مفيهوش Decoder ولا Cross-Attention.",
   ""
  ],
  "models": [
   "12.20"
  ],
  "ref": "Quiz 2 · Models 12.20"
 },
 {
  "id": "QZ2_12_21",
  "l": 78,
  "m": 10,
  "topic": "ALBERT Weight Sharing Trade-off",
  "q": "ALBERT shares weights across layers. Which consequence is the most accurate?",
  "opts": [
   "Parameter count and compute per forward pass both fall in proportion to the sharing.",
   "Storage (number of distinct parameters) shrinks, but the forward pass still executes every layer, so compute does not fall in the same proportion.",
   "The model can now process more than 512 tokens.",
   "The model becomes a decoder-style generator."
  ],
  "a": 1,
  "why": "ALBERT بيشارك نفس الأوزان عبر الطبقات، فعدد البارامترات الفريدة المخزنة في الذاكرة بيقل جدًا، بس الـ Forward pass لسه بيمشي في كل الطبقات واحدة ورا التانية فسرعة الحساب مبتقلش بنفس النسبة!",
  "wrong": [
   "الـ Compute (FLOPs) مبيقلش زي التخزين لأن الحسابات بتتكرر في كل طبقة.",
   "",
   "حد الطول لسه 512.",
   "ALBERT لسه Encoder مش Decoder."
  ],
  "models": [
   "12.21"
  ],
  "ref": "Quiz 2 · Models 12.21"
 }
];
window.quiz2Models = {"1": ["QZ2_1_1", "QZ2_1_2", "QZ2_1_3", "QZ2_1_4", "QZ2_1_5", "QZ2_1_6", "QZ2_1_7", "QZ2_1_8", "QZ2_1_9", "QZ2_1_10", "QZ2_1_11", "QZ2_1_12", "QZ2_1_13", "QZ2_1_14", "QZ2_1_15", "QZ2_1_16", "QZ2_1_17", "QZ2_1_18", "QZ2_1_19", "QZ2_1_20", "QZ2_1_21"], "2": ["QZ2_2_1", "QZ2_2_2", "QZ2_2_3", "QZ2_2_4", "QZ2_2_5", "QZ2_2_6", "QZ2_2_7", "QZ2_2_8", "QZ2_2_9", "QZ2_2_10", "QZ2_2_11", "QZ2_2_12", "QZ2_2_13", "QZ2_2_14", "QZ2_2_15", "QZ2_2_16", "QZ2_2_17", "QZ2_2_18", "QZ2_2_19", "QZ2_2_20", "QZ2_2_21"], "3": ["QZ2_3_1", "QZ2_3_2", "QZ2_3_3", "QZ2_3_4", "QZ2_3_5", "QZ2_3_6", "QZ2_3_7", "QZ2_3_8", "QZ2_3_9", "QZ2_3_10", "QZ2_3_11", "QZ2_1_14", "QZ2_3_13", "QZ2_3_14", "QZ2_3_15", "QZ2_3_16", "QZ2_3_17", "QZ2_3_18", "QZ2_3_19", "QZ2_3_20", "QZ2_3_21"], "4": ["QZ2_4_1", "QZ2_4_2", "QZ2_4_3", "QZ2_4_4", "QZ2_4_5", "QZ2_4_6", "QZ2_4_7", "QZ2_4_8", "QZ2_4_9", "QZ2_4_10", "QZ2_4_11", "QZ2_4_12", "QZ2_4_13", "QZ2_4_14", "QZ2_4_15", "QZ2_4_16", "QZ2_4_17", "QZ2_4_18", "QZ2_4_19", "QZ2_4_20", "QZ2_4_21"], "5": ["QZ2_5_1", "QZ2_5_2", "QZ2_5_3", "QZ2_5_4", "QZ2_5_5", "QZ2_5_6", "QZ2_5_7", "QZ2_5_8", "QZ2_5_9", "QZ2_5_10", "QZ2_5_11", "QZ2_5_12", "QZ2_5_13", "QZ2_5_14", "QZ2_5_15", "QZ2_5_16", "QZ2_5_17", "QZ2_5_18", "QZ2_5_19", "QZ2_5_20", "QZ2_5_21"], "6": ["QZ2_6_1", "QZ2_6_2", "QZ2_6_3", "QZ2_6_4", "QZ2_6_5", "QZ2_6_6", "QZ2_6_7", "QZ2_6_8", "QZ2_6_9", "QZ2_6_10", "QZ2_6_11", "QZ2_6_12", "QZ2_6_13", "QZ2_6_14", "QZ2_6_15", "QZ2_6_16", "QZ2_6_17", "QZ2_6_18", "QZ2_6_19", "QZ2_6_20", "QZ2_6_21"], "7": ["QZ2_7_1", "QZ2_1_3", "QZ2_7_3", "QZ2_7_4", "QZ2_7_5", "QZ2_7_6", "QZ2_7_7", "QZ2_2_7", "QZ2_7_9", "QZ2_7_10", "QZ2_7_11", "QZ2_7_12", "QZ2_7_13", "QZ2_7_14", "QZ2_7_15", "QZ2_7_16", "QZ2_7_17", "QZ2_7_18", "QZ2_7_19", "QZ2_7_20", "QZ2_7_21"], "8": ["QZ2_1_1", "QZ2_3_3", "QZ2_1_4", "QZ2_8_4", "QZ2_8_5", "QZ2_8_6", "QZ2_1_7", "QZ2_2_8", "QZ2_8_9", "QZ2_8_10", "QZ2_8_11", "QZ2_8_12", "QZ2_8_13", "QZ2_8_14", "QZ2_8_15", "QZ2_8_16", "QZ2_8_17", "QZ2_8_18", "QZ2_8_19", "QZ2_8_20", "QZ2_8_21"], "9": ["QZ2_1_2", "QZ2_2_3", "QZ2_2_4", "QZ2_9_4", "QZ2_2_5", "QZ2_4_6", "QZ2_3_7", "QZ2_1_8", "QZ2_9_9", "QZ2_9_10", "QZ2_9_11", "QZ2_9_12", "QZ2_9_13", "QZ2_9_14", "QZ2_9_15", "QZ2_9_16", "QZ2_9_17", "QZ2_9_18", "QZ2_9_19", "QZ2_9_20", "QZ2_9_21"], "10": ["QZ2_2_1", "QZ2_2_2", "QZ2_3_4", "QZ2_1_5", "QZ2_3_5", "QZ2_2_6", "QZ2_4_7", "QZ2_3_8", "QZ2_10_9", "QZ2_10_10", "QZ2_10_11", "QZ2_10_12", "QZ2_10_13", "QZ2_10_14", "QZ2_10_15", "QZ2_10_16", "QZ2_10_17", "QZ2_10_18", "QZ2_10_19", "QZ2_10_20", "QZ2_10_21"], "11": ["QZ2_3_1", "QZ2_4_2", "QZ2_4_3", "QZ2_4_4", "QZ2_1_6", "QZ2_3_6", "QZ2_5_7", "QZ2_4_8", "QZ2_11_9", "QZ2_11_10", "QZ2_11_11", "QZ2_11_12", "QZ2_11_13", "QZ2_11_14", "QZ2_11_15", "QZ2_11_16", "QZ2_11_17", "QZ2_11_18", "QZ2_11_19", "QZ2_11_20", "QZ2_11_21"], "12": ["QZ2_4_1", "QZ2_3_2", "QZ2_5_4", "QZ2_4_5", "QZ2_5_5", "QZ2_5_6", "QZ2_6_7", "QZ2_5_8", "QZ2_1_9", "QZ2_12_10", "QZ2_1_11", "QZ2_12_12", "QZ2_1_13", "QZ2_12_14", "QZ2_1_15", "QZ2_1_16", "QZ2_12_17", "QZ2_12_18", "QZ2_12_19", "QZ2_12_20", "QZ2_12_21"]};
