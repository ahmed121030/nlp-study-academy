// Fall 2026/27, Model 1. Page numbers refer to the screenshots in 670355.pdf.
// Repeated views merged. Shared stems are included when questions stand alone.
window.mid = (() => {
  const rows = [];
  function add(n,page,m,topic,ref,related,q,opts,a,why,distractors){
    const wrong=opts.map((_,i)=>i===a?'':distractors[i-(i>a?1:0)]);
    rows.push({n,page,q,opts,a,m,topic,ref,why,wrong,related});
  }
  add(1,'1, 2',4,'Negative sampling','Revision p.4 · SGNS supplement','R21, R22',
    'In a Skip-gram negative-sampling example, the sigmoid predictions for the positive pair and two negative pairs are 0.88, 0.12, and 0.73. Their targets are 1, 0, and 0. What are the three errors in that order?',
    ['(0.12, 0.88, 0.27)','(0.88, 0.12, 0.73)','(0.12, −0.12, −0.73)','(−0.12, 0.12, 0.73)'],2,
    '⚠ كلمة error لوحدها محتاجة تحديد الإشارة. حسب تعريف المراجعة في R22 اطرح التوقع من الهدف. الزوج الموجب 1−0.88=0.12 والسالبين 0−0.12=−0.12 و0−0.73=−0.73. لو السؤال طلب مشتقة الخسارة بالنسبة للـlogit الإشارة هتنعكس.',
    ['ده 1−p لكل الأزواج، مع إن هدف السالب صفر.','دي التوقعات نفسها من غير طرح.','دي p−y، مشتقة BCE بالنسبة للـlogit، وعكس إشارة الخطأ في الورقة.']);
  add(2,'1, 2',6,'Gradient clipping','L4 pp.23–29','R45, R46, R54',
    'Which statement correctly distinguishes exploding and vanishing gradients?',
    ['Gradient clipping can limit an excessively large update caused by exploding gradients, but it does not restore a signal already weakened by vanishing gradients.','Gradient clipping increases every small gradient, so it directly recovers all long-range dependencies.','Clipping changes the order of the words so that distant dependencies become adjacent.','Vanishing gradients and exploding gradients are both caused by missing input tokens, so tokenization fixes both.'],0,
    'لو معيار التدرّج أكبر من الحد بنصغّره بنسبة الحد للمعيار. مثلًا معيار 10 وحدّ 5 يخلّينا نضرب في النُص. التدرّج الضعيف بيفضل زي ما هو، عشان كده الإشارة البعيدة اللي اختفت مش بترجع.',
    ['التدرّجات تحت الحد مش بتكبر.','القص بيغيّر مقدار التدرّج وترتيب الكلمات بيفضل ثابت.','المشكلة جاية من ضرب المشتقات أثناء الرجوع عبر الزمن، وبتحصل حتى مع توكنات كاملة.']);
  add(3,'1, 2, 3',4,'Cosine similarity','Revision pp.6–7 · Vector geometry','R35, R37',
    'The following 2-D word vectors were learned from a toy corpus: cat = (1, 2), dog = (4, 8), tax = (5, 0), and run = (5, 3). Which pair of words has the highest cosine similarity?',
    ['dog and run','cat and dog','tax and run','cat and tax'],1,
    'متجه dog يساوي 4 أضعاف cat، يعني نفس الاتجاه. اقسم الضرب الداخلي 20 على حاصل ضرب الطولين √5 × √80 = 20. التشابه 1 وده أقصى قيمة، حتى لو الطولين مختلفين.',
    ['الضرب الداخلي 44، وبعد التطبيع 44/√2720 ≈ 0.844.','التشابه 25/(5√34) ≈ 0.857.','التشابه 5/(5√5) ≈ 0.447.']);
  add(4,'2, 3, 4',6,'Vanishing gradients','L4 pp.22–27','R46, R54',
    'What happens to the backward learning signal when vanishing gradients make a vanilla RNN struggle to learn a dependency between an early word and a much later prediction?',
    ['The error signal grows too large as it travels back through many steps.','The early word is lost from the hidden state before the later prediction.','The recurrent weights change at every step, so nothing is shared across steps.','The error signal shrinks as it travels back through many steps.'],3,
    'ركّز على backward. عشان نعرف تأثير كلمة قديمة على الخسارة بنضرب مشتقات الخطوات اللي بينهم. لو كل واحدة 0.5، بعد 10 خطوات بيوصل حوالي جزء من 1024 من الإشارة.',
    ['ده وصف exploding gradients.','ده احتمال يخص المعلومات في المرور الأمامي، والسؤال عن إشارة التعلّم الراجعة.','نفس الأوزان بتتستخدم في كل الخطوات.']);
  add(5,'3, 4, 5',6,'LSTM forget gate','L4 pp.32–35','R47, R48',
    'An LSTM has stored information about a sentence’s subject in its previous cell state. Which gate directly controls how much of that previous cell state is retained in the cell-state update?',
    ['Forget and input gates','Forget gate only','Input gate only','Output gate only'],1,
    'في cₜ = fₜ ⊙ cₜ₋₁ + iₜ ⊙ c̃ₜ، بص على المعامل اللي بيتضرب في الذاكرة القديمة مباشرة. ده fₜ. لو قيمته 0.8 بيعدّي 80% من المكوّن القديم قبل إضافة الجديد.',
    ['الاتنين بيأثروا على الناتج، بس بوابة الإدخال مش معامل القديم.','بوابة الإدخال بتتحكم في المرشّح الجديد.','بوابة الخرج بتتحكم في اللي يظهر في hₜ.']);
  const attention='In a seq2seq model, at one decoder step, the exponentials of the attention scores are (3, 2, 1). The corresponding encoder states are h₁ = (1, 2), h₂ = (3, 0), and h₃ = (0, 6). ';
  add(6,'3, 4, 5, 6',7,'Attention weights','L5 pp.34–42, 49–51','R57, R58',
    attention+'What are the normalized attention weights? Round the weights to two decimal places.',
    ['(0.17, 0.33, 0.50)','(3.00, 2.00, 1.00)','(0.50, 0.33, 0.17)','(0.33, 0.33, 0.33)'],2,
    'كلمة exponentials معناها إن خطوة exp اتعملت. اقسم على المجموع 3+2+1=6. الأوزان بالترتيب 1/2 و1/3 و1/6. قرّب للعرض فقط واحتفظ بالكسور لحساب السياق.',
    ['ده ترتيب معكوس، أكبر وزن لازم يروح لأول موضع.','دي أعداد قبل التطبيع ومجموعها 6.','التساوي كان هيحصل لو التلات درجات متساوية.']);
  add(7,'4, 5, 6',7,'Context vector','L5 pp.38–48, 49–51','R57, R58',
    attention+'What is the resulting context vector? Use the exact normalized weights before rounding.',
    ['(1.00, 2.00)','(1.33, 2.67)','(1.50, 2.00)','(9.00, 12.00)'],2,
    'اضرب كل حالة في وزنها واجمع كل بُعد لوحده. الأول (3×1+2×3+1×0)/6 = 1.5 والتاني (3×2+2×0+1×6)/6 = 2. عدد مكوّنات الناتج هو بُعد الحالة، مش عدد المواضع.',
    ['ده أول متجه بس، وباقي الحالات ليها أوزان موجبة.','ده المتوسط العادي بأوزان متساوية.','ده مجموع موزون قبل القسمة على 6.']);
  add(8,'5, 6, 7',5,'Sequence probability and perplexity','L4 pp.3, 37','R39, R42, R94',
    'A toy sequence has exactly three scored next-token probabilities: 1/2, 1/4, 1/2. Include no additional end token. Which sequence probability and perplexity are correct? Round perplexity to two decimal places.',
    ['0.0625 and 16.00','0.0625 and 2.52','0.4167 and 2.40','0.0625 and 0.0625'],1,
    'اضرب الاحتمالات الشرطية، يطلع 1/16 = 0.0625. فيه 3 تنبؤات بس، فالـPerplexity بتساوي الجذر التكعيبي لمقلوب الاحتمال، ∛16 ≈ 2.52.',
    ['16 مقلوب الاحتمال من غير تصحيح الطول.','ده المتوسط الحسابي ومقلوبه، مش احتمال السلسلة.','الـPerplexity مستحيل تقل عن 1 لاحتمالات صحيحة.']);
  add(9,'6, 7',5,'Target shift','L4 pp.17–21','R44, R94',
    'A student trains an RNN language model for next-token prediction. The training loss reaches almost zero within the first epoch, but when the model is given “the mouse”, it continues with “mouse mouse mouse”. Which training setup is most likely?',
    ['The hidden state was reset at the start of each sentence.','The target was the token two positions ahead.','The target at each position was the token just read.','The output layer shared weights with the embedding matrix.'],2,
    'لو الهدف هو نفس الكلمة اللي دخلت، النموذج يتعلّم ينسخها بسهولة. وقت التوليد بيرجع يقرأ اللي نسخه فتتكرر mouse. خلّي الهدف عند t هو xₜ₊₁، واتأكد إن مكتبة التدريب ماعملتش الإزاحة بالفعل.',
    ['تصفير الحالة بين جمل مستقلة إجراء طبيعي.','القفز كلمتين بيغيّر المهمة ومابيقدّمش الإجابة الحالية جاهزة.','مشاركة الأوزان ممكنة مع تدريب سليم ومش بتفرض النسخ.']);
  add(10,'7',5,'Fixed-window neural LM','L4 pp.4–6, 10–12','R40, R41',
    'Which statement correctly compares a trigram language model with a fixed-window neural language model?',
    ['A trigram conditions on two preceding tokens, neural parameter sharing removes all rare-context errors.','A trigram conditions on three preceding tokens, a fixed-window neural model avoids a fixed context limit.','A trigram conditions on two preceding tokens, a fixed-window neural model shares information across related contexts but retains a fixed window.','A trigram stores complete sentence histories, fixed-window requires all future target tokens when predicting the next token.'],2,
    'الـTrigram بيعدّ كلمتين قبل الهدف ومعاهم الهدف نفسه. النموذج العصبي بيستخدم تمثيلات ومعاملات متعلّمة تنقل خبرة بين سياقات قريبة، بس لو نافذته 5 مش هيشوف الكلمة السادسة اللي وراها.',
    ['أول جزء صح، لكن التعميم مايضمنش اختفاء كل أخطاء الندرة.','ثلاثي يعني كلمتين قبل الهدف، والنافذة الثابتة محدودة.','الـTrigram مش بيخزّن كل التاريخ، والتنبؤ السببي مايعتمدش على المستقبل.']);
  add(11,'8, 9',6,'Future information leakage','L4 pp.43–46','R51, R52, R97',
    'A student builds a language model to predict each next token. For the training sentence “the mouse ate the cheese”, they run a bidirectional RNN over the whole sentence. When the model generates text one token at a time, its output is poor. Which explanation is most likely?',
    ['The backward pass reads words in the wrong order.','Training states used future words.','Generation errors accumulate, which only bidirectional models suffer.','The two directions have separate parameters and disagree.'],1,
    'بعد mouse المفروض تتوقع ate من البادئة بس. الحالة العكسية المحسوبة من الجملة الكاملة شافت ate بالفعل. وقت التوليد المعلومة دي مش موجودة. استخدم اتجاه سببي أو امنع الوصول لأي لاحقة.',
    ['قراءة اليمين للشمال مقصودة في الاتجاه العكسي.','تراكم أخطاء التوليد وارد في النماذج أحادية الاتجاه كمان.','اختلاف المعاملات طبيعي ومش دليل إن الاتجاهين متعارضين.']);
  add(12,'8, 9',6,'LSTM long-range memory','L4 pp.31–35','R47, R48, R50',
    'Which LSTM feature most directly supports learning long-range dependencies?',
    ['Parallel processing of all tokens','Permanent storage of every input','Different parameters at each time step','A gated, additive cell-state path'],3,
    'الخلية بتجمع جزء من القديم وجزء جديد. لما بوابة النسيان تقرّب من 1 وكتابة الجديد تبقى قليلة، الذاكرة وإشارة التعلّم يقدروا يعدّوا خطوات أكتر من غير ما يضعفوا بسرعة.',
    ['الحالة بتعتمد على الخطوة اللي قبلها.','البوابات بتسمح بالنسيان الانتقائي.','نفس معاملات البوابات بتشتغل في كل موضع.']);
  add(13,'8, 9, 10',4,'SGNS dot products','Revision p.4 · SGNS supplement','R21, R22',
    'In Skip-gram with negative sampling, a center vector is v = (1, 2). The positive context vector is uₚ = (2, 0), and the two sampled negative context vectors are uₙ₁ = (0, −1) and uₙ₂ = (−1, 1). Compute the three dot-product scores s = vᵀu, in the order positive, negative 1, negative 2.',
    ['(3, 1, 3)','(2, −1, −1)','(2, −2, 1)','(2, 2, 1)'],2,
    'احسب كل درجة بضرب المكوّنات المتناظرة وجمعها. 1×2+2×0=2 ثم 1×0+2×(−1)=−2 ثم 1×(−1)+2×1=1. العينة السلبية هدفها صفر لكن درجتها الخام ممكن تبقى موجبة.',
    ['أول درجة 2 لأن المركّبة التانية للموجب صفر.','في السالب الأول لازم تضرب −1 في 2، والتاني مجموع −1 و2.','إشارة −1 في المتجه الأول السالب اتفقدت.']);
  add(14,'8, 9, 10, 11, 12',2,'Types and tokens','L2 pp.12–13, 19, 40','R9, R10',
    'Use whitespace tokenization. How many tokens and distinct types are in “Text text is useful” before and after lowercasing?',
    ['Before: 4 tokens and 3 types. After: 4 tokens and 4 types.','Before: 3 tokens and 4 types. After: 3 tokens and 3 types.','Before: 4 tokens and 4 types. After: 3 tokens and 3 types.','Before: 4 tokens and 4 types. After: 4 tokens and 3 types.'],3,
    'عدّ المواضع الأول، هتلاقي 4 في الحالتين. قبل التحويل Text وtext شكلين مختلفين. بعد التحويل يبقى عندك text مرتين وis وuseful، يعني 3 أشكال مميزة.',
    ['توحيد حالة الحروف دمج شكلين، مازودش عددهم.','عدد الأنواع المختلفة مستحيل يعدّي عدد المواضع.','التكرار بيفضل موجود حتى لو شكل الكلمتين بقى واحد.']);
  add(15,'9, 10, 11, 12',7,'Fixed-vector bottleneck','L5 pp.26–32, 52–53','R55, R98, R108',
    'A translation model processes a long source sentence and generates its translation word by word, using attention at each decoding step. How does attention help with the long source sentence?',
    ['It revisits relevant encoder states','It uses only the final encoder state','It ignores the source sequence','It guarantees perfect translation'],0,
    'بدل ما كل التفاصيل تتضغط في آخر حالة، احتفظ بحالات المصدر. عند ترجمة اسم في أول الجملة مثلًا يقدر الـdecoder يدي حالته وزن أكبر حتى لو خطوة الترجمة متأخرة.',
    ['ده عنق الزجاجة في النموذج التقليدي.','الوزن بيتحسب على حالات المصدر نفسه.','سهولة الوصول للمعلومة مش ضمان اختيارها أو ترجمتها صح.']);
  add(16,'10, 11, 12',7,'Attention scoring','L5 pp.34–42, 49–51','R57, R59, R108',
    'A translation model uses attention over encoder states at each decoding step. What determines the attention weight assigned to each source word at the current decoding step?',
    ['Its position in the source','Its frequency in the dataset','Its compatibility with the current decoder state','Its compatibility with other target words'],2,
    'قارِن حالة المفكّك الحالية بكل حالة مصدر بدالة زي الضرب الداخلي. بعد Softmax وزن كل موضع بيتحدد بدرجة توافقه بالنسبة لباقي المواضع. نفس المصدر ممكن ياخد أوزان مختلفة في خطوة تانية.',
    ['المكان لوحده مش معيار التوافق.','التكرار في بيانات التدريب مش درجة الانتباه للجملة الحالية.','الاستعلام هنا بيقارن حالة الهدف بحالات المصدر، مش كلمات الهدف ببعض.']);
  add(17,'10, 11, 12',2,'Lemmatization','L2 p.41','R13, R14',
    'A lemmatizer maps “is” to “be”, “reading” to “read”, and “stories” to “story”. Which output follows for “He is reading stories”?',
    ['He is read stories.','He be reading stories.','He be read story.','He reading story.'],2,
    'سيب He زي ما هي وطبّق التلات تحويلات بالترتيب. الناتج He be read story. الهدف إنك ترجع كل كلمة لصيغتها المعجمية، فمش لازم الناتج يبقى جملة سليمة نحويًا.',
    ['ساب is والجمع stories من غير تحويل.','حوّل الفعل المساعد بس.','حذف is بدل ما يرجعها لـbe وساب reading.']);
  add(18,'13, 14',7,'Encoder–decoder architecture','L5 pp.8–25','R55, R56, R98',
    'Why is an encoder-decoder model suitable for translation or message rewriting?',
    ['It requires exactly one target token for each source token, so it cannot change sentence length.','It produces only one fixed class label, which is treated as a complete translation.','It generates target text without using the source, because language fluency alone supplies the intended meaning.','It conditions a generated target sequence on a source sequence, while allowing source and target lengths to differ.'],3,
    'الـencoder بيمثّل الرسالة الأصلية والـdecoder بيولّد على أساسها لحد رمز النهاية. مثلًا «أشكرك» ممكن تتترجم لـ“Thank you” رغم اختلاف عدد الكلمات. القرار في كل خطوة مش مربوط بطول المصدر.',
    ['المطابقة واحد لواحد مش شرط في الترجمة.','تسمية واحدة مناسبة للتصنيف.','الطلاقة لوحدها ماتضمنش نقل المعنى الأصلي.']);
  add(19,'13, 14',6,'RNN parameter sharing','L4 pp.14–16','R41, R54',
    'Which statement explains how an RNN processes a sequence?',
    ['It keeps the hidden state constant, so the current input cannot change its representation.','It updates a hidden state using the current input and previous state, reusing the same recurrent parameters across time.','It uses a separate new recurrent weight matrix for every token, so parameter count must grow with sentence length.','It processes each token independently and combines no information from previous tokens.'],1,
    'كل خطوة بتستخدم hₜ = tanh(Wₓ xₜ + Wₕ hₜ₋₁ + b). المدخل والحالة بيتغيّروا، لكن مصفوفتَي الأوزان والانحياز هما نفسهم. طول الجملة يزوّد عدد مرات الحساب من غير ما يزوّد البارامترات.',
    ['الثابت هو معاملات التحديث، والحالة بتتحدّث.','تخصيص مصفوفة لكل موضع يلغي مشاركة المعاملات.','وجود الحالة السابقة بيخلّي الخطوات مترابطة.']);
  add(20,'15, 16',5,'Causal next-token prediction','L4 pp.2–5, 10, 15','R52, R94',
    'Before a token is selected for generation, what does a causal next-token language model output after reading a prefix of text?',
    ['The single most likely next token.','A distribution over document labels whose number must equal the prefix length.','A probability for each vocabulary item as the next token, conditioned only on the available prefix.','A probability for each vocabulary item as the next token, conditioned on both the prefix and the true next token.'],2,
    'خد درجات النموذج لكل عناصر القاموس وطبّق Softmax. عندك دلوقتي توزيع P(xₜ₊₁ | x₁…xₜ). بعدها تختار أعلى احتمال أو تسحب عيّنة. السؤال بيسأل عن المرحلة اللي قبل الاختيار.',
    ['اختيار الأعلى قرار Greedy بييجي بعد حساب التوزيع.','الاختيارات عناصر القاموس، وعددها مالوش علاقة بطول المدخل.','الكلمة الحقيقية هي الهدف، وإدخالها يسبّب تسريب.']);
  add(21,'15, 16',1,'Ambiguity and context','L1 pp.10–14','R3, R5, R51',
    'Why can two occurrences of the same word or sentence require different interpretations in an NLP system?',
    ['A grammatically correct sentence always identifies its intended action without additional context.','Once punctuation is removed, ambiguity and differences between language varieties disappear.','Meaning can depend on surrounding language, the situation, language variety, and the speaker’s intention.','Every word has one fixed meaning, but different fonts change which dictionary definition applies.'],2,
    '«ممكن تفتح الشباك؟» شكلها سؤال عن القدرة، لكن في أوضة حر غالبًا طلب. وفي “That was sick” السياق وطريقة كلام المجموعة ممكن يقلبوا التقييم من سلبي لإيجابي. عشان كده النظام محتاج قرائن.',
    ['صحة القواعد مش كفاية عشان تحدد القصد.','حذف الترقيم ممكن يضيّع دليل، واللهجات لسه مختلفة.','الكلمة الواحدة ممكن يبقى ليها معاني متعددة بنفس الخط.']);
  add(22,'15, 16',3,'Naive Bayes','L3 pp.19–22','R15',
    'A one-word message contains “offer”. A Naive Bayes model gives P(spam)=0.6, P(not spam)=0.4, P(offer|spam)=0.5, and P(offer|not spam)=0.25. Which unnormalized scores and decision are correct?',
    ['Spam=0.30, not spam=0.10. Predict not spam.','Spam=0.50, not spam=0.25. Predict spam.','Spam=0.30, not spam=0.10. Predict spam.','Spam=1.10, not spam=0.65. Predict spam.'],2,
    'اضرب الـprior في احتمال الكلمة داخل كل فئة. للـspam الدرجة 0.6×0.5=0.30 وللباقي 0.4×0.25=0.10، فنختار الأكبر. لو المطلوب posterior كنا هنقسم 0.30 على 0.40 ونطلع 0.75.',
    ['الحساب صح لكن القرار اختار الأصغر.','دي احتمالات الكلمة لوحدها من غير prior.','جمعت الاحتمالات بدل ضربها. الجمع مناسب بعد أخذ اللوغاريتم.']);
  add(23,'15, 16',4,'Distributional hypothesis','L3 pp.15–17 · Revision p.7','R17, R38',
    'Which idea motivates learning word embeddings from word contexts?',
    ['Words with similar spellings must have identical meanings, regardless of their contexts.','Two words can be related only if they are adjacent in every sentence in the corpus.','Words occurring in similar contexts often have related meanings or uses, so their vectors can capture those relationships.','A word’s vector should be its alphabetical position, because alphabetical order measures meaning.'],2,
    'لما tea وcoffee ييجوا كتير في “drink ___” و“cup of ___”، تكرار السياقات المشتركة بيدي دليل على تقارب الاستخدام. الفرضية التوزيعية بتتوقع علاقة، مش شرط ترادف كامل.',
    ['تشابه الكتابة ممكن يحصل بين كلمات ملهاش نفس المعنى.','الكلمتين ممكن يحلّوا محل بعض من غير ما يتجاوروا.','ترتيب المعجم طريقة فهرسة مش مقياس دلالي.']);
  add(24,'15, 16, 17',4,'Contextual embeddings','L1 pp.10–13 · L4 pp.42–46','R38, R51, R104',
    'A contextual encoder reads each sentence and outputs one vector for every token occurrence. S1: “The bat flew out of the cave at dusk.” S2: “The bat hit the ball over the fence.” S3: “The owl flew out of the cave at dusk.” Assume the representations capture the intended word meanings. Which semantic similarity relationship is most reasonable?',
    ['bat (S1) and bat (S2) are identical.','bat (S1) and owl (S3) are identical.','bat (S1) is more similar to owl (S3) than bat (S2) is.','bat (S2) is more similar to owl (S3) than bat (S1) is.'],2,
    'كلمتا flew وcave بيرجّحوا إن bat الأولى خفاش، لكن hit the ball بتشير لمضرب. البومة والخفاش كائنين بيطيروا في نفس المشهد. ده ترتيب متوقّع حسب فرض السؤال، مش قيمة Cosine محسوبة.',
    ['تطابق الكتابة مايفرضش تطابق التمثيل السياقي.','تقارب المعنى مش معناه إن النوعين متطابقين.','المضرب أداة، وسياق الطيران أقرب للخفاش.']);
  add(25,'17',3,'Text classification','L3 pp.3–6','R19, R20, R96',
    'Which group contains applications that can each be formulated directly as text classification?',
    ['Word tokenization, sentence splitting, lemmatization, and character segmentation.','Machine translation, spam detection, sentence splitting, and abstractive summarization.','Spam detection, sentiment analysis, news-topic assignment, and intent detection.','Machine translation, abstractive summarization, free-form dialogue generation, and text completion.'],2,
    'اسأل نفسك هل ينفع أرجّع فئة من مجموعة معروفة للنص كله؟ رسالة مزعجة أو عادية، رأي إيجابي أو سلبي، موضوع خبر، أو نية عميل. كل واحدة ليها فئات محددة قبل التنبؤ.',
    ['دي معالجة حدود أو تحويل كلمات، حتى لو بنستخدم تصنيف داخلي لكل موضع.','كشف الرسائل المزعجة تصنيف، لكن الترجمة والتلخيص بيولّدوا نص.','المهام دي محتاجة تتابع كلمات جديد.']);
  add(26,'17',3,'Sparse vs dense evaluation','L3 pp.8–17','R17, R36, R102, R105',
    'A support classifier needs exact known product codes and also semantic paraphrases. Which experimental conclusion is justified?',
    ['Compare sparse and embedding-based representations on the same split, including rare-code and paraphrase slices. Either representation may help different cases.','Choose sparse counts without evaluation because unseen paraphrases must activate the same coordinates as known wording.','Compare sparse counts on older formal messages against embeddings on newer informal messages and attribute every score difference to representation.','Choose mean-pooled embeddings without evaluation because semantic similarity guarantees exact product-code discrimination.'],0,
    'ثبّت تقسيم البيانات وباقي ظروف التجربة، وقارن الأداء على أكواد نادرة وإعادة صياغة بشكل منفصل. العدّ ممكن يحافظ على AB-12 كخاصية مستقلة، والتمثيل الكثيف ممكن يقرّب replace من swap. اختيار الأفضل محتاج قياس.',
    ['في BoW كلمتين مختلفتين غالبًا ليهم خانتين مختلفتين.','تغيير الزمن والأسلوب مع التمثيل يمنع عزل سبب الفرق.','متوسط المتجهات ممكن يخفي فرق صغير بين كودين.']);
  add(27,'18',1,'NLP task outputs','L1 pp.9, 15','R19, R83, R96, R98',
    'Which pairing of NLP task and output is correct?',
    ['Sentiment classification → spans, named-entity recognition → a ranking, translation → one category.','Sentiment classification → a ranking, named-entity recognition → a full translation, translation → one category.','Sentiment classification → a full translation, named-entity recognition → one document category, translation → a ranking.','Sentiment classification → a label, named-entity recognition → spans, translation → a new text sequence.'],3,
    'لو المدخل “I love Cairo”، تصنيف المشاعر يرجّع Positive، واستخراج الكيانات يحدّد Cairo كمكان، والترجمة تكتب «أنا بحب القاهرة». الناتج في كل حالة مختلف في شكله.',
    ['تحديد المقاطع للكيانات، والترجمة محتاجة كلمات مش فئة.','ترتيب نتائج البحث مش تصنيف المشاعر، وNER مش ترجمة.','تسمية المستند كله ماتحدّدش أماكن الكيانات، والترجمة مش ترتيب.']);
  const ticket='An electronics company needs to suggest the next word in a support ticket, classify incoming messages as technical issue, replacement or cancellation, and rewrite each message as a concise English ticket preserving product, requested action and negation. Some messages are long and contain corrections near the end. Customer: “AB-12 keeps restarting. I previously asked to cancel it, but do not cancel it. Replace the charger.” Required ticket: “Replace the charger for AB-12. Do not cancel the order.” ';
  add(28,'19',7,'Dynamic attention','L5 pp.34–48','R98, R99, R108',
    ticket+'The encoder states remain fixed while the ticket is generated. How can the decoder focus on “replace the charger” at one step and “do not cancel” at another?',
    ['Re-encode the message at every step','Use decoder-state-dependent attention','Mean-pool the encoder states once','Use identical attention weights throughout'],1,
    'حالات الرسالة ثابتة لكن استعلام الـdecoder بيتغيّر مع الكلمات اللي اتولّدت. احسب درجات توافق جديدة في كل خطوة وطبّعها، فيقدر تركيزه يتحوّل من الشاحن للنهي عن الإلغاء.',
    ['المصدر اتشفّر خلاص، وتكرار نفس الحساب مش مطلوب.','متوسط ثابت مش هيغيّر التركيز بين الخطوات.','تثبيت الأوزان مع نفس القيم هيرجّع نفس السياق.']);
  add(29,'19',7,'Attentive encoder–decoder','L5 pp.8–10, 26–32, 52–53','R95, R98, R99',
    ticket+'Which design best performs the third task and handles the late correction?',
    ['Unconditional ticket language model','Mean-pooled message classifier','Attentive encoder–decoder','Final-state decoder only'],2,
    'المطلوب إعادة صياغة، فمحتاج نموذج يقرأ الرسالة كلها ويولّد تذكرة جديدة مرتبطة بيها. الانتباه بيسمح له يرجع لجملة التصحيح المتأخرة وللكود في البداية. راجع إن الناتج احتفظ بالنفي.',
    ['ممكن يكتب تذكرة سليمة لغويًا بس من غير ارتباط بطلب العميل.','المصنّف بيرجّع فئة، مش تذكرة.','الاعتماد على آخر حالة بس بيضغط كل التفاصيل في متجه واحد.']);
  add(30,'19, 20, 21',5,'Autocomplete','L4 pp.2–3, 10, 15','R94, R95',
    'An electronics company needs next-word suggestions for English support tickets. While an employee types “Replace the damaged…”, what should the model predict?',
    ['A category for the complete message','A vector representing the message','A next-word distribution given the prefix','A complete ticket from a source message'],2,
    'الموظف لسه بيكتب. استخدم البادئة المتاحة عشان تدي احتمال لكل تكملة زي charger أو cable، وبعد كده اعرض اقتراحات من التوزيع. مفيش كلمات لاحقة متاحة.',
    ['ده هدف تصنيف الرسالة بعد اكتمالها.','المتجه تمثيل وسيط ولسه محتاج تحويل لاحتمالات كلمات.','ده هدف إعادة الصياغة، والمطلوب كلمة تالية.']);
  const messages='Consider these two messages: “Cancel AB-12, do not replace the charger.” and “Replace the charger, do not cancel AB-12.” ';
  add(31,'20, 21',3,'Mean pooling and negation','L3 pp.14–17','R18, R97, R103',
    messages+'Lowercase the words and remove sentence punctuation before representing them. Use one fixed, context-independent embedding per word. With simple mean pooling, what happens?',
    ['Same vector, different meanings','Different vectors, same meaning','Same vector, same meaning','Different vectors, different words'],0,
    'بعد التطبيع نفس الكلمات بنفس التكرار. مجموع المتجهات الثابتة ما بيتغيّرش مع ترتيب الجمع، والقسمة على نفس العدد تدي نفس المتوسط. لكن not بتنفي الاستبدال في الأولى والإلغاء في التانية.',
    ['متجه الكلمات الثابتة مالوش معلومة عن مكان الكلمة، والطلبين متعارضين.','تساوي المتوسط مش دليل على تساوي المعنى.','الكلمات نفسها موجودة بعد التطبيع، والاختلاف في ترتيبها.']);
  add(32,'20, 21',6,'LSTM sentence encoding','L4 pp.32–35, 42 · L3 pp.14–17','R18, R51, R96, R103',
    messages+'With fixed, context-independent word embeddings, the classifier must distinguish these two messages despite their identical normalized word counts. Which message representation is most suitable?',
    ['Mean of the word embeddings','Sum of the one-hot vectors','Final state of a trained LSTM encoder','Bag-of-words frequency vector'],2,
    'الـLSTM بيحدّث حالته بعد كل كلمة، فممكن يتعلّم يفرّق بين “do not replace” و“do not cancel”. آخر حالة بتلخّص الترتيب اللي شافه. دي قدرة للنموذج، وجودها مش ضمان لدقة التصنيف.',
    ['متوسط نفس المتجهات الثابتة هيتساوى في الرسالتين.','جمع one-hot بيرجع عدد مرات ظهور كل كلمة.','تكرارات الكلمات متطابقة حتى لو طبّعتها بطول الرسالة.']);
  return rows;
})();
