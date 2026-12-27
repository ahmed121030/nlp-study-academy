// Two independent, original applied scenarios per module.
window.cases = [
  [1, 'مساعد في مكتبة بيفهم «عايز أحجز كتاب» لكنه بيترجم «كتب» كفعل في «دي كتب جديدة». حدّد نوع الغموض، واقترح مرحلتين يعالجوه، وصمّم اختبار يفرّق الفهم عن حفظ أكتر قراءة منتشرة.',
    'من غير تشكيل، كتب ممكن تبقى كَتَبَ أو كُتُب. التحليل الصرفي يطلّع القراءات الممكنة، وبعدها نموذج سياقي يختار الاسم هنا لأن «دي» و«جديدة» قرائن قوية. قارِنها بـ«هو كتب رسالة». اعمل اختبار متوازن للقراءتين في جمل جديدة، وقِس الدقة لكل قراءة مقابل خط أساس بيختار الأشهر. لو اختبرت على الأسماء بس، الدقة العالية مش دليل على فهم السياق.',
    'Generate morphological analyses, then disambiguate them using sentence context. Test both readings on balanced unseen examples against a majority-sense baseline.'],
  [1, 'نظام شكاوى اتدرّب على إيميلات فصحى. دقته وقعت في محادثات من نوع «الـorder اتأخر تاني». إزاي تعرف إذا كان السبب اللهجة ولا خلط اللغات؟ وإيه اللي هتسجّله في Corpus Datasheet؟',
    'كوّن أربع مجموعات متقاربة في الطول ونوع الشكوى، فصحى وعامية وكل واحدة بخلط لغات ومن غيره. ثبّت النموذج وقارن Macro-F1 وفروق الأخطاء بين المجموعات. افصل العملاء بين التدريب والاختبار عشان تمنع التسريب. وثّق الهدف، المصدر والفترة وطريقة أخذ العينة، اللهجات، تمثيل المجموعات، الترميز والخصوصية وحدود الاستخدام. فرق الدقة الكلي لوحده مايعزلش السببين.',
    'Cross language variety with code-switching, control for intent and length, split by customer and report per-group macro-F1. Document sampling, demographics, annotation and limitations.'],
  [2, 'في بحث منتجات إلكترونية، حذف علامات الترقيم خلّى USB-C وUSBC يتخلطوا، والسعر 12.50 بقى 1250. صمّم ترتيب خطوات يحافظ على السعر ويتيح البحث عن تهجئات الموديل، واقترح اختبارين.',
    'حدّد الأسعار وأكواد المنتجات الأول بقواعد متخصصة. مثلًا النمط [0-9]+[.][0-9]{2} يلقط السعر ده لو العملة بتستخدم خانتين عشريتين بعد الفاصل. خزّن النص الأصلي والسعر كقيمة، واعمل اسم بديل للبحث من غير الشرطة لما الكتالوج يؤكد إنهم نفس المنتج. اختبر إن السعر يفضل 12.50 وإن كودين مختلفين مايندمجوش. تطبيق نفس الـNormalization على كل حاجة ممكن يمسح فرق مهم.',
    'Recognize prices and product codes before punctuation handling. Preserve original identifiers, index verified aliases and test for decimal loss and accidental collisions.'],
  [2, 'BPE اتدرّب على قاموس، وتعلّم بالترتيب (l,o) ثم (lo,w) ثم (e,r). وقت الاختبار ظهر lower لأول مرة، وكل الحروف معروفة. ورّيني التقسيم، واشرح إيه اللي يحصل لو درّبت الـmerges على الاختبار من جديد.',
    'ابدأ بـ l o w e r. بعد أول دمج تبقى lo w e r، وبعد التاني low e r، وبعد التالت low er. مفيش قاعدة تدمج القطعتين. الـLearner بيعدّ الأزواج وقت التدريب، والـSegmenter بيطبّق ترتيب ثابت. إعادة التعلّم على الاختبار تسرّب معلومات وممكن تنتج وحدات النموذج مالوش صفوف ليها. الكلمة الجديدة هنا قابلة للتمثيل لأن الرموز الأساسية موجودة.',
    'Apply the learned merges in rank order to obtain [low, er]. Refitting on test data leaks information and may create tokens with no trained embeddings.'],
  [3, 'مصنّف رسائل عن الحيوانات بيدي «dog bites man» و«man bites dog» نفس التصنيف رغم إن المطلوب مين اللي عضّ. قارِن Unigram BoW وNBOW وBigrams، واختار أبسط إصلاح واختبار ليه.',
    'في الجملتين كل كلمة ظهرت مرة. العدّ واحد، وجمع نفس الـembeddings بأي ترتيب بيدي نفس الناتج. الـBigrams بتفرّق بين dog bites وman bites، فابدأ بيها على المهمة الصغيرة دي. جرّب أزواج معكوسة ما شافهاش التدريب، وخلي بالك من الندرة لما أسماء جديدة تدخل. لو الفاعل بعيد عن الفعل جرّب نموذج سياقي بدل توسيع n بلا حدود.',
    'Unigram counts and summed embeddings are invariant to reordering. Add bigrams to capture local roles, test reversed pairs and consider a contextual classifier for longer dependencies.'],
  [3, 'فريق دعم استخدم Multinomial Naive Bayes. كلمة refund موجودة في قاموس التدريب بس ما ظهرتش في فئة الشحن. كلمة تانية جديدة تمامًا ظهرت في الاختبار. وضّح الفرق وعالج المشكلتين من غير تسريب.',
    'في فئة الشحن كسر refund صفر، فضربه يلغي درجة الفئة كلها. مع Add-one زوّد عدّ الكلمة بواحد وإجمالي توكنات الفئة بحجم القاموس. الكلمة الجديدة برّه القاموس أصلًا، فحوّلها إلى UNK متعلّم من كلمات نادرة أو تجاهلها حسب السياسة المحددة وقت التدريب. احسب اللوغاريتمات واجمعها مع log prior. تكبير القاموس بعد رؤية الاختبار بيغيّر المقامات.',
    'Apply add-one smoothing to unseen in-vocabulary class events. Map truly unknown words to a trained UNK token or ignore them consistently. Compare log scores including log priors.'],
  [4, 'محرّك بحث عنده مشكلة مع «مكتباتنا» اللي ما ظهرتش في التدريب، ومع «عين» بمعنى عضو أو نبع. قارِن Word2Vec وfastText ونموذج سياقي، واقترح تقييم منفصل لكل مشكلة.',
    'Word2Vec التقليدي محتاج صف للكلمة الكاملة. fastText يقدر يركّب تمثيل من أجزاء حروف اتعلّمت قبل كده، لكن نفس الكتابة لسه ليها تمثيل ثابت. نموذج سياقي يفرّق «عين المريض» و«عين المياه» من الجيران. قِس استرجاع النتائج للكلمات الجديدة في مجموعة، ودقة اختيار المعنى في جمل متقابلة في مجموعة تانية. تشابه الحروف وحده ما يضمنش المعنى.',
    'Use character n-grams for unseen forms and contextual states for polysemy. Evaluate OOV retrieval and context-sensitive sense selection separately.'],
  [4, 'عندك محرك توصيات بيقترح كلمة مع كلمة. المبرمج حوّل مخرجات sigmoid في SGNS لنسب مئوية وقال إن مجموعها لازم يساوي 100%. اشرح الغلط، وبيّن الاختيار الأنسب لو محتاج توزيع كامل.',
    'كل زوج بيتصنّف لوحده كحقيقي أو مسحوب من الضوضاء. لو درجتين خام بصفر، كل واحدة sigmoid بتاعتها 0.5، وإضافة زوج ثالث بنفس الدرجة تخلّي المجموع 1.5. لو محتاج توزيع شرطي على القاموس درّب بـFull Softmax، ساعتها الدرجات التلاتة المتساوية في قاموس من 3 تاخد تلت لكل واحدة. قسمة مخرجات SGNS على مجموعها مش نفس هدف التدريب.',
    'SGNS discriminates observed pairs from noise independently. Its sigmoid outputs need not sum to one. Train a vocabulary softmax when a normalized conditional distribution is required.'],
  [5, 'نموذج إكمال كلمات حقق Loss شبه صفر، لكن بعد «the train» بيكرر train. لقيت input = [the, train, left] والـlabels هي نفسها، وكل حالة شايفة الكلمة الحالية. صلّح تجهيز العينة واعمل اختبار للتسريب.',
    'سهل يتعلّم النسخ لأن الهدف قدامه. خُد المدخل [BOS, the, train, left] والهدف [the, train, left, EOS] مع منع النظر للمستقبل. غيّر أي كلمة بعد train وتأكد إن توزيع اللي بعدها قبل ما تقراها مايتغيّرش في وضع التقييم. احسب الـLoss على التوكنات الحقيقية بس. اتأكد كمان إن المكتبة مش بتعمل الـshift داخليًا فتطبّقه مرتين.',
    'Shift targets one step, enforce causal access and mask padding. Verify that changing unseen suffixes leaves prefix predictions unchanged and avoid double-shifting labels.'],
  [5, 'فريق اختار نموذج حروف لأن Perplexity بتاعته 4، ورفض نموذج كلمات نتيجته 30 على نفس الأخبار. هل المقارنة عادلة؟ اختار مقياس مشترك وفسّر إزاي تطبّقه.',
    'التوكن هنا وحدته مختلفة. توقّع حرف غالبًا أسهل من كلمة كاملة. استخدم نفس النص بترميز UTF-8 ونفس سياسة نهاية النص وتقسيم قابل للعكس، واجمع سالب log₂ لاحتمالات التوكنات في كل نموذج، واقسم كل مجموع على نفس عدد البايتات الأصلية. الأقل في Bits per byte أحسن بالمعيار ده. لو نموذج الكلمات بيحوّل كلمات مختلفة لـUNK، احسب تكلفة استعادة الأصل أو بلاش تعتبرها مقارنة عادلة.',
    'Token-level perplexities use different units. Compare total negative log₂ likelihood per original byte on identical held-out text with lossless encoding and consistent boundaries.'],
  [6, 'نموذج RNN بيتعامل مع تقارير طويلة. في دفعات الـgradient norm بيوصل لآلاف، وفي دفعات تانية أول الجملة مالوش تأثير على آخرها. حدّد اختبار وحل لكل عَرَض، وقول إيه اللي مش هيحلّه Clipping.',
    'سجّل معيار التدرّج قبل التحديث، وقِس التدرج بالنسبة للحالات المخفية على مسافات مختلفة. القيم الضخمة يناسبها Norm clipping قبل خطوة الـoptimizer. لو الإشارة بتضمحل كل ما ترجع لورا، جرّب LSTM أو GRU واختبر التبعيات البعيدة. القص بيصغّر المتجه الكبير فقط. راجع طول Truncated BPTT لأن فصل الرسم الحسابي بيقطع التدرّج تمامًا.',
    'Inspect gradient norms by batch and time lag. Clip exploding gradients, use gated memory for long dependencies and check whether truncated BPTT severs the required path.'],
  [6, 'نفس نموذج BiGRU مطلوب لتصنيف مراجعة كاملة وللتنبؤ بالكلمة اللي بعد كل موضع أثناء الكتابة. ليه التقييم ممكن يبقى مضلّل؟ اقترح تصميم وتقييم لكل مهمة.',
    'المراجعة كاملة متاحة وقت التصنيف، فادمج الاتجاهين وجمّع الحالات قبل رأس التصنيف وقِس F1. عند التنبؤ بعد كل موضع على جملة كاملة، الاتجاه العكسي شاف الكلمة المطلوبة. استخدم GRU أحادي الاتجاه مع هدف مزاح خطوة وقِس Perplexity على بادئات فعلية. تشغيل نموذج ثنائي على البادئة وحدها مش تسريب، بس هيحتاج يعيد الحساب مع كل توكن.',
    'A bidirectional encoder can classify complete reviews. For streaming next-token prediction, use shifted targets and a causal recurrent model. Compare predictions on prefixes only.'],
  [7, 'مترجم Seq2Seq بيدي ترجمة كويسة لأول سطر من عقد، وينسى اسم الشركة في آخره. الـdecoder بياخد آخر حالة من الـencoder بس. اقترح تعديل، وحدّد مصدر الـquery والـkeys والـvalues، وإزاي تختبر التحسّن.',
    'بدل ضغط العقد كله في متجه واحد، احتفظ بكل حالات المصدر. عند كل خطوة قارن حالة المفكّك بحالات المصدر، طبّق Softmax على درجات مواضع المصدر المتاحة، واجمع الحالات بأوزانها. الحالة الحالية للاستعلام وحالات المصدر للمفاتيح والقيم في النسخة البسيطة. قارن دقة نقل الأسماء حسب طول العقد. خريطة انتباه جميلة لوحدها مش دليل على صحة الترجمة.',
    'Use the decoder state as query and encoder states as keys and values. Compute a dynamic weighted context and evaluate entity retention across source lengths.'],
  [7, 'بوت تلخيص درجاته ممتازة أثناء Teacher Forcing لكنه بيكمّل غلط بعد أول كلمة خطأ وقت التشغيل. اعمل تتبّع صغير لأول خطوتين واقترح تقييم عادل.',
    'لو المرجع «بدأ الاجتماع» والنموذج قال «انتهى»، وقت التدريب بعد BOS بياخد «بدأ» الحقيقية في الخطوة التانية. وقت التوليد هياخد «انتهى» فيبني على غلطة. ده Exposure bias. احسب الخسارة بالمرجع وكمان ولّد من BOS لحد EOS أو حد أقصى وقارن الملخصات على نفس العينة. تغيير Beam size ممكن يحسّن البحث لكنه مايلغيش فرق تاريخ الإدخال.',
    'Teacher forcing feeds the gold prefix, while inference conditions on generated tokens. Evaluate free-running generations as well as teacher-forced loss to reveal error propagation.'],
  [8, 'طالب طبّق Causal mask بضرب درجات المستقبل في صفر قبل Softmax. درجات الصف [−2, −1, 4]، والمسموح أول عمودين بس. اشرح النتيجة وصحّحها، واكتب اختبار بسيط.',
    'بالضرب الصف يبقى [−2,−1,0] والمستقبل ياخد أكبر وزن لأن exp(0)=1. حط سالب ما لا نهاية بدل الدرجة التالتة. بعد التطبيع الأوزان تقريبًا [0.269,0.731,0]. غيّر توكن المستقبل وشوف إن الخرج الحالي ثابت وقت التقييم. لو كل الصف محجوب عالج الصف صراحة عشان ما تقسمش على صفر.',
    'Set blocked logits to negative infinity before softmax. The valid weights are approximately 0.269 and 0.731. Check that future-token changes cannot affect the current output.'],
  [8, 'في Transformer للترجمة، المصدر 7 توكنات والهدف 4، وفي كل رأس dₖ=8 وdᵥ=6. زميلك عامل Cross-Attention بحجم 7×7 وبيحجب كل كلمة مصدر بتيجي بعد رقم خطوة الهدف. شخّص المشكلتين.',
    'كل موضع هدف محتاج استعلام، يبقى Q أبعاده 4×8. المصدر يدي K بحجم 7×8 وV بحجم 7×6. حاصل QKᵀ حجمه 4×7. اقسم على جذر 8 وطبّع كل صف واضرب في V فتطلع 4×6. في الترجمة العادية المصدر كله متاح، احجب padding بس في المصدر. القناع المثلث مكانه Self-Attention بتاع الهدف.',
    'Decoder queries attend to all valid encoder positions. Per head, the score matrix is 4×7 and the output is 4×6. Mask source padding and apply causality to target self-attention.'],
  [9, 'مترجم بيبدأ باختيار A باحتمال 0.6 أو B باحتمال 0.4. أقوى تكملة لـA احتمالها 0.45 ولـB احتمالها 0.9، وكل المسارات بتنتهي بعد خطوتين. قارِن Greedy وBeam بعرض 2، وهل العرض الأكبر يضمن أحسن ترجمة؟',
    'Greedy يختار A من أول خطوة، فاحتمال جملته 0.6×0.45=0.27. Beam يحتفظ بالبدايتين ويقارن التراكم، فيفوز مسار B لأن 0.4×0.9=0.36. جمع log probabilities مكافئ للضرب. عرض محدود ممكن يستبعد المسار الأفضل بدري، وحتى أعلى احتمال من النموذج مش ضمان لجودة بشرية.',
    'Greedy yields 0.27, whereas width-two beam search retains B and finds 0.36. Finite beams can prune good prefixes, and model likelihood is not human adequacy.'],
  [9, 'فريق بيراجع ترجمة مهن من لغة الضمير فيها محايد. BLEU الكلي اتحسن لكن كل الأطباء اتترجموا بصيغة مذكر. صمّم اختبار للانحياز ووضّح حدود المرجع الواحد.',
    'ثبّت الجملة وبدّل المهنة فقط في أزواج متقابلة. افصل أمثلة فيها قرينة صريحة عن جمل غامضة. في الأولى احسب نسبة مخالفة القرينة لكل مهنة، وفي التانية قارن توزيع الصيغ مع مراجعة بشرية وبدائل مقبولة. BLEU بيقيس تطابق مقاطع مع مراجع، فمرجع واحد ممكن يعاقب ترجمة سليمة، والمتوسط ممكن يخفي فرق مجموعة صغيرة.',
    'Audit matched occupation pairs, separate explicit cues from ambiguous inputs and report group-level errors. Supplement BLEU with multiple valid references and human judgments.'],
  [10, 'مطلوب نظام يردّ على سؤال من لائحة الجامعة بمقطع حرفي من النص، ونظام تاني يكتب رد جديد. اختار رأس BERT أو GPT لكل مهمة، وحدّد المدخل والخرج وخطر كل اختيار.',
    'للاقتباس جهّز [CLS] question [SEP] passage [SEP] مع BERT، وطلّع درجة بداية ونهاية لكل توكن. اختار مقطع صالح من الفقرة مع دعم «مفيش إجابة» لو متدرّب عليها. للتأليف حط اللائحة والسؤال في بادئة GPT وولّد توكن ورا التاني. أول طريقة محدودة بكلام الفقرة، والتانية ممكن تضيف معلومة مش موجودة فلازم تحقق من المصدر.',
    'Use a bidirectional span extractor for verbatim answers and a causal decoder for free-form generation. Constrain valid spans, handle missing answers and verify generated claims.'],
  [10, 'شركة عندها 8 أمثلة مصنّفة ونموذج GPT ثابت، وعايزة تفرّق أثر التعليمات عن أثر الأمثلة. اقترح تجربة Zero-shot وFew-shot، وإزاي تختلف عن Fine-tuning وإزاي تمنع تسريب الإجابات.',
    'ثبّت النموذج والتعليمات وصيغة الخرج وإعدادات التوليد والاختبار. جرّب مرة من غير أمثلة، ومرة حط أمثلة متوازنة قبل السؤال وغيّر ترتيبها في أكتر من تجربة. افصل الاختبار عن الأمثلة واحذف شبه المكرّر، وقارن Macro-F1 والتكلفة. في الحالتين الأوزان ثابتة. الـFine-tuning بيغيّر بارامترات بالتدرّج وممكن يحفظ الثمانية لوحدهم.',
    'Compare identical prompts with and without labeled demonstrations, vary their order and evaluate on a deduplicated held-out set. In-context learning keeps weights fixed, while fine-tuning updates parameters.']
];

// Replace all {n} in the prompt with the selected integer. Only round at display.
window.numbers = [
  [1,'Corpus sampling','عندك {n} آلاف جملة، ربعهم عامية. عايز عيّنة طبقية 20% من كل مجموعة. هتاخد كام جملة عامية؟',
    n=>50*n, n=>'ابدأ بعدد جمل العامية، واضربه في نسبة السحب. '+n+' × 1000 × 0.25 × 0.20 = '+50*n+' جملة. نسبة العامية لوحدها مش نسبة السحب.'],
  [2,'Type-token ratio','كرّر الجملة «Data drives data» بالضبط {n} مرات واعمل Case folding. من غير علامات ترقيم، احسب عدد الـtypes مقسوم على عدد الـtokens ككسر عشري.',
    n=>2/(3*n), n=>'بعد توحيد حالة الحروف فاضل data وdrives. التكرار يزوّد عدد المواضع بس. النسبة 2 ÷ '+3*n+' = '+2/(3*n)+'.'],
  [2,'BPE pair frequency','في تدريب BPE عندك banana بتكرار {n} وband بتكرار 3. قبل أي دمج، كام مرة بيظهر زوج الحروف المتجاورة (a,n) في الكوربس؟',
    n=>2*n+3, n=>'جوه banana فيه an مرتين، وجوه band مرة. وزّن كل عدد بتكرار الكلمة، يبقى 2 × '+n+' + 3 = '+(2*n+3)+'.'],
  [2,'BPE segmentation','كلمة aaaaaa اتكررت {n} مرات. نفّذ قاعدة واحدة (a,a) مرة على كل المواضع غير المتداخلة، من غير رمز نهاية الكلمة. كام توكن هيفضل في الكوربس؟',
    n=>3*n, n=>'كل كلمة فيها 5 أزواج متجاورة متداخلة، بس الدمج بيستهلك كل حرف مرة واحدة. النتيجة aa aa aa، فالإجمالي 3 × '+n+' = '+3*n+'.'],
  [3,'TF-IDF','كلمة اتكررت {n} مرات في مستند من 40 توكن. ظهرت في 5 مستندات من 500. استخدم TF نسبي وIDF بالـlog₁₀ من غير smoothing. احسب الوزن.',
    n=>n/20, n=>'TF = '+n+'/40. عدد المستندات اللي فيها الكلمة هو 5، فـIDF = log₁₀(500/5) = 2. اضرب الاتنين يطلع '+n/20+'.'],
  [3,'Laplace smoothing','قاموس حجمه 12، وفئة فيها 28 توكن منهم {n} ظهور لكلمة sale. احسب P(sale | class) في Multinomial NB مع add-one.',
    n=>(n+1)/40, n=>'هنضيف واحد لكل كلمة ممكنة في القاموس، يعني البسط '+(n+1)+' والمقام 28 + 12 = 40. الاحتمال '+(n+1)/40+'.'],
  [3,'Naive Bayes posterior','فئتين فقط A وB. بعد ضرب الـprior في likelihood، الدرجات غير المطبّعة {n}×10⁻⁴ و3×10⁻⁴ بالترتيب. احسب P(A | text).',
    n=>n/(n+3), n=>'اقسم درجة A على مجموع الدرجتين. العامل 10⁻⁴ بيتلغي من البسط والمقام، فيتبقى '+n+' ÷ '+(n+3)+' = '+n/(n+3)+'.'],
  [3,'Neural Bag of Words','متجهين (2,1) و(−1,3) بأوزان {n} و2. استخدم المتوسط الموزون في NBOW. احسب المركّبة الأولى.',
    n=>(2*n-2)/(n+2), n=>'المجموع الموزون لأول بُعد = 2 × '+n+' − 2. اقسم على مجموع الأوزان '+(n+2)+' مش عدد الكلمات، يطلع '+(2*n-2)/(n+2)+'.'],
  [4,'Cosine similarity','متجه البحث ({n},1) ومتجه المستند (1,−1). احسب Cosine similarity.',
    n=>(n-1)/Math.sqrt(2*(n*n+1)), n=>'حاصل الضرب الداخلي '+(n-1)+'. الطولين √'+(n*n+1)+' و√2. بعد القسمة على حاصل ضرب الطولين التشابه '+(n-1)/Math.sqrt(2*(n*n+1))+'.'],
  [4,'Euclidean distance','احسب المسافة الإقليدية بين (1,{n},−2) و(4,0,2).',
    n=>Math.sqrt(n*n+25), n=>'فروق الأبعاد −3 و'+n+' و−4. ربّع كل فرق علشان الإشارات ماتلغيش بعض، وخد الجذر. √(9 + '+n*n+' + 16) = '+Math.sqrt(n*n+25)+'.'],
  [4,'SGNS gradient','زوج سلبي في SGNS، والـlogit بتاعه ln({n}). احسب مشتقة Binary Cross-Entropy بالنسبة للـlogit للزوج ده بس.',
    n=>n/(n+1), n=>'الهدف y=0. طبّق sigmoid فتلاقي p = 1/(1+1/'+n+'). مشتقة الخسارة p−y = '+n/(n+1)+'. لو حسبت إشارة التحديث y−p هتقلب العلامة.'],
  [4,'GloVe weighted loss','خلية GloVe عدّها {n}، وزنها 0.5، والـdot product يساوي 2 ومجموع الانحيازين −0.5. احسب مساهمتها في مجموع المربعات الموزونة بالـln من غير عامل إضافي.',
    n=>0.5*(1.5-Math.log(n))**2, n=>'التقدير 2−0.5=1.5. الهدف ln('+n+') لأن المعطى عدّ مش احتمال. المساهمة 0.5 × (1.5 − ln('+n+'))² = '+0.5*(1.5-Math.log(n))**2+'.'],
  [4,'fastText subwords','كلمة معروفة طولها {n} حروف. ضيف علامتين للحدود، وعدّ كل مواضع الـ3-grams والـ4-grams، ومعاهم مُعرّف الكلمة المستقل. كام مساهمة في المجموع؟',
    n=>2*n, n=>'الطول بعد الحدود '+(n+2)+'. عدد المواضع لطول k هو L−k+1. يبقى '+n+' + '+(n-1)+' + 1 = '+2*n+'. مُعرّف الكلمة مستقل حتى لو فيه مقطع بنفس الشكل.'],
  [5,'Sequence probability','نموذج لغة أسند احتمالات شرطية متتالية 1/2 و1/{n} و1/4 للتوكنات الفعلية. احسب احتمال التسلسل من غير EOS.',
    n=>1/(8*n), n=>'حسب قاعدة السلسلة بنضرب الاحتمالات الشرطية. 1/2 × 1/'+n+' × 1/4 = 1/'+8*n+' = '+1/(8*n)+'.'],
  [5,'Cross-entropy','احتمال التوكن الصحيح 1/2 في أول موضع و1/2^{n} في التاني. احسب متوسط Cross-Entropy بالـbits لكل توكن، والأس في الكسر التاني بيخص المقام.',
    n=>(1+n)/2, n=>'سالب log₂ للاحتمال الأول 1 وللتاني '+n+'. اجمع الخسارتين واقسم على عدد المواضع، يطلع '+(1+n)/2+' bits/token.'],
  [5,'Perplexity','احتمال تسلسل من 4 توكنات بالكامل هو 1/({n}²). احسب Perplexity للتسلسل ده من غير توكنات إضافية.',
    n=>Math.sqrt(n), n=>'اقلب الاحتمال فتاخد '+n*n+' وبعدين خد الجذر الرابع لأن فيه 4 تنبؤات. ده بيساوي √'+n+' = '+Math.sqrt(n)+'.'],
  [5,'Trigram probabilities','نموذج Trigram من غير smoothing شاف السياق go to عشرين مرة، منها {n} مرات بعدها school. احسب احتمال school بعد السياق ده.',
    n=>n/20, n=>'قسّم عدّ go to school على عدّ السياق go to اللي له تكملة. الناتج '+n+'/20 = '+n/20+'. مالناش دعوة بإجمالي school في الكوربس.'],
  [5,'Fixed-window model','نموذج نافذته {n} كلمات، بيلزق embeddings بُعدها 12 لكل كلمة. طبقة مخفية من 16 وحدة مع bias مستقل لكل وحدة. كام بارامتر في الطبقة دي وحدها؟',
    n=>12*n*16+16, n=>'عرض المدخل بعد اللصق '+12*n+'. لكل وحدة وزن لكل مدخل وbias واحد. الإجمالي ('+12*n+' + 1) × 16 = '+(12*n*16+16)+'.'],
  [6,'Gradient clipping','متجه التدرّج (6,−8) وعتبة الـL2 norm هي {n}. احسب المركّبة التانية بعد القص.',
    n=>-8*n/10, n=>'المعيار √(36+64) = 10. العتبة أصغر، فهنضرب المتجه كله في '+n+'/10 للحفاظ على الاتجاه. المركّبة التانية −8 × '+n+'/10 = '+(-8*n/10)+'.'],
  [6,'LSTM readout','خلية LSTM بقيمة سابقة 1 وf={n}/10 وi=0.4 والمرشّح −0.5 وبوابة الخرج o=0.8. احسب الحالة المخفية الجديدة h.',
    n=>0.8*Math.tanh(n/10-0.2), n=>'حدّث الذاكرة الأول. c = '+n+'/10 × 1 + 0.4 × (−0.5) = '+(n-2)/10+'. اقرأ منها عبر h=0.8 tanh(c) = '+0.8*Math.tanh(n/10-0.2)+'.'],
  [6,'GRU interpolation','في GRU وزن المرشّح u={n}/10. الحالة القديمة −0.4 والمرشّح 0.6. احسب الحالة بعد التحديث.',
    n=>(n-4)/10, n=>'بما إن u هو وزن الجديد، القديم وزنه 1−u. الناتج (1−'+n+'/10)×(−0.4) + ('+n+'/10)×0.6 = '+(n-4)/10+'.'],
  [6,'Backpropagation through time','على مسار رجوعي واحد من {n} انتقالات، كل مشتقة محلية 0.5 والتدرّج عند النهاية 2. احسب مساهمة المسار ده في التدرّج عند البداية.',
    n=>2*0.5**n, n=>'قاعدة السلسلة بتضرب المشتقات على طول نفس المسار. 2 × 0.5^'+n+' = '+2*0.5**n+'. جمع المساهمات بيحصل لو فيه أكتر من مسار.'],
  [7,'Dot-product attention','استعلام q=(2,−1) ومفتاح k=({n},3). احسب درجة Dot-product الخام من غير scaling أو Softmax.',
    n=>2*n-3, n=>'اضرب المركّبات المتناظرة واجمعها. 2 × '+n+' + (−1) × 3 = '+(2*n-3)+'. الدرجة لسه مش احتمال.'],
  [7,'Bilinear attention','لـq=(1,2) وk=({n},1) كمُتّجهات عمودية وW صفوفها (2,−1) و(1,3)، احسب qᵀWk.',
    n=>4*n+5, n=>'الأول حوّل المفتاح. Wk = ('+(2*n-1)+','+(n+3)+'). بعد كده اضرب داخليًا في q، فيطلع '+(2*n-1)+' + 2 × '+(n+3)+' = '+(4*n+5)+'.'],
  [7,'Attention normalization','القيم بعد تطبيق exp على درجات الانتباه هي [2,{n},3]. احسب وزن الموضع التاني.',
    n=>n/(n+5), n=>'المعطى بالفعل بعد الأس، فاجمعه مرة واحدة. المقام 2 + '+n+' + 3 = '+(n+5)+'. الوزن '+n+'/'+(n+5)+' = '+n/(n+5)+'.'],
  [7,'Context vector','درجتين خام 0 وln({n})، وقيمتين V₁=(2,−1) وV₂=(0,3). احسب المركّبة التانية لمتجه السياق.',
    n=>(3*n-1)/(1+n), n=>'بعد exp الدرجتين يبقوا 1 و'+n+'. طبّع بالأجمالي واضرب في تاني مركّبة من كل قيمة. (−1 + 3 × '+n+') ÷ '+(1+n)+' = '+(3*n-1)/(1+n)+'.'],
  [8,'Scaled dot-product','بُعد المفتاح 16، والـdot products الخام [0,{n}]. احسب وزن المفتاح الأول في Scaled Dot-Product Attention.',
    n=>1/(1+Math.exp(n/4)), n=>'اقسم على √16 = 4 قبل Softmax. الوزن الأول exp(0)/(exp(0)+exp('+n+'/4)) = '+1/(1+Math.exp(n/4))+'.'],
  [8,'Causal mask','لجملة طولها {n} توكنات، كام خانة محجوبة في مصفوفة Causal Self-Attention لرأس واحد؟ اسمح بالقُطر ومفيش padding.',
    n=>n*(n-1)/2, n=>'أول صف بيحجب '+(n-1)+' خانات والأخير صفر. مجموع المثلث فوق القطر '+n+' × '+(n-1)+' ÷ 2 = '+n*(n-1)/2+'.'],
  [8,'Multi-head attention','عندك {n} رؤوس وكل رأس بيطلع 32 قيمة لكل موضع. بعد الـconcatenation عايز خرج بعرض 128. كام وزن في Wᴼ وحدها من غير bias؟',
    n=>n*32*128, n=>'بعد ضم الرؤوس عرض المدخل '+n*32+'. إسقاط الخرج بيوصّل كل بُعد بكل بُعد، يبقى عدد الأوزان '+n*32+' × 128 = '+n*32*128+'.'],
  [8,'Position-wise FFN','في Transformer عرضه 16 وعرض الـFFN الداخلي 64، الجملة فيها {n} توكنات. احسب عدد عمليات الضرب في الطبقتين الخطيتين للجملة كلها، وتجاهل الـbias والتفعيل.',
    n=>2048*n, n=>'الأوزان مشتركة بس الحساب بيتكرر لكل موضع. الضرب لكل توكن 16×64 + 64×16 = 2048. الإجمالي '+n+' × 2048 = '+2048*n+'.'],
  [9,'Beam search','مسار A درجته اللوغاريتمية −0.4 وتكملته −{n}/10. مسار B درجته −0.8 وتكملته −0.3. احسب أعلى درجة تراكمية من غير تطبيع طول.',
    n=>Math.max(-(n+4)/10,-1.1), n=>'اجمع درجات الـlog على كل مسار قبل المقارنة. A = '+(-(n+4)/10)+' وB = −1.1. الأكبر هو '+Math.max(-(n+4)/10,-1.1)+(n===7?' والاتنين متعادلين.':'.')],
  [9,'BLEU brevity penalty','طول الترجمة المرشّحة {n} توكنات وطول المرجع 10. احسب Brevity Penalty فقط.',
    n=>Math.exp(1-10/n), n=>'الترجمة أقصر، فبنستخدم exp(1−r/c) حيث r المرجع وc المرشّح. exp(1−10/'+n+') = '+Math.exp(1-10/n)+'.'],
  [9,'Modified precision','مرشّح بيكرر cat عدد {n} مرات وبعدها dog مرة. المرجع cat dog. احسب Modified Unigram Precision من غير عقوبة طول.',
    n=>2/(n+1), n=>'حدّ المطابقات لكل كلمة هو عددها في المرجع. هنحسب cat مرة واحدة وdog مرة، على '+(n+1)+' توكنات. الدقة المعدّلة '+2/(n+1)+'.'],
  [9,'BLEU-2','الدقة المعدّلة للأحاديات {n}/10 وللثنائيات 1/4. الأوزان متساوية وBP=1. احسب BLEU-2 على مقياس من 0 لـ1.',
    n=>Math.sqrt(n/40), n=>'المتوسط هندسي لأننا بنجمع اللوغاريتمات بأوزان متساوية ثم نرجع بالأس. √(('+n+'/10)×0.25) = '+Math.sqrt(n/40)+'.'],
  [10,'BERT masking','في دُفعة من {n} آلاف توكن مؤهلة، BERT بيختار 15% لـMLM ويستبدل 80% من المختار برمز [MASK]. كام توكن متوقّع يظهر بالرمز ده؟',
    n=>120*n, n=>'عدد أهداف التدريب المتوقع '+150*n+'. من دول بس 80% هيتبدلوا بالرمز. '+150*n+' × 0.8 = '+120*n+'.'],
  [10,'BERT span head','مقطع فيه {n} توكنات مؤهّلة للإجابة. لو البداية لازم تكون قبل النهاية أو هي نفسها، كام مقطع متصل غير فاضي ممكن تختاره؟',
    n=>n*(n+1)/2, n=>'لو بدأت بالأول فيه '+n+' نهايات، ولو بدأت بآخر توكن فيه نهاية واحدة. مجموع الأعداد من 1 لحد '+n+' = '+n*(n+1)/2+'.'],
  [10,'GPT prompt budget','سعة السياق 1024 توكن. التعليمات والسؤال واخدين 160 توكن، وكل مثال مع فواصله 72 توكن. لو حطيت {n} أمثلة، أقصى كام توكن فاضلين للتوليد من غير حذف؟',
    n=>864-72*n, n=>'الأمثلة بتستهلك من نفس نافذة السياق. اطرح طول البادئة كلها من السعة. 1024 − 160 − '+n*72+' = '+(864-72*n)+' توكن.']
];

window.caseMcq = [
  {
    "opts": [
      "Morphological/POS ambiguity without diacritics: run morphological analyzer then contextual disambiguator, and test on balanced unseen verb vs noun sentences against majority baseline",
      "Pure character encoding corruption: delete all vowels permanently without testing context",
      "Named entity collision only: lowercase all Arabic text and drop morphological features",
      "Out-of-vocabulary error: assign randomly guessed verbs and evaluate solely on nouns"
    ],
    "a": 0,
    "wrong": [
      "",
      "العربية غير المشكلة تحتاج قرائن السياق مش حذف الحروف.",
      "المشكلة في اللبس الصرفي بين الفعل والاسم (كَتَبَ vs كُتُب).",
      "الاختبار على الأسماء بس يدي دقة مزيفة لأن الموديل هيحفظ الأشهر."
    ]
  },
  {
    "opts": [
      "Split only by message length and omit code-switching details from the datasheet",
      "Keep the same customers across train and test and report global micro-accuracy only",
      "Create 4 matched groups (MSA vs dialect × pure vs code-switched) keeping customers disjoint, compare per-group Macro-F1, and record purpose, dialect mix, demographics, and limits in the datasheet",
      "Force-translate Arabic dialect randomly and measure training perplexity only"
    ],
    "a": 2,
    "wrong": [
      "لازم نفصل بين تأثير اللهجة وتأثير خلط اللغات ونوثق التمثيل.",
      "وجود نفس العميل في التدريب والاختبار يعمل تسريب ويضلل الدقة الكلية.",
      "",
      "Perplexity التدريب ما بتعزلش سبب تراجع الدقة بين اللهجة والـ code-switching."
    ]
  },
  {
    "opts": [
      "Strip all periods and hyphens globally before indexing",
      "Keep raw decimal dots in prices with targeted regex rules ([0-9]+\\.[0-9]{2}), preserve original model IDs plus verified catalog aliases, and add unit tests for decimals and code collisions",
      "Fold every code to lowercase numbers only and evaluate on BLEU",
      "Apply random stemming to both prices and USB-C codes"
    ],
    "a": 1,
    "wrong": [
      "الحذف الأعمى هو اللي بوّظ السعر 12.50 لـ 1250 ودمج الأكواد.",
      "",
      "BLEU مش لاختبار حفظ الأسعار في محرك بحث.",
      "الـ Stemming مش مصمم لأكواد الهاردوير والأسعار العشرية."
    ]
  },
  {
    "opts": [
      "Segmenter yields [lo, wer]; retraining BPE on test data boosts zero-shot generalization safely",
      "Segmenter fails with <UNK> because no single merge matches \"lower\"",
      "Segmenter applies merges in learned order: (l,o)->lo, (lo,w)->low, (e,r)->er => [low, er]; refitting merges on test data causes data leakage and creates tokens lacking model embeddings",
      "Segmenter splits strictly into characters [l, o, w, e, r] ignoring the merge table"
    ],
    "a": 2,
    "wrong": [
      "الترتيب يطلع [low, er] وليس [lo, wer]؛ وإعادة تدريب BPE على الاختبار خطر!",
      "كل الحروف والدمجات موجودة فما تطلعش <UNK>.",
      "",
      "الـ Segmenter بيطبق القواعد التلاتة بالترتيب."
    ]
  },
  {
    "opts": [
      "NBOW solves reversed word order immediately by summing static embeddings",
      "Unigram BoW and summed NBOW are order-invariant; add bigram BoW (simplest fix capturing \"dog bites\" vs \"man bites\") and test on swapped unseen subject–object pairs",
      "Strip verbs completely so both sentences collapse cleanly into animal topics",
      "Use cosine similarity over TF-IDF unigrams to distinguish who bit whom"
    ],
    "a": 1,
    "wrong": [
      "جمع المتجهات تبديلي فـ u+v = v+u ويضيع الفاعل والمفعول!",
      "",
      "حذف الأفعال مش هيحل سؤال مين عض مين.",
      "TF-IDF Unigrams برضه ميعرفش ترتيب الكلمات."
    ]
  },
  {
    "opts": [
      "Zero counts annihilate class likelihood; apply add-one Laplace smoothing (+1 / (N_c + |V|)) for \"refund\", handle unseen words with a consistent training-time <UNK> or ignore policy (never expand |V| on test), and sum log probabilities",
      "Expand vocabulary |V| dynamically whenever new test words arrive and leave zeros unsmoothed",
      "Assign probability 0.5 to every OOV test word without changing the denominator",
      "Remove priors from log-scores so classes depend only on document length"
    ],
    "a": 0,
    "wrong": [
      "",
      "تكبير القاموس بعد رؤية الاختبار تسريب (Leakage) ويغير مقامات التدريب.",
      "لازم مجموع احتمالات القاموس يساوي 1 تحت تنعيم ثابت أو سياسة UNK.",
      "إزالة P(C) تغيّر التوزيع الخلفي الشرعي لـ Naive Bayes."
    ]
  },
  {
    "opts": [
      "Word2Vec handles new inflections from character n-grams while fastText disambiguates senses per context",
      "Use Word2Vec solely for both tasks and check only analogy accuracy",
      "Word2Vec needs whole-word entries; fastText composes unseen inflected forms (\"maktabatna\") from subword char n-grams; contextual models disambiguate polysemy (\"ayn\") — test OOV retrieval and contextual sense selection separately",
      "Char n-gram similarity alone resolves polysemous Arabic homographs identically across contexts"
    ],
    "a": 2,
    "wrong": [
      "العكس: fastText للـ subwords والتصريف الجديد، والسياقي لتعدد المعاني.",
      "Word2Vec التقليدي هيفشل في \"مكتباتنا\" لو مش في القاموس وكمان بيدي متجه واحد ثابت لكلمة \"عين\".",
      "",
      "نفس الحروف \"عين\" معناها بيتحدد بالسياق اللي حواليها مش بشكل الحروف."
    ]
  },
  {
    "opts": [
      "SGNS sigmoid values classify each target-context pair independently as real vs noise and do not sum to 1 (e.g. three zero logits give 0.5+0.5+0.5=1.5); train Full Vocabulary Softmax when a normalized probability distribution is required",
      "SGNS sigmoids always sum to 1 if learning rate is below 0.01",
      "Dividing sigmoid scores by their sum matches the full Cross-Entropy Softmax gradient exactly",
      "SGNS sums to 1 automatically once negative sampling k >= 5"
    ],
    "a": 0,
    "wrong": [
      "",
      "كل زوج بيتقيم مستقل بالسيجمويد ملوش دعوة بالـ learning rate.",
      "التقسيم البعدي مش نفس دالة الهدف ومبيعدلش تباعد الـ embeddings زي Softmax.",
      "زيادة k تزود المجموع وتقلله حسب العينات بس مبتعملش توزيع احتمالي مجموع 1."
    ]
  },
  {
    "opts": [
      "Duplicate every label twice so the model memorizes common transitions cleanly",
      "Shift targets one step right: input=[BOS, the, train, left], labels=[the, train, left, EOS], apply causal masking (mask padding in loss), check library isn't double-shifting, and test that altering future tokens leaves prefix predictions unchanged",
      "Keep identical inputs and labels and remove the causal mask for faster loss drop",
      "Use a bidirectional encoder trained on unmasked sentences for live autocomplete"
    ],
    "a": 1,
    "wrong": [
      "تكرار الـ label يخليه ينسخ الكلمة الحالية مش يتوقع التالية.",
      "",
      "هو ده بالظبط الباج (Copying Bug) اللي خلي الـ Loss يقع لصفر وهمياً!",
      "الـ Encoder الثنائي هيشوف المستقبل ويسرب الإجابة."
    ]
  },
  {
    "opts": [
      "Yes, lower perplexity of 4 proves the character model understands semantics better than 30",
      "No, token units differ cleanly; evaluate both on identical UTF-8 held-out text with lossless tokenization and compare total −log₂P normalized by exact original byte count (Bits Per Byte — lower is better)",
      "Convert the word model to <UNK> tokens completely so both scores are compared at 30",
      "Average perplexity with training accuracy across both vocabularies equally"
    ],
    "a": 1,
    "wrong": [
      "قاعدة الفخ: ممنوع مقارنة Perplexity بنوعين توكن مختلفين مباشرة!",
      "",
      "إخفاء كلمات بـ <UNK> بيغش الـ Perplexity لأن الكلمات السهلة بتتلخص في <UNK>.",
      "المقياس العادل الموحّد هو Bits Per Byte (أو نفس التقطيع القابل للعكس)."
    ]
  },
  {
    "opts": [
      "Gradient clipping restores forgotten early tokens even after truncated BPTT disconnects the graph",
      "Log gradient norms across batch and time distance: fix explosions (NaN/thousands) with norm clipping before optimizer.step(), and fix vanishing (forgetting starts) with LSTM/GRU gates — knowing clipping NEVER solves vanishing or broken BPTT links",
      "Both explosions and forgetting are solved identically by lowering batch size to 1",
      "Use vanilla RNN without gates paired with threshold τ=1000 clipping to eliminate decay"
    ],
    "a": 1,
    "wrong": [
      "الـ Clipping بيصغّر الضخم بس وميقدرش يكبّر التدرج الميت (Vanishing)!",
      "",
      "الـ RNN العادي بيفقد الإشارة عبر الزمن مهما صغر حجم الـ batch.",
      "حد τ=1000 برضه مش بيمنع تلاشي المشتقات الصغيرة."
    ]
  },
  {
    "opts": [
      "Run the exact same unmasked BiGRU during live streaming without prefix recomputation",
      "Use BiGRU (forward+backward pooled) + F1 for complete offline reviews; use unidirectional causal GRU with shifted next-token targets and prefix-only Perplexity for live typing to stop future leakage",
      "Use unidirectional GRU for full reviews and BiGRU trained on reversed sequences for live typing",
      "Evaluate live next-word perplexity across bidirectional states fed entire future sentences"
    ],
    "a": 1,
    "wrong": [
      "تشغيل BiGRU على نص كامل في التوقع الحي يسرب المستقبل!",
      "",
      "العكس هو الصحيح لكل مهمة.",
      "تغذية المستقبل في الـ Eval بتعمل غش وتدّي PPL كاذبة."
    ]
  },
  {
    "opts": [
      "Pass encoder final state h_T through two extra ReLU layers before decoding",
      "Retain all encoder hidden states hᵢ (Keys & Values), query them dynamically at each step using current decoder state (Query) via Softmax weights to form dynamic context cₜ, and verify entity recall across contract lengths",
      "Use encoder hidden states as Queries and ignore decoder outputs during scoring",
      "Check a single pretty heatmap slice on short sentences as sufficient proof"
    ],
    "a": 1,
    "wrong": [
      "متجه أخير واحد مهما كبرته بيفضل Bottleneck للجمل الطويلة.",
      "",
      "في Seq2Seq Attention الـ Decoder هو الـ Query والـ Encoder هو الـ Keys والـ Values.",
      "رسمة حلوة لوحدها بدون قياس نقل الأسماء عبر الأطوال لا تثبت التعميم."
    ]
  },
  {
    "opts": [
      "Increase Teacher Forcing ratio to 1.0 strictly during evaluation inference",
      "Diagnose Exposure Bias: training feeds ground-truth prefixes while free-running inference conditions on its own possibly wrong tokens (accumulating errors after first slip); fix evaluation by generating freely from BOS to EOS alongside teacher-forced loss",
      "Teacher forcing always matches inference perplexity regardless of decoding beam width",
      "Drop EOS completely so predictions repeat ground truth indefinitely"
    ],
    "a": 1,
    "wrong": [
      "وقت الاختبار الفعلي المرجع الصح مش معانا أصلاً!",
      "",
      "في فرق جوهري بين تدريب مع الكلمة الصح وتوليد حر على غلطات سابقة (Exposure Bias).",
      "حذف EOS يخلي النموذج يولّد بلا نهاية."
    ]
  },
  {
    "opts": [
      "Multiplying future score 4 by 0 turns it into logit 0 (exp(0)=1, giving future the LARGEST weight!); replace blocked position with −∞ before softmax so weights become [0.269, 0.731, 0], and verify future edits leave z₁..z₂ identical",
      "Multiplying by 0 successfully zeros out future attention weights before Softmax",
      "Weights become [0, 0, 1] only when setting blocked scores to −∞",
      "Zero out the weights after dividing by √d_k and skip Softmax completely"
    ],
    "a": 0,
    "wrong": [
      "",
      "فخ قاتل! e^0 = 1 أكبر من e^-1 و e^-2 فالمستقبل سرق أعلى وزن!",
      "الـ −∞ هي اللي بتطلع e^-∞ = 0 فيطلع الوزن صفر مش 1.",
      "Softmax لازم يتطبق عشان مجموع الأوزان يطلع 1."
    ]
  },
  {
    "opts": [
      "Cross-Attention is always N_src × N_src and masks future source tokens identically to causal decoding",
      "Decoder queries attend across all source positions (no causal mask over source — mask only padding): Q(4×8) · Kᵀ(8×7) gives 4×7 score matrix -> × V(7×6) outputs 4×6; causal mask belongs solely in target Self-Attention",
      "Encoder produces Queries of size 7×8 while Decoder provides Keys and Values of size 4×6",
      "Masking source padding happens after multiplying weights with Values"
    ],
    "a": 1,
    "wrong": [
      "7×7 في Cross-Attention خطأ في الأبعاد! المفروض صفوف الهدف × أعمدة المصدر (4×7).",
      "",
      "العكس: الـ Decoder (الهدف 4) هو الـ Query، والـ Encoder (المصدر 7) هو K و V.",
      "الماسك دايماً يتطبق على الـ logits قبل Softmax."
    ]
  },
  {
    "opts": [
      "Greedy selects A (total 0.6×0.45=0.27); Beam width 2 keeps A and B and chooses B -> 0.4×0.9=0.36; note larger beam can still prune paths early and highest probability does not guarantee human adequacy",
      "Greedy selects B (0.36) immediately because 0.9 > 0.45",
      "Beam search k=Infinity always guarantees human translation perfection beyond BLEU",
      "Probability multiplication cannot be mapped to adding log probabilities"
    ],
    "a": 0,
    "wrong": [
      "",
      "Greedy بيبص للخطوة الأولى بس (0.6 > 0.4) فيقع في فخ A.",
      "احتمال النموذج العالي أحياناً يفضل ترجمات قصيرة مكررة ومالوش ضمان بشري كامل.",
      "log(ab) = log a + log b أساس خوارزمية Beam Search."
    ]
  },
  {
    "opts": [
      "Relying strictly on single-reference corpus-average BLEU is enough to catch occupational gender bias",
      "Create counterfactual matched occupation pairs separated into cue-explicit vs ambiguous sentences, audit per-group bias metrics alongside human eval, and use multiple valid references since single-reference BLEU penalizes legitimate feminine variants",
      "Merge ambiguous sentences with explicit sentences so male doctor bias cancels in macro BLEU",
      "Evaluate BLEU-1 unigram precision exclusively to detect pronoun agreement violations"
    ],
    "a": 1,
    "wrong": [
      "المتوسط بيداري الانحياز، والمرجع الواحد بيعاقب صيغة صحيحة لو اختلف النوع.",
      "",
      "الخلط بيخفي مصدر الغلطة.",
      "BLEU-1 مبيقيسش التوافق النحوي والنوع عبر الجملة."
    ]
  },
  {
    "opts": [
      "Use GPT strictly for verbatim span index offsets and BERT for unconstrained paragraph drafting",
      "Use BERT bidirectional span extractor ([CLS] Q [SEP] Passage [SEP] -> start/end logits with valid span constraints + no-answer check) for verbatim answers, and GPT causal prefix decoding for free-form drafting paired with source grounding checks",
      "BERT cannot mark answer start and end positions inside a passage",
      "GPT decoding guarantees zero hallucinated regulations without verification"
    ],
    "a": 1,
    "wrong": [
      "المهام مقلوبة: BERT استخراجي حرفي، و GPT توليدي حر.",
      "",
      "ده بالظبط تصميم BERT للـ Extractive QA (SQuAD style)!",
      "التوليد الحر في GPT عرضة للهلوسة فمحتاج grounding/verification."
    ]
  },
  {
    "opts": [
      "Compare identical frozen-GPT prompts cleanly with 0 vs balanced few-shot demos (testing demo order too) on deduplicated held-out tests via Macro-F1; weights stay frozen in both ICL modes unlike gradient-updating Fine-tuning (which risks memorizing 8 samples)",
      "In-context learning runs backpropagation silently on the 8 prompt examples before inference",
      "Deduplication between prompt examples and evaluation tests inflates genuine accuracy cleanly",
      "Zero-shot and few-shot prompting work identically regardless of prompt wording or demo ordering"
    ],
    "a": 0,
    "wrong": [
      "",
      "في الـ Zero/Few-shot الأوزان بتفضل ثابتة تماماً (Frozen) وبيحصل استدلال في السياق فقط.",
      "التكرار والتداخل بين أمثلة البرومبت والتست تسريب بيزيّف الدقة.",
      "أداء Few-shot بيتأثر جداً بصياغة التعليمات وترتيب الأمثلة."
    ]
  }
];
