import { equipmentInventory } from './equipment-data.js';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const ticker = document.querySelector('.crown-ticker');
const tickerToggle = ticker?.querySelector('button');
tickerToggle?.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  tickerToggle.setAttribute('aria-pressed', String(paused));
  tickerToggle.setAttribute('aria-label', paused ? 'Resume typography ticker' : 'Pause typography ticker');
  tickerToggle.textContent = paused ? '▶' : 'Ⅱ';
});
function element(tag, cls, text) { const e = document.createElement(tag); if(cls) e.className=cls; if(text) e.textContent=text; return e; }
const book=document.querySelector('#catalogue-dialog');
if(book){
 const opener=document.querySelector('#catalogue-open'), search=book.querySelector('#catalogue-search'), chapters=book.querySelector('#catalogue-chapters'), page=book.querySelector('#catalogue-page'), prev=book.querySelector('#catalogue-prev'), next=book.querySelector('#catalogue-next'), count=book.querySelector('#catalogue-count');
 const categories=[...new Set(equipmentInventory.map(i=>i.category))]; let category=categories[0], index=0, oldOverflow='', touchX=0;
 function pages(){const q=search.value.trim().toLowerCase();const items=equipmentInventory.filter(i=>q?`${i.name} ${i.description} ${i.category}`.toLowerCase().includes(q):i.category===category);return Array.from({length:Math.max(1,Math.ceil(items.length/4))},(_,n)=>items.slice(n*4,n*4+4));}
 function render(){const list=pages();index=Math.max(0,Math.min(index,list.length-1));page.replaceChildren(element('h3','catalogue-chapter-title',search.value.trim()?'Search results':category));for(const item of list[index]){const entry=element('article','catalogue-entry');entry.append(element('h4','',item.name),element('p','',item.description));page.append(entry);}if(!list[index].length)page.append(element('p','','No matching equipment.'));count.textContent=`${index+1} / ${list.length}`;prev.disabled=index===0;next.disabled=index===list.length-1;chapters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(!search.value.trim()&&b.textContent===category)));if(!reduced.matches&&page.animate)page.animate([{opacity:.35,transform:'perspective(900px) rotateY(-5deg)'},{opacity:1,transform:'none'}],{duration:220});}
 for(const c of categories){const b=element('button','',c);b.type='button';b.onclick=()=>{category=c;index=0;search.value='';render();};chapters.append(b);}
 opener.onclick=()=>{oldOverflow=document.body.style.overflow;book.showModal();document.body.style.overflow='hidden';render();book.querySelector('#catalogue-close').focus();};
 book.querySelector('#catalogue-close').onclick=()=>book.close();book.addEventListener('close',()=>{document.body.style.overflow=oldOverflow;opener.focus({preventScroll:true});});
 search.oninput=()=>{index=0;render();};prev.onclick=()=>{index--;render();};next.onclick=()=>{index++;render();};
 book.addEventListener('keydown',e=>{if(e.target===search)return;if(e.key==='ArrowLeft'&&!prev.disabled){e.preventDefault();prev.click();}if(e.key==='ArrowRight'&&!next.disabled){e.preventDefault();next.click();}});
 page.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;},{passive:true});page.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX;if(dx>70&&!prev.disabled)prev.click();if(dx< -70&&!next.disabled)next.click();},{passive:true});
}
const dialog=element('dialog','crown-reading-dialog'); dialog.setAttribute('aria-label','Expanded content');
const close=element('button','crown-reading-close','×'); close.type='button'; close.setAttribute('aria-label','Close expanded content');
const content=element('div','crown-reading-content'); dialog.append(close,content); document.body.append(dialog);
let source=null, trigger=null, previousOverflow='', closing=false;
function prepareCard(card){if(card.dataset.crownPrepared||card.querySelector('form, input, select, textarea'))return; card.dataset.crownPrepared='true';card.classList.add('crown-expandable');const b=element('button','crown-expand-button','READ MORE ↗'); b.type='button';b.setAttribute('aria-label','Expand '+(card.querySelector('h2,h3,h4')?.textContent.trim()||'content'));card.append(b);}
function openCard(card){if(dialog.open)return; source=card;trigger=card.querySelector('.crown-expand-button');const clone=card.cloneNode(true);clone.querySelectorAll('.crown-expand-button').forEach(e=>e.remove());clone.removeAttribute('id');clone.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));clone.classList.remove('crown-expandable');content.replaceChildren(clone);previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';dialog.showModal();close.focus();if(!reduced.matches&&dialog.animate){const a=card.getBoundingClientRect(),b=dialog.getBoundingClientRect();dialog.animate([{opacity:.35,transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(.75)`},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.75,.25,1)'});}}
function finishClose(){dialog.close();document.body.style.overflow=previousOverflow;trigger?.focus({preventScroll:true});closing=false;}
function closeCard(){if(!dialog.open||closing)return;closing=true;if(!reduced.matches&&dialog.animate){const a=source.getBoundingClientRect(),b=dialog.getBoundingClientRect();const anim=dialog.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(.75)`}],{duration:230,easing:'ease-in'});anim.onfinish=finishClose;}else finishClose();}
close.onclick=closeCard;dialog.addEventListener('cancel',e=>{e.preventDefault();closeCard();});dialog.addEventListener('click',e=>{if(e.target===dialog)closeCard();});
document.querySelectorAll('.zine-card,.polaroid-quote-card,.machine-copy').forEach(prepareCard);
document.addEventListener('click',e=>{if(dialog.contains(e.target))return;const card=e.target.closest('.crown-expandable');if(!card)return;if(e.target.closest('a,input,select,textarea,button:not(.crown-expand-button)'))return;openCard(card);});

const floating=document.querySelector('.crown-planner-float');const planner=document.querySelector('#exercise-planner');
if(floating&&planner){const update=()=>{const r=planner.getBoundingClientRect();floating.classList.toggle('is-away',r.top<innerHeight*.75);};addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();}
