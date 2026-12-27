(()=>{
"use strict";
const titles = [
  "RNN · Hidden states", "LSTM · Cell state", "GRU · Update & reset",
  "Encoder–Decoder", "Teacher forcing & inference", "Attention · Alignment",
  "Query, Key & Value", "Self-attention · Matrices", "Multi-head attention",
  "Causal masking", "Cross-attention", "Transformer",
  "BERT · Bidirectional attention", "GPT · Generation", "Greedy & Beam search"
];
const css = `
#visualRoot .vis{--v:var(--accent);--tone:var(--soft);color:var(--ink);font-size:1rem;line-height:1.8;max-width:100%;min-width:0;overflow-wrap:anywhere}
#visualRoot .vis *{box-sizing:border-box;min-width:0}
#visualRoot .vis :is(button,select){font:inherit;font-weight:600;line-height:1.45;font-size:.93rem;cursor:pointer;border:1px solid var(--line);color:var(--ink);background:var(--paper);border-radius:11px;min-height:42px;padding:.55rem .85rem;max-width:100%;margin:0;box-shadow:none}
#visualRoot .vis :is(button,select):focus-visible{outline:3px solid var(--v);outline-offset:3px}
#visualRoot .vis button:disabled{cursor:default;opacity:.45}
#visualRoot .vis button:hover:not(:disabled){border-color:var(--v)}
#visualRoot .vis .vactive{background:#06654d;border-color:#06654d;color:#fff}
#visualRoot .vis .vbar,#visualRoot .vis .vcontrols,#visualRoot .vis .vopts{display:flex;gap:.55rem;align-items:center;flex-wrap:wrap}
#visualRoot .vis .vcontrols{justify-content:space-between;margin-top:1rem}
#visualRoot .vis .vopts{margin-bottom:1rem}
#visualRoot .vis .vopts label{font-weight:600}
#visualRoot .vis .vbar select{flex:1 1 230px;font:600 1rem/1.5 Arial,sans-serif;padding:.65rem 2.35rem .65rem .8rem;appearance:none;background-image:linear-gradient(45deg,transparent 50%,var(--muted) 50%),linear-gradient(135deg,var(--muted) 50%,transparent 50%);background-position:calc(100% - 17px) 50%,calc(100% - 11px) 50%;background-repeat:no-repeat;background-size:6px 6px}
#visualRoot .vis .vbox{padding:clamp(12px,2.2vw,26px);background:var(--paper);border:1px solid var(--line);border-radius:20px;margin-top:1rem}
#visualRoot .vis .vcaption{color:var(--muted);font-size:.88rem;margin:.65rem 0 0}
#visualRoot .vis .vroute{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:1.2rem;direction:ltr}
#visualRoot .vis .vroute button{flex:1 0 auto;display:flex;align-items:center;justify-content:center;gap:.45rem;border-radius:8px;border:0;border-bottom:3px solid var(--line);font-family:Arial,sans-serif;min-height:45px}
#visualRoot .vis .vroute button[aria-pressed=true]{border-color:var(--v);background:var(--tone);color:var(--ink)}
#visualRoot .vis .vroute button small{font-size:.85rem;color:var(--muted);font-weight:400}
#visualRoot .vis .vnote{margin:1rem 0 0;padding:.95rem 1.1rem;background:var(--tone);border-radius:12px;line-height:1.95}
#visualRoot .vis .vtitle{font-size:1.08rem;display:block;margin-bottom:.25rem}
#visualRoot .vis .vformula{display:block;text-align:center;direction:ltr;unicode-bidi:isolate;padding:.85rem .55rem;background:var(--bg);border-radius:10px;font:500 1rem/1.75 Consolas,monospace;margin:.8rem 0 0;overflow-wrap:anywhere}
#visualRoot .vis .vgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,195px),1fr));align-items:stretch;gap:.75rem;direction:ltr}
#visualRoot .vis .vpiece{position:relative;text-align:center;padding:.7rem .5rem;border-radius:13px;border:1px solid var(--line);background:var(--paper);direction:ltr;display:flex;flex-direction:column;justify-content:center;align-items:stretch}
#visualRoot .vis .vpiece.vcurrent{border-color:var(--v);background:var(--tone);box-shadow:inset 0 0 0 1px var(--v)}
#visualRoot .vis .vpiece b{display:block;font-size:1rem;margin-bottom:.2rem}
#visualRoot .vis .vtext{font-size:.94rem;line-height:1.75}
#visualRoot .vis .vnum{font:600 1rem/1.7 Consolas,monospace;direction:ltr}
#visualRoot .vis .vflow{display:flex;direction:ltr;flex-wrap:wrap;gap:.55rem;align-items:stretch;justify-content:center}
#visualRoot .vis .vflow>.vpiece{flex:1 1 120px}
#visualRoot .vis .vflow>.vpiece+.vpiece:before{content:'';position:absolute;top:49%;left:-.58rem;width:.55rem;border-top:2px solid var(--line)}
#visualRoot .vis .vtoken{display:flex;direction:ltr;gap:.4rem;flex-wrap:wrap;justify-content:center;align-items:center}
#visualRoot .vis .vtoken span{padding:.3rem .6rem;border:1px solid var(--line);border-radius:8px;font:500 1rem/1.6 Arial,sans-serif}
#visualRoot .vis .vtoken .vhot{background:#07654e;color:#fff;border-color:#07654e}
#visualRoot .vis .vtoken .vfuture{border-style:dashed;color:var(--muted)}
#visualRoot .vis .vmatrix{display:grid;direction:ltr;gap:4px;align-items:stretch;margin:.4rem auto;width:100%;max-width:550px;font:500 .92rem/1.35 Consolas,monospace}
#visualRoot .vis .vmatrix span{padding:.55rem .05rem;display:grid;place-items:center;text-align:center;border-radius:6px;background:var(--bg);overflow-wrap:anywhere}
#visualRoot .vis .vmatrix span.vlabel{background:none;font-family:Arial,sans-serif;font-weight:600}
#visualRoot .vis .vmatrix span.vrow{outline:1.5px solid var(--v);outline-offset:-1px}
#visualRoot .vis .vstack{display:grid;gap:.55rem;align-content:start}
#visualRoot .vis .vstack .vpiece{padding:.45rem .4rem}
#visualRoot .vis .vstack .vpiece b{font-size:.95rem}
#visualRoot .vis .vfill{height:7px;background:var(--line);border-radius:6px;overflow:hidden;margin:.4rem .25rem}
#visualRoot .vis .vfill i{display:block;height:100%;border-radius:6px;background:var(--v)}
#visualRoot .vis svg.vdiagram{display:block;position:static;width:100%;height:auto;max-width:490px;margin:0 auto .9rem;direction:ltr;overflow:visible;background:var(--bg);border-radius:14px;stroke:none;fill:none}
#visualRoot .vis svg.vdiagram text{stroke:none;direction:ltr;unicode-bidi:isolate}
@media(prefers-reduced-motion:no-preference){#visualRoot .vis svg.vdiagram .vsignal{animation:vsignal .42s ease-out}}
@keyframes vsignal{from{stroke-dasharray:180;stroke-dashoffset:180}to{stroke-dasharray:180;stroke-dashoffset:0}}
#visualRoot .vis .vstep{font-size:.92rem;color:var(--muted);font-variant-numeric:tabular-nums}
@media(prefers-reduced-motion:no-preference){#visualRoot .vis .vpiece.vcurrent,#visualRoot .vis .vnote{animation:vfocus .24s ease-out}#visualRoot .vis .vfill i{transform-origin:left;animation:vgrow .32s ease-out}}
@keyframes vfocus{from{opacity:.6;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
@keyframes vgrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(max-width:540px){#visualRoot .vis .vbar select{flex-basis:100%;order:-1}#visualRoot .vis .vbar button{flex:1}#visualRoot .vis .vroute button{font-size:.86rem;padding:.35rem .55rem}#visualRoot .vis .vformula{font-size:.9rem}#visualRoot .vis .vflow>.vpiece{flex-basis:100%}#visualRoot .vis .vflow>.vpiece+.vpiece:before{top:-.6rem;left:50%;height:.55rem;width:0;border-left:2px solid var(--line);border-top:0}#visualRoot .vis .vcontrols button{padding:.55rem .6rem}#visualRoot .vis .vcontrols{gap:.35rem}#visualRoot .vis .vmatrix{font-size:.85rem}}
`;
const fmt=x=>Number.isFinite(x)?String(+x.toFixed(4)):'−∞'
const vec=row=>'['+row.map(fmt).join(', ')+']'
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0)
const transpose=a=>a[0].map((_,i)=>a.map(r=>r[i]))
const product=(a,b)=>a.map(r=>transpose(b).map(c=>dot(r,c)))
function softmax(row){
  const max=Math.max(...row), z=row.map(x=>Math.exp(x-max))
  const sum=z.reduce((s,v)=>s+v,0)
  return z.map(x=>x/sum)
}
function attention(q,k,v,causal=false){
  const raw=product(q,transpose(k))
  const scaled=raw.map((r,i)=>r.map((n,j)=>causal&&j>i?-Infinity:n/Math.sqrt(q[0].length)))
  const a=scaled.map(softmax)
  return [raw,scaled,a,product(a,v)]
}
const formula=s=>`<div class="vformula">${s}</div>`
const flow=(...parts)=>`<div class="vflow">${parts.join('')}</div>`
const grid=(...parts)=>`<div class="vgrid">${parts.join('')}</div>`
const panel=(label,body,active=false)=>`<div class="vpiece${active?' vcurrent':''}"><b dir="auto">${label}</b><div class="vtext" dir="auto">${body}</div></div>`
const val=(s,p)=>`<div class="vnum">${s}</div>`+(p==null?'':`<div class="vfill"><i style="width:${100*p}%"></i></div>`)
const tokens=(words,current,limit=Infinity)=>`<div class="vtoken">${words.map((w,i)=>`<span class="${i===current?'vhot':i>limit?'vfuture':''}">${w}</span>`).join('')}</div>`
const opts=(label,id,items,selected)=>`<div class="vopts"><strong>${label}</strong>${items.map((w,i)=>`<button type="button" dir="auto" data-vparam="${id}" data-vi="${i}" aria-pressed="${selected===i}" class="${selected===i?'vactive':''}">${w}</button>`).join('')}</div>`
function matrix(rows,selected=-1,heat=false,rl=[],cl=[]){
  let cols=rows[0].length+(rl.length?1:0)
  const label=s=>`<span class="vlabel">${s}</span>`
  const header=cl.length?((rl.length?label(''): '')+cl.map(label).join('')):''
  return `<div class="vmatrix" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${header}${rows.map((row,r)=>
    (rl.length?label(rl[r]):'')+row.map(x=>{
      const scale=['#e8f9f2','#c9f1e1','#99dcbc','#68bf9a','#18795d','#055d48']
      const level=Math.min(5,Math.floor(x*6))
      const color=heat&&x>0?`style="background:${scale[level]};color:${level>=4?'#fff':'#092e22'}"`:''
      return `<span class="${r===selected?'vrow':''}" ${color} title="${Number.isFinite(x)?x:fmt(x)}">${fmt(x)}</span>`
    }).join('')
  ).join('')}</div>`
}
const words=['Cats','drink','milk']
const source=['أنا','بحب','الشاي'], target=['I','love','tea']
const X=[[1,0],[0,1],[1,1]]
const W=[[[1,1],[0,1]],[[1,0],[1,1]],[[2,0],[0,2]]]
const [Q,K,V]=W.map(w=>product(X,w))
/* Reuse the same connection grammar across recurrent states and attention.
   The green path is the operation selected by the student. */
function diagram(name,height,...nodes){
  return `<svg role="img" aria-label="${name}" class="vdiagram" viewBox="0 0 400 ${height}" dir="ltr" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="vArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="var(--v)"/></marker>
      <marker id="vArrowOff" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="var(--muted)"/></marker>
    </defs>${nodes.flat(Infinity).join('')}</svg>`
}
const caption=(x,y,text,bright=false)=>`<text x="${x}" y="${y+5.6}" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="600" fill="${bright?'#fff':'var(--ink)'}" direction="ltr">${text}</text>`
const box=(x,y,label,active=false,w=66)=>`<rect x="${x-w/2}" y="${y-16}" width="${w}" height="32" rx="9" stroke="${active?'#07654e':'var(--line)'}" stroke-width="1.6" fill="${active?'#07654e':'var(--paper)'}"/>${caption(x,y,label,active)}`
const link=(d,on=false,weight=2)=>`<path d="${d}" stroke="${on?'var(--v)':'var(--muted)'}" stroke-width="${weight}" fill="none" stroke-linejoin="round" marker-end="url(#vArrow${on?'':'Off'})" class="${on?'vsignal':''}"/>`
function recurrentDiagram(n,t){
  if(n===0){
    const positions=[47,149,251,353]
    return diagram('الحالات المخفية عبر الزمن بنفس وزن التكرار',112,
      positions.map((x,i)=>[
        i===0?'':link(`M${x-73} 34H${x-31}`,i<=t),
        i===0?'':caption(x-51,15,'W'),
        link(`M${x} 75V53`,i===t),
        box(x,34,'h'+(i+1),i===t,56),
        caption(x,91,'x'+(i+1))
      ]))
  }
  if(n===1){
    return diagram('مسار الذاكرة المستقل عن بوابة الخرج',138,
      link('M80 28H120',t===0), link('M174 28H224',t===2),
      link('M270 28H322',t===2), link('M166 106H217',t===1),
      link('M247 89V46',t===2),link('M357 45V89',t===3),
      box(43,28,'c(t−1)',false,74),box(147,28,'× f',t===0,52),
      box(247,28,'+',t===2,44),box(357,28,'c(t)',t===2),
      box(126,106,'c̃',false,78),box(247,106,'× i',t===1,56),
      caption(304,65,'tanh × o'),box(357,106,'h(t)',t===3))
  }
  if(n===2){
    return diagram('مسار الحالة القديمة ومسار تكوين المرشح',138,
      link('M75 28H122',t===2),link('M206 28H266',t===3),link('M307 28H342',t===3),
      link('M40 45V106H79',t===0),link('M133 106H159',t===1),
      link('M228 106H256',t===2),link('M287 89V46',t===3),
      box(40,28,'h(t−1)',false,70),box(165,28,'× (1−u)',t===2,82),
      box(287,28,'+',t===3,40),box(370,28,'h(t)',t===3,52),
      box(106,106,'× r',t===0,50),box(194,106,'tanh',t===1,66),
      link('M194 68V87',t===1),caption(194,57,'+ x'),
      box(287,106,'× u',t===2,58))
  }
  return ''
}
function alignmentDiagram(row,word,names){
  const xs=[60,200,340]
  return diagram('عرض السهم بيوضح وزن مساهمة كل كلمة مصدر في الكلمة المختارة',140,
    xs.map((x,i)=>[link(`M${x} 42L${200+(i-1)*24} 94`,row[i]===Math.max(...row),1+row[i]*5),
      box(x,24,names[i],false,96)]),
    box(200,114,word,true,82))
}
function scene(n,t,p){
  const query=p.query??1
  const choose=opts('اختار الكلمة','query',words,query)
  const steps=(labels,head,text,html,controls='')=>({labels,head,text,html,controls})
  if(n===0){
    const xs=[1,0,-.5,.8],w=p.weight ? .25 : .85
    const h=[0]
    xs.forEach(x=>h.push(Math.tanh(w*h.at(-1)+x)))
    return steps(['The','cat','sat','down'],'نفس الأوزان، ذاكرة بتتغيّر',
      ['بنبدأ بحالة صفرية. هنا حوّلنا كل كلمة لرقم واحد عشان تشوف تأثيرها في الذاكرة.','المدخل صفر، فكل الإشارة جاية من الحالة القديمة. جرّب تقلّل وزنها وشوف تأثير أول كلمة بيضعف إزاي.','القيمة السالبة بتقاوم الإشارة الموجبة القديمة. كل خطوة لازم تستنى الحالة اللي قبلها.','وزن التكرار ثابت مهما الجملة طالت. اللي زاد هو عدد مرات استخدامه، مش عدد المعاملات.'][t],
      flow(...xs.map((x,i)=>panel(`x${i+1} · ${['The','cat','sat','down'][i]}`,val(`x = ${x}`)+val(`h${i+1} = ${i<=t?fmt(h[i+1]):'…'}`),i===t)))+
      formula(`h${t+1} = tanh(${w} × ${fmt(h[t])} + (${xs[t]})) ≈ ${fmt(h[t+1])}`),
      opts('وزن الحالة السابقة','weight',['0.85','0.25'],p.weight||0))
  }
  if(n===1){
    const f=p.forget?1:.75, i=p.write?0:.25,old=.8*f,add=-.4*i,c=old+add,o=.6,h=o*Math.tanh(c)
    return steps(['Forget','Input','Cell','Output'],['هنحتفظ بإيه؟','هنكتب قد إيه؟','ذاكرة الخلية','الجزء الظاهر'][t],
      ['اضرب الحالة القديمة 0.8 في بوابة النسيان f. كل ما البوابة تقرّب من 1 هنحتفظ بجزء أكبر.','المرشّح هنا سالب. بوابة الإدخال i بتتحكم في مقدار اللي هيتكتب منه، فالمساهمة الجديدة ممكن تقلّل الذاكرة.','اجمع القديم بعد النسيان والجديد بعد بوابة الكتابة. جرّب f=1 مع i=0 عشان تحتفظ بالحالة نفسها بالضبط.','بوابة الخرج o هنا 0.6. بتحدّد اللي هيظهر من tanh للخلية، من غير ما تغيّر الذاكرة المخزّنة.'][t],
      flow(panel('Forget',val(`f = ${f}`,f)+val(`0.8 × ${f} = ${fmt(old)}`),t===0),
        panel('Input',val(`i = ${i}`,i)+val(`−0.4 × ${i} = ${fmt(add)}`),t===1),
        panel('Cell',val(`c = ${fmt(c)}`),t===2),panel('Output',val('o = 0.6',o)+val(`h ≈ ${fmt(h)}`),t===3))+
      formula([`f ⊙ c_prev = ${fmt(old)}`,`i ⊙ c̃ = ${fmt(add)}`,`c = ${fmt(old)} + (${fmt(add)}) = ${fmt(c)}`,`h = ${o} × tanh(${fmt(c)}) ≈ ${fmt(h)}`][t]),
      opts('النسيان','forget',['f = 0.75','f = 1'],p.forget||0)+opts('الكتابة','write',['i = 0.25','i = 0'],p.write||0))
  }
  if(n===2){
    const r=p.reset?0:.25,u=[.5,0,1][p.update||0],x=.1,prev=.8,can=Math.tanh(x+r*prev)
    const h=(1-u)*prev+u*can
    return steps(['Reset','Candidate','Update','State'],['حضّر الذاكرة للمرشّح','كوّن مرشّح جديد','وزن القديم والجديد','حالة واحدة للخطوة الجاية'][t],
      ['بوابة reset بتقلّل مساهمة القديم في تكوين المرشّح فقط. لو صفّرتها، القديم لسه ليه طريق تاني للحالة النهائية.','استخدمنا مدخل 0.1 وأوزان قيمتها 1 وانحياز صفر. tanh بتحصر المرشّح بين −1 و1.','في اصطلاح ورقة المراجعة u هي نسبة الجديد. خليها صفر عشان تنسخ القديم، أو 1 عشان تاخد المرشّح بالكامل.','الـ GRU بتمرّر حالة واحدة بدل خليّة وحالة ظاهرة. غيّر reset وانت مثبت u عند صفر وشوف إن الناتج بيفضل ثابت.'][t],
      flow(panel('Reset',val(`r = ${r}`,r)+val(`r × 0.8 = ${fmt(r*prev)}`),t===0),
        panel('Candidate',val(`h̃ ≈ ${fmt(can)}`),t===1), panel('Update',val(`u = ${u}`,u)+val(`1 − u = ${fmt(1-u)}`),t===2),panel('Hidden',val(`h ≈ ${fmt(h)}`),t===3))+
      formula([`r ⊙ h_prev = ${fmt(r*prev)}`,`h̃ = tanh(0.1 + ${fmt(r*prev)}) ≈ ${fmt(can)}`,`h = (1 − u) ⊙ h_prev + u ⊙ h̃`,`h ≈ ${fmt((1-u)*prev)} + ${fmt(u*can)} ≈ ${fmt(h)}`][t]),
      opts('المرشّح','reset',['r = 0.25','r = 0'],p.reset||0)+opts('نسبة الجديد','update',['u = 0.5','u = 0','u = 1'],p.update||0))
  }
  if(n===3){
    return steps(['Encoder','Context','BOS','I','love','tea'],['قراءة المصدر','عنق الزجاجة','بداية التوليد','الكلمة التانية','الكلمة التالتة','إمتى نقف؟'][t],
      ['الـ Encoder يقرأ كل كلمة ويحدّث حالته. طول الترجمة مش لازم يساوي عدد كلمات المصدر.','في التصميم التقليدي آخر حالة بتلخّص الجملة كلها. كل ما المصدر يطول، تفاصيل أكتر بتتنافس على نفس المساحة.','ابدأ المفكّك برمز البداية وحالة مبنية على الملخص. أول كلمة هنا I.','دخلنا I تاني عشان نتوقع love. المفكّك معندوش وصول مباشر لكل حالة من المصدر.','كل كلمة ناتجة معتمدة على ملخص المصدر وتاريخ الكلمات اللي خرجت.','لما يطلع رمز EOS التوليد بيقف. مع Attention ممكن نرجع لكل حالات المصدر بدل ملخص ثابت.'][t],
      flow(panel('Encoder',`<div dir="rtl">أنا بحب الشاي</div>`+val('s₁ · s₂ · s₃'),t===0),panel('Context',val('c = s₃'),t===1),panel('Decoder',t<2?val('…'):tokens(['BOS',...target,'EOS'].slice(0,t),t-1),t>1))+
      formula(['sᵢ = Encoder(xᵢ, sᵢ₋₁)','h₀ = init(c)','BOS + c → I','I + h₁ → love','love + h₂ → tea','tea + h₃ → EOS'][t]))
  }
  if(n===4){
    const err=!p.error, pred=err?'like':'love'
    const gold=['BOS','I','love','tea'], rollout=['BOS','I',pred,err?'coffee':'tea']
    return steps(['BOS','I','love / like','EOS'],'مين بيدّي النموذج الكلمة السابقة؟',
      ['الاتنين بيبدأوا بنفس رمز البداية. أول توقع I في الحالتين.','التوقع الحالي هيتقارن بالإجابة الصح أثناء التدريب. لو حصل غلط، مين اللي هيدخل في الخطوة الجاية؟',err?'وقت التدريب بنقدّم love الصحيحة، ووقت التوليد بنكمّل من like اللي النموذج اختارها. دي أول نقطة اختلف فيها المدخل.':'طالما التوقع مطابق للإجابة الصح، التاريخ لحد هنا واحد. جرّب تدخل خطأ في الخطوة التانية.',err?'التوليد كمل من like فاختار coffee في المثال ده. في Teacher Forcing يفضل الهدف مبني على السلسلة الصح. تراكم الأخطاء احتمال، مش نتيجة حتمية.':'في المسار ده النموذج ما غلطش، فالاتنين وصلوا لنفس النهاية.'][t],
      grid(panel('Training · Teacher forcing',tokens(gold.slice(0,t+1),t)+val(`prediction = ${['I',pred,'tea','EOS'][t]}`)+val(`target = ${[...target,'EOS'][t]}`),true),
        panel('Inference',tokens(rollout.slice(0,t+1),t)+val(`prediction = ${[...rollout.slice(1),'EOS'][t]}`),true))+
      formula('P(yₜ | X, previous tokens)'),
      opts('الاختيار التاني','error',['like · خطأ','love · صح'],p.error||0))
  }
  if(n===5){
    const scores=[[3,1,0],[0,3,1],[0,1,3]],a=scores.map(softmax), values=[[1,0],[0,1],[2,2]],z=product(a,values)
    return steps(target,'الكلمة اللي بنطلّعها بتغيّر توزيع الانتباه',
      `كل صف بيمثّل كلمة هدف وكل عمود كلمة من المصدر. اللون الأغمق معناه وزن أعلى. في خطوة ${target[t]} أكبر وزن عند «${source[t]}». اضرب كل وزن في متجه القيمة المقابل واجمعهم عشان تكوّن السياق. الأوزان بتوصف الحساب، ومش بالضرورة تفسير كامل لقرار النموذج.`,
      alignmentDiagram(a[t],target[t],source)+
      grid(panel('Alignment · α',matrix(a,t,true,target,source),true),panel('Values · V',matrix(values,-1,false,source)))+
      formula(`scores = ${vec(scores[t])}<br>α = softmax(scores) ≈ ${vec(a[t])}<br>c = αV ≈ ${vec(z[t])}`))
  }
  if(n===6){
    const role=['Q','K','V'][t],m=[Q,K,V][t]
    return steps(['Query','Key','Value'],['الكلمة بتدور على إيه؟','الكلمة بتعرض إيه للمطابقة؟','إيه المحتوى اللي هيتنقل؟'][t],
      ['اضرب كل صف من X في WQ. الناتج سؤال هندسي بنقارنه بكل المفاتيح. جرّب كلمة تانية وشوف نفس المصفوفة بتتصرف إزاي.','غيرنا مصفوفة الإسقاط إلى WK عشان نولّد مفتاح لكل كلمة. درجة الارتباط هتيجي من حاصل ضرب Query في Key.','القيم اللي بنجمعها بعد حساب الأوزان جاية من WV. الفصل بين K وV بيسمح للمحتوى المنقول يختلف عن خصائص المطابقة.'][t],
      grid(panel('X · 3 × 2',matrix(X,query,false,words)),panel(`W${role} · 2 × 2`,matrix(W[t])),panel(`${role} · 3 × 2`,matrix(m,query,false,words),true))+
      formula(`${role} = X W${role}<br>${words[query]} · ${vec(X[query])} × W${role} = ${vec(m[query])}`),choose)
  }
  if(n===7){
    const [s,g,a,z]=attention(Q,K,V), matrices=[s,g,a,z]
    const chosen=matrices[t], lab=['QKᵀ','QKᵀ / √2','A = softmax(S)','Z = AV']
    return steps(['Dot product','Scale','Softmax','Weighted sum'],['كل سؤال قدام كل مفتاح','قلّل حجم الدرجات','طبّع كل صف لوحده','كوّن تمثيل سياقي'][t],
      ['الصفوف أسئلة والأعمدة مفاتيح. اضرب مركبات كل زوج واجمعهم. الدرجات دي خام، ومش لازم تجمع لواحد.','المفتاح فيه بُعدين، فبنقسم على جذر 2 لتقليل فرص تشبّع Softmax. عدد الكلمات هنا 3 ومالوش دور في المقام.','الـ S هي الدرجات بعد القياس. ارفع e لكل درجة واقسم على مجموع الأسس في نفس الصف. الدرجات الخام والأسس والأوزان تلات حاجات مختلفة.','اختار صف أوزان واضربه في V. عدد الأعمدة في الناتج بيساوي عرض القيمة. كل الصفوف ممكن تتحسب في نفس الوقت.'][t],
      grid(...(t===0?[panel('Q',matrix(Q,query)),panel('K',matrix(K))]:[panel(lab[t-1],matrix(matrices[t-1],query,t===3)),...(t===3?[panel('V',matrix(V))]:[])]),
        panel(lab[t],matrix(chosen,query,t===2),true))+
      formula([`q = ${vec(Q[query])} · k₁ = ${vec(K[0])}<br>q · k₁ = ${s[query][0]}`,`${vec(s[query])} / √2 ≈ ${vec(g[query])}`,
        `exp(S) ≈ ${vec(g[query].map(Math.exp))}<br>A ≈ ${vec(a[query])}`,`${words[query]} · z ≈ ${vec(z[query])}`][t]),choose)
  }
  if(n===8){
    const x=[[1,0,0,1],[0,1,1,0],[1,1,0,1]]
    const heads=[0,2].map(j=>x.map(r=>r.slice(j,j+2)))
    const [[,,a1,z1],[,,a2,z2]]=heads.map(h=>attention(h,h,h))
    const combined=z1[query].concat(z2[query])
    const [a,b,c,d]=combined
    return steps(['Project','Two heads','Concat','Output'],['نفس المدخل، إسقاطات مختلفة','كل رأس ليه خريطة اهتمام','رصّ الصفّين جنب بعض','امزج الرؤوس'][t],
      ['عرض النموذج 4، وعدد الرؤوس 2. هنا اخترنا إسقاطات بسيطة تاخد أول عمودين للرأس الأول وآخر عمودين للتاني. في كل رأس Q وK وV متساويين للتوضيح.','كل رأس بيحسب درجاته على حدة ويقسم على جذر 2 ويتطبّع مستقل. اختار كلمة تانية وقارن صفوف الخريطتين.','لكل كلمة بنرصّ ناتج من بُعدين مع ناتج من بُعدين. كده رجعنا لأربعة أبعاد من غير ما نجمع الرأسين عنصر بعنصر.','في المثال اخترنا WO تحوّل [a,b,c,d] إلى [a+c,b+d,a−c,b−d]. الإسقاط ده قابل للتعلّم في النموذج الحقيقي.'][t],
      (t===0?grid(panel('X',matrix(x,query)),...heads.map((h,i)=>panel(`Head ${i+1} · Q = K = V`,matrix(h,query),true))):
        grid(panel('Head 1',matrix(a1,query,true)+val(vec(z1[query])),t===1),panel('Head 2',matrix(a2,query,true)+val(vec(z2[query])),t===1)))+
      formula(['dₖ = d_model / heads = 4 / 2 = 2','Aᵢ = softmax(Qᵢ Kᵢᵀ / √2)',`Concat ≈ ${vec(combined)}`,`Concat × Wᴏ ≈ ${vec([a+c,b+d,a-c,b-d])}`][t]),choose)
  }
  if(n===9){
    const q=[[1,1,0,0],[2,0,2,0],[1,0,1,0]],k=[[1,1,1,1],[1,0,1,0],[3,0,3,0]],v=[[2,4],[6,2],[10,10]]
    const [s,g,a,z]=attention(q,k,v,!p.reveal),tokens=['robot','must','obey']
    return steps(tokens,'جرّب تكشف المستقبل',
      ['أول كلمة مسموح لها تشوف نفسها بس. جرّب شيل القناع وقارن الوزن اللي بتاخده الكلمات اللي لسه ماجتش.','ده صف السؤال 68. بعد القسمة على 2، درجة obey تساوي 6، لكنها مستقبل. مع القناع وزنها صفر وناتج السؤال 69 يطلع [4,3]. باقي صفوف الأسئلة هنا للتوضيح.','آخر موضع مفيش بعده كلام، فصف الأوزان بتاعه ثابت مع القناع ومن غيره. القناع بيتحط قبل Softmax عشان الصف يفضل مجموعه 1.'][t],
      grid(panel('Scaled logits',matrix(g,t,false,tokens,tokens)),panel('Attention weights',matrix(a,t,true,tokens,tokens),true))+
      formula(`q = ${vec(q[t])}<br>QKᵀ row = ${vec(s[t])}<br>V = ${v.map(vec).join(' ')}<br>z${t+1} ≈ ${vec(z[t])}`),
      opts('الرؤية','reveal',['قناع سببي','من غير قناع'],p.reveal||0))
  }
  if(n===10){
    const q=[[1,0],[0,1]],k=[[2,0],[1,1],[0,2]],v=[[1,0],[2,1],[0,1]], [,,a,z]=attention(q,k,v)
    return steps(['Decoder Q','Encoder K,V','Alignment','Context'],'المفكّك بيسأل والمصدر بيجاوب',
      ['هنا عندنا خطوتين من نص الهدف، فهنكوّن صفّين من Queries من حالات الـ Decoder بعد الانتباه السببي.','الـ Encoder قرأ الجملة كلها وطلّع مفاتيح وقيم للتلات كلمات. مفيش قناع مستقبل على كلمات المصدر المتاحة كلها.','خريطة 2×3 لأن عدد الأسئلة 2 والمفاتيح 3. كل صف يقارن سؤال هدف بكل مفاتيح المصدر، حتى لو طول الجملتين مختلف.','اضرب الأوزان في قيم المصدر. لكل موضع هدف عندك متجه سياق بطول قيمة واحدة. ارجع لخطوة الأسئلة وقارن العدد.'][t],
      (t<2?grid(panel('Q · Decoder',matrix(q,-1,false,['BOS','I']),t===0),panel('K · Encoder',matrix(k,-1,false,source),t===1),panel('V · Encoder',matrix(v,-1,false,source),t===1)):
        grid(panel('A · 2 × 3',matrix(a,-1,true,['BOS','I'],source),t===2),panel('V · 3 × 2',matrix(v)),panel('Z · 2 × 2',matrix(z,-1,false,['BOS','I']),t===3)))+
      formula(['Q = H_decoder WQ','K = H_encoder WK   ·   V = H_encoder WV','A = softmax(QKᵀ / √2)','Z = A V'][t]))
  }
  if(n===11){
    const layer=(label,i,note)=>panel(label,note,t===i)
    const enc=layer('Source · أنا بحب الشاي',0,'Token + Position')+layer('Self-attention',1,'Q,K,V from source · Add & Norm')+layer('Feed-forward',2,'Position-wise FFN · Add & Norm')
    const dec=layer('Target · BOS I love',3,'Token + Position')+layer('Masked self-attention',4,'Causal mask · Add & Norm')+layer('Cross-attention',5,'Q from decoder · K,V from encoder · Add & Norm')+layer('Feed-forward',6,'Position-wise FFN · Add & Norm')+layer('Vocabulary',7,'Linear + Softmax')
    return steps(['Source','Self','FFN','Target','Mask','Cross','FFN','Predict'],'الـ Transformer الأصلي من المدخل للخرج',
      ['بنجمع متجه كل قطعة وإشارة موقعها عشان الترتيب يدخل في الحساب. اقرأ الرسم من فوق لتحت.','كل كلمة من المصدر تقدر تشوف كل الكلمات. في التصميم الأصلي بعد كل طبقة فرعية بنجمع مدخلها وخرجها وبعدين نعمل LayerNorm.','نفس الشبكة بتحوّل خصائص كل موضع بشكل منفصل. بنكرّر بلوك الانتباه والشبكة كذا طبقة عشان نطلع ذاكرة المصدر.','وقت التدريب بنزيح الترجمة خطوة. مدخلنا BOS ثم I ثم love والأهداف I ثم love ثم tea.','القناع بيخفي أي موضع مستقبلي قبل Softmax. نقدر نحسب كل الصفوف المتاحة بالتوازي من غير تسريب الإجابة.','هنا الاتصال بين الناحيتين. الاستعلام من الـ Decoder بيقرأ مفاتيح وقيم آخر طبقة Encoder.','حوّل خصائص كل موضع ثم كرّر بلوك المفكّك بطبقاته التلاتة حسب العمق المطلوب.','الطبقة الخطية بتطلع درجة لكل رمز في القاموس. Softmax بتحوّل الدرجات لاحتمالات. وقت التوليد هنضيف الرمز الجديد ونكرّر.'][t],
      grid(`<div class="vstack"><strong>Encoder</strong>${enc}</div>`,`<div class="vstack"><strong>Decoder</strong>${dec}</div>`)+
      formula(['X = E + P','LayerNorm(X + MHA(X))','FFN(x) = ReLU(xW₁ + b₁)W₂ + b₂','Input = [BOS, I, love]','j > i ⇒ score = −∞','Attention(Qᴰ, Kᴱ, Vᴱ)','LayerNorm(x + FFN(x))','p = softmax(hW + b)'][t]))
  }
  if(n===12){
    const water=!p.bank,li=['[CLS]','The',t===2?'[MASK]':'bank','near','the',water?'river':'office','[SEP]']
    const map=li.map(()=>li.map(()=>1))
    return steps(['Input','Bidirectional','MLM','Task head'],'السياق اليمين ممكن يغيّر المعنى',
      ['بنجمع معنى القطعة مع موقعها ورقم الجملة. هنا الجملة واحدة، فـ Segment ثابت. بدّل آخر كلمة وشوف إزاي السياق اختلف.','الصف المميز بتاع bank يقدر يشوف نفسه والاتجاهين. كل رقم 1 في الجدول معناه مسموح بالرؤية، مش وزن Attention.','في التدريب غطّينا bank في المثال وعايزين نسترجع الكلمة الأصلية باستخدام الناحيتين. ده نموذج لفرع الاستبدال بـ [MASK] من المواضع المختارة.','للتصنيف هناخد [CLS]، ولوسم الكلمات كل موضع ليه تنبؤ. النموذج بيقرأ النص كامل فمينفعش تقيّمه كإكمال سببي مباشر.'][t],
      tokens(li,t===3?0:2)+formula(['Input = Token + Position + Segment','Left + bank + right','P(original token | corrupted sequence)','[CLS] → Class   ·   Tokens → Tags'][t])+
      (t===1?panel('Visibility · row 3 = bank',matrix(map,2),true):
        grid(panel('Left',val('The')),panel('Focus',val(li[2]),true),panel('Right',val(li.slice(3,6).join(' '))))),
      opts('السياق','bank',['river','office'],p.bank||0))
  }
  if(n===13){
    const prefix=['The','robot','must','obey','orders']
    const probs=[['robot','child',.7],['must','can',.6],['obey','follow',.8],['orders','rules',.55],['EOS','now',.75]]
    const [best,other,x]=probs[t]
    return steps(prefix,'كل رمز جديد بيدخل في الخطوة اللي بعدها',
      ['بدأنا بكلمة واحدة. اعتبر إن فيه احتمالين بس في كل خطوة، وهنختار الأكبر.','كلمة robot بقت جزء من المدخل. المفكّك بيستخدم آخر تمثيل عشان يحسب التوزيع الجديد.','في التدريب الكلمات كلها متاحة مع القناع، لكن وقت التوليد لازم نستنى اختيار كل كلمة.','الاختيار بالأكبر هنا اسمه Greedy. حتى لو الاحتمالين قريبين، هنحتفظ باختيار واحد بس.','أعلى احتمال لرمز النهاية. النموذج بيقف هنا بدل ما يضيف كلمة جديدة.'][t],
      tokens(prefix.slice(0,t+1),t)+formula(`P(next | ${prefix.slice(0,t+1).join(' ')})`)+grid(panel(best,val(fmt(x),x),true),panel(other,val(fmt(1-x),1-x)))+formula(`Output = ${[...prefix.slice(0,t+1),best].join(' ')}`))
  }
  if(n===14){
    const alt=p.alt ? .7 : .95
    const paths=[['I run',.6,.51],['I walk',.6,.49],['We talk',.4,alt],['We rest',.4,1-alt]].map(([s,a,b])=>({s,a,b,score:a*b}))
    const order=paths.slice().sort((a,b)=>b.score-a.score)
    const path=(r,active)=>panel(r.s,val(`${r.a} × ${fmt(r.b)} = ${fmt(r.score)}`,r.score)+val(`ln P ≈ ${fmt(Math.log(r.score))}`),active)
    return steps(['Start','Expand','Prune','Compare'],'أحسن بداية ممكن ماتكسبش في الآخر',
      ['Greedy بيختار I فورًا. مع Beam عرضه 2 هنحتفظ بالاتنين ونعرف اختيارات الكلمة التانية.','كل امتداد بياخد احتمال البداية مضروب في الاحتمال الشرطي. ينفع برضه تجمع لوغاريتمات الاحتمالات. اعتبر إن كل مسار بينتهي بعد كلمتين.','رتّب كل الامتدادات مع بعض وخلّي أعلى اتنين. جرّب تغيّر الاحتمال وشوف إن الاتنين ممكن ييجوا من نفس البداية.',alt>.8?'Greedy تخلّى عن We فمقدرش يرجع للمسار الأعلى. Beam لحقه هنا، لكن مفيش ضمان إنه يوصل للأفضل في كل مسألة.':'الطريقتين اختاروا نفس الجملة المرّة دي. زيادة عرض البحث مش شرط تغيّر الفائز.'][t],
      [grid(panel('I',val('0.6',.6),true),panel('We',val('0.4',.4))),
        grid(...paths.map(r=>path(r,false))),grid(...order.slice(0,2).map(r=>path(r,true))),
        grid(`<div class="vstack"><strong>Greedy</strong>${path(paths[0],false)}</div>`,`<div class="vstack"><strong>Beam · k = 2</strong>${path(order[0],true)}</div>`)][t]+
      formula(`P(talk | We) = ${alt}   ·   P(rest | We) = ${fmt(1-alt)}`),
      opts('احتمال talk بعد We','alt',['0.95','0.70'],p.alt||0))
  }
}
window.showVisual = function(index=0){
  const root=document.getElementById('visualRoot')
  if(!root)return
  let n=Number(index),t=0,p={}
  if(!Number.isInteger(n)||n<0||n>=titles.length)n=0
  function change(i){
    n=i;t=0;p={}
    render('select')
  }
  function render(focus){
    const {labels,head,text,html,controls}=scene(n,t,p)
    const edge=t===labels.length-1
    root.innerHTML=`<style>${css}</style><section class="vis" dir="rtl" aria-label="رسومات تفاعلية">
      <div class="vbar">
        <select aria-label="اختار الرسم" dir="ltr">${titles.map((x,i)=>`<option value="${i}" ${i===n?'selected':''}>${i+1} · ${x}</option>`).join('')}</select>
        <button type="button" data-vnav="-1" ${n===0?'disabled':''}>الرسم السابق</button>
        <button type="button" data-vnav="1" ${n===titles.length-1?'disabled':''}>الرسم التالي</button>
      </div>
      <div class="vcaption">محاكاة تعليمية بأمثلة افتراضية. الأرقام متقرّبة للعرض بس. اختار أي خطوة عشان تشوف تأثيرها.</div>
      <div class="vbox">
        <div class="vroute">${labels.map((w,i)=>`<button type="button" data-vgo="${i}" aria-pressed="${i===t}"><small>${i+1}</small>${w}</button>`).join('')}</div>
        ${controls}
        ${recurrentDiagram(n,t)}
        ${html}
        <div class="vnote" aria-live="polite"><strong class="vtitle">${head}</strong>${text}</div>
        <div class="vcontrols">
          <button type="button" data-vid="back" data-vgo="${t-1}" ${t===0?'disabled':''}>السابقة</button>
          <span class="vstep">خطوة ${t+1} من ${labels.length}</span>
          <button type="button" data-vid="next" class="vactive" data-vgo="${edge?0:t+1}">${edge?'من الأول':'الخطوة الجاية'}</button>
        </div>
      </div>
    </section>`
    if(focus)root.querySelector(focus)?.focus({preventScroll:true})
  }
  root.onchange=e=>{if(e.target.matches('.vis select'))change(+e.target.value)}
  root.onclick=e=>{
    const b=e.target.closest('.vis button')
    if(!b||b.disabled)return
    const d=b.dataset
    if(d.vnav!==undefined){change(n+Number(d.vnav));return}
    if(d.vparam!==undefined){
      p[d.vparam]=+d.vi
      render(`[data-vparam="${d.vparam}"][data-vi="${d.vi}"]`)
    }else if(d.vgo!==undefined){
      t=+d.vgo
      render(d.vid?`[data-vid="${d.vid}"]`:`[data-vgo="${t}"]`)
    }
  }
  render()
}
})();
