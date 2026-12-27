const guard=(b,t="راجع الأبعاد والمدخلات")=>{if(!b)throw Error(t)}
const sum=a=>a.reduce((x,y)=>x+y,0), vec=s=>{let a=String(s).trim().replaceAll('−','-').split(/[ ,،]+/).map(Number); guard(String(s).trim()&&a.every(Number.isFinite)&&a.length<201,"اكتب أرقام مفصولة بمسافة أو فاصلة");return a},
mat=s=>s.split(';').map(vec), num=s=>{let a=vec(s);guard(a.length===1);return a[0]}, nat=s=>{let a=num(s);guard(Number.isSafeInteger(a)&&a>0,"اكتب عدد صحيح موجب");return a},
same=(...a)=>guard(a.every(x=>x.length===a[0].length),"عدد العناصر لازم يتطابق"),dot=(x,y)=>{same(x,y);return sum(x.map((v,i)=>v*y[i]))},
unit=a=>guard(a.every(x=>x>=0&&x<=1),"القيم لازم تكون بين صفر وواحد"),
fmt=x=>Array.isArray(x)?'['+x.map(fmt).join(', ')+']':typeof x==='number'?String(+x.toPrecision(10)):x,
sg=x=>1/(1+Math.exp(-x)),soft=a=>{let max=Math.max(...a),u=a.map(x=>Math.exp(x-max));return u.map(x=>x/sum(u))},
mix=(w,v)=>{same(w,v);same(...v);return v[0].map((_,j)=>dot(w,v.map(r=>r[j])))}
function bpe([s,k,t]){
 let a=s.trim().split(/\s+/).map(x=>{let [w,f]=x.split(':');guard(w);return [[...w],nat(f??1)]}),test=[...t.trim()],steps=[]
 guard(test.length&&nat(k)<=100,"اختار من 1 لـ 100 دمج واكتب كلمة اختبار")
 for(let i=0;i<+k;i++){
 let map=new Map()
 for(let [w,f] of a)w.slice(1).forEach((r,j)=>{let pair=JSON.stringify([w[j],r]);map.set(pair,(map.get(pair)||0)+f)})
 if(!map.size)break
 let sorted=[...map].sort((x,y)=>y[1]-x[1]),[l,r]=JSON.parse(sorted[0][0])
 function merge(w){let out=[];for(let j=0;j<w.length;j++){if(w[j]===l&&w[j+1]===r){out.push(l+r);j++}else out.push(w[j])}return out}
 a=a.map(([w,f])=>[merge(w),f]);test=merge(test)
 steps.push(['بنعد كل زوج بتردد الكلمة ونختار الأعلى. عند التعادل بناخد أول ظهور. بنطبّق نفس القاعدة على الاختبار.',sorted.slice(0,5).map(([p,n])=>JSON.parse(p).join('+')+' × '+n).join('  /  ')+'  →  '+l+r+'\n'+a.map(([w,f])=>w.join(' ')+' × '+f).join('   |   ')+'\nTest → '+test.join(' ')])
 }
 return [test.join(' '),steps]
}
function tf(a){let [n,l,N,d]=a.map(nat);guard(n<=l&&d<=N);return [n/l*Math.log10(N/d),[['بنقسم على طول النص عشان نقيس التكرار النسبي.',n+' / '+l+' = '+fmt(n/l)],['بنقلل وزن الكلمات المنتشرة في مستندات كتير، وبعدين بنضرب العاملين.','log₁₀('+N+'/'+d+') = '+fmt(Math.log10(N/d))]]]}
function nb([prior,T,V,c,x]){
 prior=vec(prior);T=vec(T);V=nat(V);c=mat(c);x=vec(x);same(prior,T,c);unit(prior);same(x,...c);guard(V>=x.length&&Math.abs(sum(prior)-1)<1e-7&&[...x,...T,...c.flat()].every(q=>Number.isInteger(q)&&q>=0)&&c.every((r,i)=>sum(r)<=T[i]),'راجع التكرارات ومجموع الـ priors وحجم القاموس')
 let z=[],logs=c.map((r,i)=>{let p=r.map(v=>(v+1)/(T[i]+V)),l=Math.log(prior[i])+dot(x,p.map(Math.log));z.push(['ضيف واحد لكل كلمة وقسّم على إجمالي توكنات الفئة زائد حجم القاموس. ارفع كل احتمال لتكراره واضرب في الاحتمال القبلي.','Class '+(i+1)+' • P(w|c) = '+fmt(p)+'\n'+prior[i]+' × '+p.map((v,j)=>fmt(v)+'^'+x[j]).join(' × ')+' = '+fmt(Math.exp(l))]);return l})
 z.push(['طبّع الدرجات بالقسمة على مجموعها عشان تطلع الاحتمالات النهائية.',fmt(soft(logs))])
 return [logs.indexOf(Math.max(...logs))+1,z]}
function geometry(mode){return a=>{let [x,y]=a.map(vec);same(x,y);let p=x.map((n,i)=>n*y[i]),s=sum(p),nx=Math.hypot(...x),ny=Math.hypot(...y),d=x.map((n,i)=>(n-y[i])**2)
 if(mode===1)return [Math.sqrt(sum(d)),[['ربّع فرق كل بُعد عشان ما تلغيش الإشارات بعض.',fmt(d)],['اجمع وخد الجذر عشان ترجع لوحدة القياس.','√'+fmt(sum(d))]]]
 let z=[['اضرب العناصر المتناظرة واجمع عشان تقيس توافق المتجهين.',fmt(p)+' → '+fmt(s)]]
 if(mode===2)return [s,z]
 guard(nx*ny>0,'التشابه مش معرّف لمتجه طوله صفر');return [s/(nx*ny),[...z,['اقسم على الطولين عشان يتبقى أثر الاتجاه بس.',fmt(s)+' / ('+fmt(nx)+' × '+fmt(ny)+')']]]}}
function neg([v,u]){v=vec(v);u=mat(u);guard(u.length>=2);let s=u.map(x=>dot(x,v)),p=s.map(sg),d=p.map((q,i)=>Number(i===0)-q),loss=s.map((n,i)=>{let a=i?n:-n;return Math.max(0,a)+Math.log1p(Math.exp(-Math.abs(a)))})
 return [sum(loss),[['احسب الضرب الداخلي لكل زوج. أول واحد موجب والباقي ضوضاء.',fmt(s)],['كل درجة تتحوّل لاحتمال مستقل بالـ sigmoid.',fmt(p)],['اتجاه التصحيح في الشيت. مشتقة الخسارة عكس الإشارة.','y − p = '+fmt(d)],['نجمع خسارة كل زوج باستخدام سالب لوغاريتم احتمال التصنيف الصحيح.','BCE = '+fmt(loss)]]]}
function normalize(a){let x=vec(a[0]),e=+a[1];guard([0,1].includes(num(a[1])));let y=x,max=Math.max(...x);if(e)guard(x.every(v=>v>=0)&&max>0,'الأُسس غير سالبة ومجموعها لازم يبقى موجب');else y=x.map(n=>Math.exp(n-max));return [y.map(n=>n/sum(y)),[[e?'المعطى exp بالفعل. مفيش أس تاني.':'دي درجات خام. بنطرح أكبر درجة قبل الأس للاستقرار، وده ما بيغيّرش التوزيع.',e?fmt(x):'exp(s − '+max+') = '+fmt(y)],['اقسم كل عنصر على المجموع عشان الأوزان تجمع لواحد.','Σ = '+fmt(sum(y))]]]}
function lm(ppl){return ([p])=>{p=vec(p);unit(p);guard(!p.includes(0),'احتمال صفر يدي خسارة لا نهائية');let loss=p.map(x=>-Math.log2(x)),h=sum(loss)/loss.length;return [ppl?2**h:h,[['نضرب احتمالات الأهداف للحصول على احتمال التسلسل.','P = '+fmt(p.reduce((a,x)=>a*x,1))],['حوّل كل احتمال لمقدار مفاجأة بالـ bits.','−log₂ p = '+fmt(loss)],['اقسم على عدد الأهداف. للـ Perplexity ارفع 2 للمتوسط.','H = '+fmt(sum(loss))+' / '+p.length+' = '+fmt(h)+' bits']]]}}
function clip([v,k]){v=vec(v);k=num(k);guard(k>0);let n=Math.hypot(...v),f=Math.min(1,k/n);return [v.map(x=>x*f),[['احسب طول المتجه قبل التعديل.','‖g‖ = '+fmt(n)],['نضرب كله في نفس المعامل عشان الاتجاه يفضل ثابت. لو الطول صغير بنسيبه.','min(1, τ/‖g‖) = '+fmt(f)]]]}
function gate(gru){return a=>{let [x,f,i,c]=a.map(vec);if(gru){c=i;i=f;f=f.map(x=>1-x)}same(x,f,i,c);unit(f);unit(i);let old=x.map((n,j)=>n*f[j]),fresh=i.map((n,j)=>n*c[j]);return [old.map((n,j)=>n+fresh[j]),[['احتفظ بجزء من كل عنصر في الحالة القديمة.',(gru?'(1−u) ⊙ h':'f ⊙ c')+' = '+fmt(old)],['احسب المساهمة الجديدة واجمع عنصر بعنصر. قيم المرشح هنا للتدريب الحسابي زي الشيت وممكن تتعدّى مدى tanh.',(gru?'u ⊙ h̃':'i ⊙ c̃')+' = '+fmt(fresh)]]]}}
function context([w,v]){w=vec(w);v=mat(v);unit(w);guard(Math.abs(sum(w)-1)<1e-6,'مجموع الأوزان لازم يساوي واحد');let z=mix(w,v);return [z,v.map((r,i)=>['اضرب الـ Value في وزنها، وبعدين اجمع كل عمود لوحده.',w[i]+' × '+fmt(r)+' = '+fmt(r.map(n=>n*w[i]))])]}
function att([q,k,v,i]){q=vec(q);k=mat(k);v=mat(v);let pos=i?nat(i):k.length;guard(pos<=k.length);let s=k.map(r=>dot(q,r)),z=s.map((x,j)=>j<pos?x/Math.sqrt(q.length):-Infinity),w=soft(z);return [mix(w,v),[['قارن الـ Query بكل Key لحساب الدرجات الخام.','QKᵀ = '+fmt(s)],['اقسم على جذر بُعد المفتاح لتقليل التشبّع. بنحجب المستقبل قبل التطبيع لو الماسك شغّال.','dₖ = '+q.length+' • scaled = '+fmt(z)],['الـ softmax بيحوّل الصف لأوزان مجموعها واحد.','exp(s−max) = '+fmt(z.map(n=>Math.exp(n-Math.max(...z))))+'\nα = '+fmt(w)],...context([w.join(' '),v.map(r=>r.join(' ')).join(';')])[1]]]}
function heads(a){let [d,h,k,n]=a.map(nat);guard(d%h===0,'لازم العرض يقبل القسمة على عدد الرؤوس');return [[d/h,d*k],[['بنقسّم العرض بالتساوي على الرؤوس.','dₖ = '+d+'/'+h+' • Q,K,V per head = '+n+' × '+d/h],['بنعمل مقارنة لكل زوج مواضع ثم بنضم نواتج الرؤوس.',h+' × '+n+' × '+n+' scores → '+n+' × '+d],['الطبقة الداخلية بتوسع الخصائص وبعدين ترجعها.','FFN = '+d+' → '+d*k+' → '+d]]]}
function beam([k,s]){k=nat(k);let paths=s.split(';').map(r=>r.trim().split(/\s+/).map(t=>{let [w,x]=t.split(':');guard(w&&num(x)<=0,'كل خطوة كلمة وبعدها نقطتين ودرجة log غير موجبة');return [w,+x]}));same(...paths);let live=[''],steps=[]
 for(let i=0;i<paths[0].length;i++){let pool=new Map()
 for(let p of paths){let parent=p.slice(0,i).map(x=>x[0]).join(' ');if(!live.includes(parent))continue;let name=(parent+' '+p[i][0]).trim(),val=sum(p.slice(0,i+1).map(x=>x[1]));guard(!pool.has(name)||pool.get(name)===val,'نفس البادئة ليها درجات مختلفة');pool.set(name,val)}
 let order=[...pool].sort((a,b)=>b[1]-a[1]);live=order.slice(0,k).map(x=>x[0]);steps.push(['نجمع درجات log على المسار ونحتفظ بأعلى k عالميًا. الحساب محدود بالفروع اللي دخلتها.',order.map(([w,x],j)=>(j<k?'✓ ':'× ')+w+'   '+fmt(x)).join('\n')])}
 return [live[0],steps]}
function bleu([s,r,n]){n=nat(n);guard(n<=8&&s.trim()&&r.trim(),'اكتب الجملتين ورتبة من 1 لـ8');let a=s.trim().split(/\s+/),b=r.trim().split(/\s+/),steps=[],prod=1
 for(let i=1;i<=n;i++){let count=new Map(),hit=0;for(let j=0;j<=b.length-i;j++){let g=b.slice(j,j+i).join(' ');count.set(g,(count.get(g)||0)+1)}
 for(let j=0;j<=a.length-i;j++){let g=a.slice(j,j+i).join(' ');if(count.get(g)>0){hit++;count.set(g,count.get(g)-1)}}
 let total=Math.max(0,a.length-i+1),p=total?hit/total:0;prod*=p;steps.push(['بنحدّ مرات التطابق بعددها في المرجع عشان التكرار ما يخدعناش.',i+'-gram • '+(total?hit+'/'+total:'no candidate n-grams')+' → '+fmt(p)])}
 let bp=Math.min(1,Math.exp(1-b.length/a.length));return [bp*prod**(1/n),[...steps,['نضرب المتوسط الهندسي في عقوبة القصر. نسخة جملة واحدة ومرجع واحد بأوزان متساوية ومن غير smoothing، والرتبة الغايبة بتدي صفر.','BP = min(1, exp(1−'+b.length+'/'+a.length+')) = '+fmt(bp)+'\nGM = '+fmt(prod**(1/n))]]]}
const qkv=['2 0 2 0','1 1 1 1;1 0 1 0;3 0 3 0','2 4;6 2;10 10']
const labs=[
['BPE','كلمات وتكراراتها|عدد عمليات الدمج|كلمة الاختبار',['cat_:4 cater_:3 later_:5 hero_:2 her_:1',3,'water_'],bpe,'تقسيم الاختبار'],
['TF-IDF','تكرار الكلمة|طول المستند|عدد المستندات|df',[3,20,1000,10],tf,'وزن الكلمة'],
['Naive Bayes','Priors|عدد التوكنات لكل فئة|حجم القاموس|تكرارات الكلمات، صف لكل فئة|تكرار الكلمات في الاختبار',['.75 .25','7 3',5,'3 0;1 1','1 1'],nb,'رقم الفئة الفايزة من 1'],
...['Cosine similarity','Euclidean distance','Dot product'].map((t,i)=>[t,'Vector A|Vector B',['1 2','3 6'],geometry(i),t]),
['Negative sampling','Center|أول صف موجب والباقي سالب',['2 -1','1 1;0 -2;-1 1'],neg,'مجموع خسارة SGNS'],
['Softmax','الدرجات|0 خام أو 1 بعد الأس',['1 2 3',0],normalize,'الاحتمالات بالترتيب'],
...['Cross-entropy','Perplexity'].map((t,i)=>[t,'احتمالات الأهداف الصحيحة',['0.25 0.5 0.125'],lm(i),i?t:'متوسط الخسارة بالـ bits']),
['Gradient clipping','Gradient|Threshold',['6 -8',5],clip,'المتجه بعد القص'],
['LSTM','الحالة السابقة|Forget|Input|Candidate',['4 -2','.75 .5','.25 .8','2 5'],gate(false),'حالة الخلية الجديدة'],
['GRU','الحالة السابقة|Update|Candidate',['4 -2','.25 .5','0 6'],gate(true),'الحالة الجديدة'],
['Attention weights','الدرجات|0 خام أو 1 بعد الأس',['4 2 1 1',1],normalize,'الأوزان بالترتيب'],
['Context vector','الأوزان|Values',['.5 .25 .125 .125','2 0;0 4;4 2;2 6'],context,'متجه السياق'],
['Scaled dot-product','Query|Keys|Values',qkv,att,'متجه الخرج'],
['Masked self-attention','Query|Keys|Values|رقم الموضع من 1',[...qkv,2],att,'متجه الخرج'],
['Multi-head dimensions','عرض النموذج|عدد الرؤوس|معامل التوسيع|طول التسلسل',[768,12,4,6],heads,'عرض الرأس ثم عرض FFN الداخلي'],
['Beam search','عرض البحث|مسارات كاملة بدرجات الخطوة، افصل بينها بفاصلة منقوطة',[2,'The:-0.6 server:-1.2 failed:-0.6;The:-0.6 server:-1.2 stopped:-0.9;A:-0.8 server:-0.7 crashed:-1.4;A:-0.8 server:-0.7 rebooted:-1.6;The:-0.6 system:-1.5 failed:-0.9;A:-0.8 patch:-1.1 failed:-1.2'],beam,'المسار الفائز بالكلمات'],
['BLEU','الترجمة|المرجع|أعلى رتبة n',['the dog','the dog ran fast',2],bleu,'BLEU من صفر لواحد']]
function closeEnough(g,x){return String(g).trim()!==''&&Number.isFinite(+g)&&Math.abs(+g-x)<=Math.max(1e-9,Math.min(.0005,Math.abs(x)*.01))}
function runLab(event,i,practice){
 event.preventDefault()
 const o=document.getElementById('labResult'),fd=new FormData(event.target)
 try{
 const [answer,steps]=labs[i][3](labs[i][2].map((_,j)=>fd.get('v'+j)))
 guard(typeof answer==='string'||[answer].flat().every(Number.isFinite),'النتيجة أكبر من المدى العددي. جرّب قيم أصغر.')
 let check=''
 if(practice){let guess=fd.get('guess').trim(),ok
 if(typeof answer==='string')ok=guess.replace(/[,،\s]+/g,' ')===answer
 else{let z=vec(guess.replace(/[\[\]()]/g,'')),a=[answer].flat();ok=z.length===a.length&&z.every((g,j)=>closeEnough(g,a[j]))}
 check=ok?'إجابتك صح':'راجع الخطوات وجرب تاني'}
 o.innerHTML='<h3>'+check+'</h3>'+steps.map(([a,b],j)=>'<p><strong>'+(j+1)+' · </strong>'+esc(a)+'</p><pre>'+esc(b)+'</pre>').join('')+'<div class="note"><b>'+labs[i][4]+'</b><pre>'+esc(fmt(answer))+'</pre></div>'
 }catch(e){o.innerHTML='<p role="alert">'+esc(e.message)+'</p>'}}

