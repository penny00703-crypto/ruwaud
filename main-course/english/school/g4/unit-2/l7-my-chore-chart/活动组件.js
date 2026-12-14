// Local Unit 2 extensions only. Existing deployed course engines remain unchanged.
function unit2Page(p){
 const W=id=>D.words.find(w=>w.id===id),image=id=>img(id,W(id).alt,'activity-image');
 if(p.type==='sequence'){
  const selected=state.sequence||[],remaining=p.ids.filter(id=>!selected.includes(id));
  return `<p class="eyebrow">BUILD A MORNING</p><h1>${p.title}</h1>${ar(p.ar)}<div class="sequence-slots">${[0,1,2].map(i=>`<div class="sequence-slot"><b>${i+1}</b>${selected[i]?image(selected[i]):'<span class="empty-slot">?</span>'}</div>`).join('')}</div><div class="sequence-picks">${remaining.map(id=>`<button data-sequence="${id}" aria-label="Choose ${W(id).alt}">${image(id)}</button>`).join('')}</div><div class="sequence-actions"><button data-sequence-check ${selected.length<3?'disabled':''}>Check the order</button><button data-sequence-reset>Try a different order</button>${model('get up → get dressed → catch the bus','ينهض من السرير ← يرتدي ملابسه ← يستقلّ الحافلة')}</div><p class="sequence-feedback" role="status">${state.sequenceFeedback||'Say the actions. Your teacher moves the pictures.'}</p>`;
 }
 if(p.type==='job-picker'){
  const jobs=[{clue:'There are crumbs on the floor.',ar:'على الأرض فتات طعام.',answer:'sweep-floor',choices:['wash-dishes','sweep-floor','take-trash']},{clue:'Dinner is finished. The plates are dirty.',ar:'انتهى العشاء والأطباق متّسخة.',answer:'wash-dishes',choices:['wash-dishes','set-table','make-bed']},{clue:'The trash bag is full.',ar:'كيس القمامة ممتلئ.',answer:'take-trash',choices:['set-table','make-bed','take-trash']}];
  const i=state.jobIndex||0,j=jobs[i];return `<p class="eyebrow">SOLVE THE LITTLE PROBLEM · ${i+1} / ${jobs.length}</p><h1>${p.title}</h1>${ar(p.ar)}<div class="job-clue"><h2>${j.clue}</h2>${ar(j.ar)}</div><div class="job-pictures">${j.choices.map(id=>`<button data-job="${id}" aria-label="Choose ${W(id).alt}">${image(id)}</button>`).join('')}</div><p class="job-feedback" role="status">${state.jobFeedback||'Say the job first. Then choose its picture.'}</p><div class="actions"><button data-job-prev ${i===0?'disabled':''}>← Previous problem</button><button data-job-next ${i===2?'disabled':''}>Next problem →</button>${model(W(j.answer).word,W(j.answer).ar,j.answer)}</div>`;
 }
 if(p.type==='plan'){
  const ids=['make-bed','set-table','sweep-floor','wash-dishes','take-trash'],chosen=state.plan||[];
  return `<p class="eyebrow">YOUR CHOICE · NO SINGLE RIGHT PLAN</p><h1>${p.title}</h1>${ar(p.ar)}<div class="plan-pictures">${ids.map(id=>`<button data-plan="${id}" class="${chosen.includes(id)?'selected-job':''}" aria-label="${chosen.includes(id)?'Remove':'Choose'} ${W(id).alt}">${image(id)}<span>${chosen.includes(id)?'✓':'+'}</span></button>`).join('')}</div><div class="plan-result"><b>My helpful jobs</b><p>${chosen.length?chosen.map((id,i)=>`<span class="plan-number">${i+1}</span>`).join(' '):'Choose 2 or 3 pictures. Say each action.'}</p><p class="ar" lang="ar" dir="rtl">قل عبارتين أو ثلاثًا عن اختياراتك. لا تحتاج إلى كتابة أسماء الأعمال.</p></div><div class="actions"><button data-plan-model>Need a sentence start?</button><button data-plan-reset>Make a new plan</button></div><div class="plan-help" hidden><p>I …</p>${ar('ابدأ بكلمة «أنا»، ثم قل العمل. يمكنك الرجوع إلى بطاقات الكلمات عند الحاجة.')}</div>`;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.sequence){state.sequence??=[];if(state.sequence.length<3&&!state.sequence.includes(b.dataset.sequence))state.sequence.push(b.dataset.sequence);delete state.sequenceFeedback;render();}
 if(b.hasAttribute('data-sequence-check')){const correct=JSON.stringify(state.sequence)===JSON.stringify(['get-up','get-dressed','catch-bus']);state.sequenceFeedback=correct?'That order works. Say the three actions.':'Look again: get out of bed first. Use the model, hide it, then rebuild.';render();}
 if(b.hasAttribute('data-sequence-reset')){state.sequence=[];delete state.sequenceFeedback;render();}
 if(b.dataset.job){const target=['sweep-floor','wash-dishes','take-trash'][state.jobIndex||0];state.jobFeedback=b.dataset.job===target?'That job solves the problem. Say the action.':'Try the model. Hide it, then choose and say the action again.';render();}
 if(b.hasAttribute('data-job-prev')||b.hasAttribute('data-job-next')){state.jobIndex=Math.max(0,Math.min(2,(state.jobIndex||0)+(b.hasAttribute('data-job-next')?1:-1)));delete state.jobFeedback;render();}
 if(b.dataset.plan){state.plan??=[];if(state.plan.includes(b.dataset.plan))state.plan=state.plan.filter(id=>id!==b.dataset.plan);else if(state.plan.length<3)state.plan.push(b.dataset.plan);render();}
 if(b.hasAttribute('data-plan-reset')){state.plan=[];render();}
 if(b.hasAttribute('data-plan-model')){const h=document.querySelector('.plan-help');h.hidden=!h.hidden;b.textContent=h.hidden?'Need a sentence start?':'Hide the sentence start';}
});
// The base player restores the saved page before this extension loads.
// Re-render once so a saved custom page is not left as an empty default screen.
if(!D.review)render();
