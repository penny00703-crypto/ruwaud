const A = text => text ? `<p class="ar" lang="ar" dir="rtl">${text}</p>` : '';
const snd = (id,text) => `<button class="play" aria-label="Play: ${text}" data-audio="${id}">▶</button>`;
const line = (text,id) => `<div class="line"><span>${text}</span>${id?snd(id,text):''}</div>`;
const pair = (left,right) => `<div class="pair"><div>${left}</div><div>${right}</div></div>`;
const card = (label,body) => `<article class="card"><span class="label">${label}</span>${body}</article>`;
const photoMeta={set:['Film crew on location','SB 14'],street:['Crew and actors filming on a street set','SB 13'],director:['A director giving a signal','WB 189'],operator:['A camera operator using a camera','WB 189'],volcano:['An active volcano','SB 15'],laptop:['A learner working on a laptop','SB 15']};
const photo = id => `<figure><img src="assets/${id}.jpg" alt="${photoMeta[id][0]}"><figcaption>Super Goal 2 · ${photoMeta[id][1]}</figcaption></figure>`;
const help = (text,ar,id) => `<div class="help-wrap"><button data-help aria-expanded="false">Need a model?</button><div class="help-panel" hidden>${line(text,id)}${A(ar)}</div></div>`;
const CLOCK = ()=>'';
const map = () => `<div class="floor-plan" aria-label="Film set floor plan"><span></span><span>Backdrop</span><span>Prop table</span><div>IN FRONT OF THE CAMERA</div><span></span><span>Camera ↑</span><span>Studio door</span><div>BEHIND THE CAMERA</div></div>`;
const devices=[['الميكروفون','قل مرحبًا. هل يسمعك معلّمك؟'],['الكاميرا','لوّح بيدك. هل يراك معلّمك؟'],['الاتصال','هل الصوت والصورة واضحان؟'],['ورقة وقلم','جهّزهما لملاحظاتك.']];
function response(p,i){
 const model=p.help?help(p.help):'';
 const retry=p.again?`<details class="retry"><summary>Try a new version</summary><p>${p.again}</p></details>`:'';
 return `<h2>${p.prompt}</h2>${A(p.ar)}${model}${retry}`;
}
function renderPage(p,i){
 if(p.options)return {title:p.title,chapter:LESSON.skill,type:'quiz',after:'Say your choice before your teacher clicks.',rounds:[{q:p.prompt,options:p.options,answer:p.key,explain:p.hint,ar:'اقرأ التفسير ثم حاول مرة أخرى.',correct:p.retry}]};
 let html;
 if(p.word)html=pair(photo(p.photo),card('WORD IN CONTEXT',line(p.title,p.word)+`<p class="ipa">${p.ipa}</p>`+A(p.ar)+line(p.example,p.word+'-ex')+'<p class="mini">Say it, then use it in a reply.</p>'));
 else if(p.lines)html=card('MODEL',p.lines.map(([s,id])=>id && s!==SOUNDS[id] && !s.includes(SOUNDS[id]) ? line(s)+line(SOUNDS[id],id) : line(s,id)).join(''));
 else if(p.sound)html=pair(card('LISTEN AND FOLLOW',line(SOUNDS[p.sound],p.sound)),response(p,i));
 else if(p.text)html=pair(card('READ THE TEXT',`<p class="reading">${p.text}</p>`),response(p,i));
 else if(p.map)html=pair(card('SET PLAN',map()),response(p,i));
 else if(p.photo)html=pair(photo(p.photo),response(p,i));
 else html=pair(card(LESSON.skill==='Writing'?'ON PAPER':'YOUR TURN',`<h2>${p.prompt}</h2>${A(p.ar)}`),(p.help?help(p.help):'')+(p.again?`<details class="retry"><summary>Try a new version</summary><p>${p.again}</p></details>`:''));
 return {title:p.title,chapter:'Unit 2 / '+LESSON.skill,html:`<div class="lesson-body">${html}</div>`};
}
const PAGES=[
 {title:'جاهز للدرس؟',chapter:'Get connected',html:`<div class="devices" lang="ar" dir="rtl">${devices.map(([a,b])=>card('',`<h2>${a}</h2>${A(b)}`)).join('')}</div><div class="sound-check">${line('Hello! Can you hear me?','sound-check')}</div>`},
 {title:LESSON.title,custom:true,html:pair(`<div class="chapter">UNIT 2 / ${LESSON.skill}</div><h1 class="unit-hero">${LESSON.title}</h1><p>${LESSON.goal}</p>`,photo(LESSON.cover))},
 ...LESSON.pages.map(renderPage),
 {title:'Practise after class',chapter:'Unit 2 / Review',html:pair(card('YOUR REVIEW','<h2>Listen, speak, read and write.</h2>'+A('استمع وتكلّم واقرأ واكتب. ستجد كل الأنشطة في صفحة واحدة.')), '<div class="release-review"><a href="review/"><img src="assets/homework-qr.png" alt="Scan to open homework"></a><a class="button primary" href="review/">Open homework ↗</a></div>')}
];

// Give the model and the transfer prompt separate space on the same slide.
document.addEventListener('click', event=>{
 const toggle=event.target.closest('[data-help]');
 if(toggle)document.querySelectorAll('#lesson details.retry[open]').forEach(details=>{details.open=false;});
 const summary=event.target.closest('details.retry > summary');
 if(summary&&!summary.parentElement.open){
  const shown=document.querySelector('#lesson [data-help][aria-expanded="true"]');
  if(shown)shown.click();
 }
});
