const $=s=>document.querySelector(s),root=review?'../assets/':'assets/',pic=k=>'<img alt="" src="'+root+k+'.png">',ar=t=>'<div class="ar" lang="ar">'+t+'</div>',btn=(t,code,c='')=>'<button class="'+c+'" onclick="'+code+'">'+t+'</button>'
let audio,serial=0
function stopAll(){serial++;if(audio)audio.pause()}
function play(keys,done){stopAll();let n=serial,q=keys.split(' ').flatMap(x=>x==='D'?['D','duck']:[x]);function next(){if(n!==serial)return;if(!q.length){done?.();return}let k=q.shift();audio=new Audio(root+k+(official.includes(k)?'.wav':'.mp3'));audio.onended=next;audio.play().catch(e=>{if(n===serial)alert('Replay • حاول مرة أخرى')})}next()}
onpagehide=stopAll
const sound=(k,label='Listen')=>btn('▶ '+label,"play('"+k+"')",'blue')
let i=0,help=false,choicesByPage={},chosen=[],result='',miss='',won=false,heard=false
const sheet=$('section'),pages=data.pages
function resize(){let s=Math.min(innerWidth/1280,innerHeight/720);$('main').style.cssText='transform:scale('+s+');left:'+(innerWidth-1280*s)/2+'px;top:'+(innerHeight-720*s)/2+'px'}
function go(j){stopAll();if(j===0&&i===pages.length-1)choicesByPage={};$('dialog').close();i=Math.min(pages.length-1,Math.max(0,j));chosen=choicesByPage[i]||[];help=heard=false;result=miss='';won=false;draw()}
function attempt(k){let p=pages[i];if(p.kind==='pick'){if(chosen.includes(k))chosen=chosen.filter(x=>x!==k);else if(chosen.length<2)chosen.push(k);choicesByPage[i]=chosen;draw();return}if(won)return;if(p.a&&!heard){result='Listen first. Then choose.';draw();return}won=k===p.right;miss=won?'':k;result=won?'✓  '+(W[k]?.[1]||k)+'   ·   Say it!':'Try again.  '+p.hint;draw()}
function toggle(){stopAll();help=!help;draw()}
function draw(){
let p=pages[i],{t,img,line,hint,a,kind,key,letter}=p,v=W[key],test=kind==='try',quiz=kind==='quiz',pick=kind==='pick',multi=line.split('\n').length>2
$('progress').value=i+1;$('#num').textContent=(i+1)+' / '+pages.length;$('#prev').disabled=!i;$('#next').textContent=i===pages.length-1?'Start over':'Next →'
sheet.className=kind
let art='<div class="art '+(multi||help||result.length>50?'mini':'')+'">'+img.map((k,j)=>{let s=quiz&&/^[A-E]$/.test(k)?'<b class="big">'+k+'</b>':pic(k);return quiz||pick?btn(s+'<span>'+(j+1)+'</span>',"attempt('"+k+"')",'card '+((pick&&chosen.includes(k)||quiz&&won&&k===p.right)?'right':miss===k?'wrong':'')):'<div class="card">'+s+'</div>'}).join('')+'</div>'
if(data.n===19&&i===3){let list=choicesByPage[i<6?1:9];if(list?.length===2&&i===3)art='<div class="art">'+list.map(x=>'<div class="card">'+pic(x)+'</div>').join('')+'</div>'}if(data.n===19&&i===12&&choicesByPage[9]?.length===2)art='<div class="art mini">'+['me','phone',...choicesByPage[9]].map(x=>'<div class="card">'+pic(x)+'</div>').join('')+'</div>';if(test&&a==='song')hint=['five','fall','phone','stop'].map(x=>W[x][1]).join('\n');let out='<h1>'+t+'</h1>'
if(kind==='qr')out+='<img src="assets/qr.png"><a class="blue" href="review/index.html" target="_blank">Open practice ↗</a><small>Scan to practice · امسح الرمز للتدريب</small>'
else if(kind==='tree')out+=['grandpa grandma','dad mom','brother me sister'].map(row=>'<div class="tree">'+row.split(' ').map(k=>'<div class="card">'+pic(k)+'<span>'+(k==='me'?'Sami':k)+'</span></div>').join('')+'</div>').join('')+'<p>'+line+'</p>'
else if(kind==='grid')out+='<div class="grid">'+line+'</div><div class="grid" style="color:#9ab9ce">'+line+'</div><p>'+hint+'</p>'
else if(v)out+='<div class="row"><div class="card">'+pic(v[0])+'</div><div class="copy">'+(letter?'<div class="grid">'+letter+'</div><h2>'+line+'</h2>':'<h2 class="big">'+line+'</h2>')+'<div class="tools"><span>'+v[4]+'</span>'+ar(v[2])+'</div><div class="tools">'+(letter?sound(letter,'Sound'):'')+sound(key,'Word')+'</div><h2>'+hint+'</h2>'+sound(v[6],'Sentence')+'</div></div>'
else{
if(!i)out+='<small>WE CAN 1   /   '+data.title+'</small>'
out+=(img.length?art:'')+(line?'<h2 class="'+(multi?'lyric':'')+'">'+line+'</h2>':'')
if(test)out+='<div class="tools">'+btn(help?'Hide & retry':'Help','toggle()','hot')+(help&&a?sound(a,'Model'):'')+'</div>'+(help?'<div class="hint">'+hint+'</div>':'')
else if(quiz)out+=(a?btn(heard?'▶ Replay':'▶ Listen',"play('"+a+"',()=>{heard=true;if(!won){result='Choose a number.';draw()}})",'blue'):'')+'<p class="note">'+(result||'Choose a number. Say it aloud.')+'</p>'
else out+='<p class="note">'+(pick?chosen.length+' / 2   ·   ':'')+hint+'</p>'+(a?'<div class="tools">'+(a.includes(' ')?a.split(' ').map((k,j)=>sound(k,''+(j+1))).join(''):sound(a,p.caption&&p.caption.length<40?p.caption:'Listen'))+'</div>':'')
}
sheet.innerHTML=out
}
if(!review){
$('header b').textContent='Unit 3   /   L'+data.n+'   ·   '+data.title;$('progress').max=pages.length
$('dialog').innerHTML=pages.map((p,j)=>btn((j+1)+' · '+p.t,'go('+j+')')).join('')+btn('Close',"$('dialog').close()",'hot')
onresize=resize;resize();go(0)
onkeydown=e=>{if($('dialog').open||e.repeat)return;if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)}
}
