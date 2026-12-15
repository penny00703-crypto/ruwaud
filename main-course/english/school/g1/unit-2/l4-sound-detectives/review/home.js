const store=(location.search.includes('qa=1')?'qa:'+location.search+':':'')+'wc1:u3:'+data.n+':local1',el=id=>document.getElementById(id)
function restore(){try{let x=JSON.parse(localStorage.getItem(store));if(x?.answers&&typeof x.answers==='object')return x}catch{}return {answers:{}}}let state=restore(),ids=[],tried={},helped={}
function allDone(){return ids.every(id=>state.answers[id]?.done)}
function save(){try{localStorage.setItem(store,JSON.stringify(state))}catch{el('export-status').textContent='Session only · لن يتم حفظ التقدم'}}
function mark(id){el('export-status').textContent='';state.answers[id]={done:true};save();refresh()}
function refresh(){let left=ids.filter(id=>!state.answers[id]?.done);el('count').textContent=(ids.length-left.length)+' / '+ids.length+'  ·  '+(left.length?'Next '+left[0]:'✓ أحسنت!');for(let id of ids){let b=el(id);if(state.answers[id]?.done){if(id.startsWith('S')){b.querySelector('.first').hidden=true;b.querySelector('.again').hidden=false;tried[id]=true}b.classList.add('done');b.querySelector('output').textContent='✓  Done  ·  تمّ';b.querySelectorAll('.choices button').forEach(x=>x.disabled=true);if(b.querySelector('.choices'))b.querySelectorAll('.choices button')[+b.dataset.right].classList.add('right')}}}
function pickAnswer(id,n){el('export-status').textContent='';let b=el(id),r=+b.dataset.right,o=b.querySelector('output');if(state.answers[id]?.done)return;if(id[0]==='L'&&!tried[id]){o.textContent='Listen first · استمع أولًا';return}
let ok=r===n;state.answers[id]={first:ok&&!state.answers[id],done:ok};save();b.querySelectorAll('.choices button').forEach((x,i)=>x.classList.toggle('wrong',i===n&&!ok));o.textContent=ok?'✓':'Try again · حاول مرة أخرى';refresh()}
function listen(id,k){play(k,()=>{tried[id]=true;el(id).querySelector('output').textContent=state.answers[id]?.done?'✓':'Choose · اختر'})}
function oral(id,k){let b=el(id),m=b.querySelector('b');if(!tried[id]){tried[id]=true;b.querySelector('.again').hidden=false;b.querySelector('.first').hidden=true;return}
if(m.hidden){b.querySelector('output').textContent='';m.hidden=false;m.textContent=W[k][1];play(k);helped[id]=true;b.querySelector('.model').textContent='Hide & retry · أخفِ وأعد'}else{stopAll();m.hidden=true;b.querySelector('.model').textContent='Model · مثال';helped[id]=false;b.querySelector('output').textContent='Say it again · قلها مرة أخرى'}}
function complete(id){if(helped[id]){el(id).querySelector('output').textContent='Hide & say it again · أخفِ المثال وقلها';return}mark(id)}
const block=(id,x,r='')=>{ids.push(id);return '<div class="card" id="'+id+'" data-right="'+r+'"><small>'+id+'</small>'+x+'<output></output></div>'}
let html='<h1>'+data.title+'</h1>'+ar('تدرّب على كل الأقسام في هذه الصفحة')+'<h2>1 · Listen & repeat</h2>'+ar('استمع وردّد')+'<div class="bank">'
for(let [j,k] of data.lib.entries()){let v=W[k],x=pic(v[0])+'<b>'+v[1]+'</b>'+ar(v[2]);html+=j<2?block('P'+(j+1),x+btn('▶ Listen',"play('"+k+"',()=>mark('P"+(j+1)+"'))",'blue')):'<div class="card">'+x+sound(k)+'</div>'}
html+='</div>'
for(let mode of ['L','S','R']){
html+=mode==='L'?'<h2>2 · Listen & choose</h2>'+ar('استمع ثم اختر الصورة'):mode==='S'?'<h2>3 · Say it</h2>'+ar('تكلّم أولًا ثم استمع للمثال عند الحاجة'):'<h2>4 · Read & write</h2>'+ar('اقرأ واختر ثم اكتب على ورقة')
if(mode==='S'){data.say.forEach((k,j)=>{let id='S'+(j+1);html+=block(id,pic(W[k][0])+ar(k==='too'?'ردّ على التحية':k.length===1?'قل الحرف وصوته والكلمة':k==='brother'||k==='sister'||k==='dad'||k==='grandma'?'سمِّ الشخص':'قل جملة من الأنشودة')+'<b hidden></b><div class="first">'+btn('I tried · حاولت',"oral('"+id+"','"+k+"')",'blue')+'</div><div class="again" hidden>'+btn('Model · مثال',"oral('"+id+"','"+k+"')",'model')+btn('I said it · قلتها',"complete('"+id+"')",'hot')+'</div>')});continue}
data[mode==='L'?'listen':'read'].forEach((row,j)=>{let id=mode+(j+1),opts=row.split(' '),k=opts[0],r=(data.n+j*2+(mode==='R'?1:0))%3;opts.unshift(...opts.splice(3-r));let title=mode==='L'?btn('▶ Listen',"listen('"+id+"','"+k+"')",'blue'):'<b>'+W[k][1]+'</b>';html+=block(id,title+'<div class="choices">'+opts.map((x,n)=>btn(pic(W[x][0]),"pickAnswer('"+id+"',"+n+")")).join('')+'</div>',r)})
}
el('tasks').innerHTML=html+block('W1',data.paper+ar(data.ar)+btn('Done on paper · كتبت',"mark('W1')",'hot'))
el('student').value=state.name||'';el('student').oninput=e=>{el('export-status').textContent='';state.name=e.target.value;save()}
el('confirm-reset').onclick=()=>{if(confirm('Start again? بدء محاولة جديدة؟')){stopAll();localStorage.removeItem(store);location.reload()}}
refresh()
