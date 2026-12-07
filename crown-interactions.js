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
const grid = document.querySelector('#equipment-grid');
const filters = document.querySelector('#equipment-filters');
function element(tag, cls, text) { const e = document.createElement(tag); if(cls) e.className=cls; if(text) e.textContent=text; return e; }
function renderEquipment(category='All equipment') {
  if(!grid) return;
  grid.replaceChildren();
  for(const item of equipmentInventory.filter(i=>category==='All equipment'||i.category===category)) {
    const card=element('article','crown-equipment-card crown-expandable');
    const photo=element('div','crown-equipment-photo');
    
    if(item.image){const img=element('img'); img.src=item.image; img.alt=item.name; img.loading='lazy'; img.addEventListener('error',()=>{photo.remove();card.classList.add('crown-text-only');}); photo.append(img);}
    const body=element('div','crown-equipment-body'); body.append(element('span','badge-tag',item.category),element('h3','card-heading',item.name),element('p','',item.description),element('p','',item.muscles?.map(m=>m.replaceAll('-', ' ')).join(' · ')));
    if(item.image) card.append(photo); else card.classList.add('crown-text-only'); card.append(body); if(item.detailImage){const detail=element('img','crown-equipment-detail');detail.src=item.detailImage;detail.alt=item.name+' training demonstration';detail.loading='lazy';card.append(detail);} grid.append(card); prepareCard(card);
  }
}
if(grid && equipmentInventory.length){document.querySelector('#equipment-empty').hidden=true; for(const category of ['All equipment',...new Set(equipmentInventory.map(i=>i.category).filter(Boolean))]){const b=element('button','crown-filter',category); b.type='button'; b.setAttribute('aria-pressed',String(category==='All equipment')); b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderEquipment(category);};filters.append(b);} }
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
renderEquipment();
const floating=document.querySelector('.crown-planner-float');const planner=document.querySelector('#exercise-planner');
if(floating&&planner){const update=()=>{const r=planner.getBoundingClientRect();floating.classList.toggle('is-away',r.top<innerHeight*.75);};addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();}
