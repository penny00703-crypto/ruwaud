const escapeText = value => value.replace(/[&"<>]/g, char => ({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'})[char]);
const $ = id => document.getElementById(id);
const isReview = document.body.dataset.view==='review';
const course = units[document.body.dataset.lesson];
const deck = isReview ? course.review : course.main;
const firstAnswers = new Map();
const once = correct => {
  if (!isReview) return;
  const key = `${slide}/${state.q}`;
  if (!firstAnswers.has(key)) firstAnswers.set(key,correct);
};
document.title = (isReview ? 'Home practice · ' : '') + course.title + ' · Ruwaud';
document.querySelector('header > span').textContent = 'We Can! 2 · Unit 2 · L' + course.number + (isReview ? ' · Home practice' : '');
let slide = 0;
let state;
let player;
let playButton;
const btn = (text, attrs='') => `<button ${attrs}>${text}</button>`;
const playBtn = (id, label='Play') => btn('▶ ' + label,`data-audio="${id}" aria-pressed="false"`);
const lines = items => `<div class="lines">${items.map(line=>`<div class="line">${line}</div>`).join('')}</div>`;
const pic = (key, description=images[key]) => `<img src="../assets/${key}.webp" alt="${description}">`;

function reset() {
  state = {role:0, q:0, model:false, retried:false, chosen:null, done:false, heard:false, selected:null, paint:{}, sequence:[], acted:false, bank:0};
}
function stop() {
  if (player) {
    player.pause();
    player = null;
  }
  if (playButton) playButton.setAttribute('aria-pressed','false');
  playButton = null;
}
function render() {
  const page = deck[slide];
  const role = page.roles?.[state.role];
  const test = page.question?.[state.q];
  const model = role || page.model;
  const visibleModel = page.guided || state.model;
  const wordKey = page.bank?.[state.bank];
  const bankWord = wordKey && page.bankWords[wordKey];
  const art = wordKey ? [wordKey] : Array.isArray(page.art) ? page.art : page.art ? [page.art] : [];
  const showArt = !test?.pics && !page.paint;
  const style = page.style || '';
  const chars = bankWord || page.word;
  const wordMarkup = chars ? `<p class="wordline"><strong>${chars[0]}</strong><span class="ipa">${chars[1]}</span><span class="translation" lang="ar" dir="rtl">${chars[2]}</span></p>` : '';
  const prompt = test?.prompt || role?.prompt || page.prompt || '';
  const lineEntry = test?.input || null;
  const answerFeedback = state.done ? 'That’s right. Read it aloud.' : 'Try again. ' + (test?.hint || '');
  const writeDisabled = state.done || (test?.audio && !state.heard);
  const typedEntry = lineEntry ? `<form id="write-form"><label for="write-answer">${test.label || 'Type the missing letters.'}</label><div class="responses"><input id="write-answer" autocapitalize="off" autocomplete="off" spellcheck="false" value="${state.chosen ? escapeText(state.chosen) : ''}" ${writeDisabled?'disabled':''}>${btn('Check', 'type="submit" '+(writeDisabled?'disabled':''))}</div></form>` : '';
  const palette = page.palette?.map(([name,color])=>btn(name,`class="swatch" data-color="${name}" style="--swatch:${color}" aria-pressed="${state.selected===name}"`)).join('') || '';
  const colorArt = page.paint?.map(([label])=>`<div class="paint-item">
    <div class="paint-art" style="--paint-url:url(${paintMasks[label]});--swatch:${state.paint[label] || 'transparent'}">${pic(label)}</div>
    ${btn('Color the '+label,`data-paint="${label}"`)}</div>`).join('') || '';
  const order = page.order?.map((value,i)=>btn(value,`data-order="${i}" ${state.done || state.sequence.includes(i)?'disabled':''}`)).join('') || '';
  const built = state.sequence.length ? `<p class="cue">${state.sequence.map(i=>page.order[i]).join(' ')}</p>` : '';
  const toggle = model && !page.guided ? btn(state.model?'Hide & try again':'Model',`id="model" aria-expanded="${state.model}"`) : '';
  let feedback = state.retried ? 'Try again without the model.' : '';
  if (lineEntry && state.chosen !== null) feedback = answerFeedback;
  else if (test && state.chosen !== null) feedback = state.done ? 'Yes. Say it aloud.' : (test.hint || 'Take another look.');
  if (page.order && state.acted) feedback = state.done ? 'That’s right. Say the whole line.' : 'Check the first word and try again.';
  if (page.paint && state.acted) feedback = state.done ? 'The colors match. Read the sentence.' : 'Read the sentence again and check each item.';
  const variants = test?.pics || test?.choices;
  const choices = variants?.map((value,i) => {
    const css = state.chosen===i ? (state.done?'good':'bad') : '';
    const label = test.pics ? pic(value,`Picture ${i+1}`) : value;
    return btn(label,`data-option="${i}" class="${css}" ${state.done || (test.audio && !state.heard) ?'disabled':''}`);
  }).join('') || '';
  const audioLabel = model?.audioText ? 'Hear: ' + model.audioText : 'Hear the model';
  const modelMarkup = model && visibleModel ?
    `<div class="model" id="model-box">${model.lines.map(x=>`<p>${x}</p>`).join('')}${model.audio ? playBtn(model.audio,audioLabel) : ''} ${model.second ? playBtn(model.second[1],model.second[0]) : ''}</div>` : '';
  $('slide').innerHTML = `<article class="stage ${showArt && art.length?'':'image-quiz'}">
    ${showArt && art.length?`<div class="visual ${style} ${art.length>1?'duo':''}">${art.map(k=>pic(k)).join('')}</div>`:''}
    <div class="work" ${page.prep?'lang="ar" dir="rtl"':''}>
      <p class="kicker">${page.group}</p><h1 id="title" tabindex="-1">${page.title}</h1>
      ${role?`<span class="role">${role.label}</span>`:''}<p class="prompt">${prompt}</p>
      ${page.prep?`<ul class="setup"><li>افتح الميكروفون والكاميرا.</li><li>تأكد من وضوح الصوت والصورة.</li><li>جهّز ورقة وقلماً.</li></ul>`:''}
      ${wordMarkup}${page.lines?`<div lang="en" dir="ltr">${lines(page.lines)}</div>`:''}
      ${modelMarkup}
      <div class="responses">
        ${page.audio?playBtn(page.audio,page.play):''}
        ${page.clips?.map(([label,id])=>playBtn(id,label)).join('') || ''}
        ${bankWord?.[3]?playBtn(bankWord[3],'Hear this word'):''}
        ${page.bank?btn(`Next word · ${state.bank+1}/${page.bank.length}`,'id="bank-next"'):''}
        ${test?.audio?playBtn(test.audio,'Listen'):''}${toggle}
        ${role?btn(page.roles.length===2?'Swap roles':'Next role','id="role"'):''}
      </div>
      ${typedEntry}${built}${order?`<div class="responses">${order}</div>`:''}
      ${colorArt?`<div class="paint-grid">${colorArt}</div><div class="responses">${palette}</div>`:''}
      ${choices?`<div class="options ${test.pics?'picture-options p'+test.pics.length:''}">${choices}</div>`:''}
      <p class="feedback" role="status">${feedback}</p>
      <div class="responses">
        ${state.done && page.question?.length>1 ?btn('Next item','id="item"'):''}
        ${state.done && test?btn('Retry item','id="item-reset"'):''}
        ${page.paint?btn('Check colors','id="paint-check"'):''}
        ${page.order || page.paint?btn('Start over','id="task-reset"'):''}
        ${page.link?`<a class="link primary" href="${page.link}">${page.linkText}</a>`:''}
      </div>
    </div></article>`;
  const score = [...firstAnswers.values()].filter(Boolean).length;
  const counter = isReview && firstAnswers.size ? ` · ${score}/${firstAnswers.size} first try` : '';
  $('count').textContent = (slide+1)+' / '+deck.length+counter;
  $('progress').style.width = 100*(slide+1)/deck.length+'%';
  $('back').disabled = slide===0;
  $('next').hidden = slide===deck.length-1;
}
function go(index) {
  stop();
  slide = index;
  reset();
  render();
  $('title').focus();
}
function play(button) {
  const id = button.dataset.audio;
  if (button === playButton) {
    stop();
    return;
  }
  stop();
  const audio = new Audio('../assets/'+id+'.mp3');
  player = audio;
  playButton = button;
  button.setAttribute('aria-pressed','true');
  audio.play().catch(() => {
    if (audio!==player) return;
    stop();
    $('media-status').textContent = 'Audio could not play. Please try again.';
  });
  audio.addEventListener('ended', () => {
    if (audio!==player) return;
    stop();
    if (deck[slide].question?.[state.q]?.audio === id && !state.heard) {
      state.heard = true;
      render();
      $('slide').querySelector('[data-option], #write-answer')?.focus();
    }
  });
}
$('slide').onclick = event => {
  const button = event.target.closest('button');
  if (!button || button.type==='submit' && button.form) return;
  if (button.dataset.audio) {
    play(button);
    return;
  }
  stop();
  const page = deck[slide];
  if (button.dataset.color) {
    state.selected = button.dataset.color;
    state.acted = false;
  }
  if (button.dataset.paint && state.selected) {
    state.paint[button.dataset.paint] = page.palette.find(([name])=>name===state.selected)[1];
    state.acted = false;
  }
  if (button.id==='paint-check') {
    state.acted = true;
    state.done = page.paint.every(([key, label])=>state.paint[key]===page.palette.find(([name])=>name===label)[1]);
  }
  if (button.dataset.order !== undefined && !state.done) {
    const word = Number(button.dataset.order);
    if (!state.sequence.includes(word)) state.sequence.push(word);
    if (state.sequence.length===page.order.length) {
      state.acted = true;
      state.done = state.sequence.join()===page.solution.join();
    }
  }
  if (button.id==='task-reset' || (button.id==='item-reset' && (page.paint || page.order))) reset();
  if (button.id==='bank-next') state.bank=(state.bank+1)%page.bank.length;
  if (button.id === 'model') {
    state.model = !state.model;
    state.retried = !state.model;
  }
  if (button.id === 'role') {
    state.role = (state.role+1)%page.roles.length;
    state.model = false;
    state.retried = false;
  }
  if ((button.id === 'item' || button.id === 'item-reset') && page.question) {
    if (button.id === 'item') state.q = (state.q+1)%page.question.length;
    state.chosen = null;
    state.done = false;
    state.heard = false;
  }
  if (button.dataset.option !== undefined && !state.done) {
    state.chosen = Number(button.dataset.option);
    state.done = state.chosen === page.question[state.q].answer;
    once(state.done);
  }
  render();
  ($(button.id) || $('title')).focus();
};
$('slide').addEventListener('submit', event => {
  if (event.target.id!=='write-form') return;
  event.preventDefault();
  const test=deck[slide].question[state.q];
  if (state.done || (test.audio && !state.heard)) return;
  state.chosen=$('write-answer').value.trim();
  state.done=state.chosen.toLowerCase()===test.input.toLowerCase();
  if (state.chosen) once(state.done);
  render();
  (state.done ? $('title') : $('write-answer')).focus();
});
$('back').onclick = () => go(slide-1);
$('next').onclick = () => go(slide+1);
$('pages').onclick = () => { stop(); $('menu').showModal(); };
$('close').onclick = () => $('menu').close();
$('list').innerHTML = deck.map((p,i)=>btn(`${i+1}. ${p.title}`,`data-page="${i}"`)).join('');
$('list').onclick = event => {
  const page = event.target.closest('[data-page]');
  if (!page) return;
  $('menu').close();
  go(Number(page.dataset.page));
};
$('full').onclick = () => {
  const action = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  action.catch(()=>{ $('media-status').textContent = 'Full screen is unavailable.'; });
};
window.addEventListener('pagehide',stop);
reset();
render();
