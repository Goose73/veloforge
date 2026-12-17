/* VeloForge source acknowledgement (15 December 2026)
   AI-assisted implementation using ChatGPT. Visual design inspiration: https://bike-room.com/
   Basket animation inspiration: https://freefrontend.com/code/2026-07-01-trash-bin-letter-disposal-delete-button/
   General inspiration: https://freefrontend.com/ . Custom implementation, not copied source.
   Full references: 01 - Hand-in/Task 3/Evidence/Development and Sources/CSS and JavaScript References.csv
   Image credits: 01 - Hand-in/Task 2/Evidence/Asset Management/Current Website Image and Asset References.csv
*/
const $=id=>document.getElementById(id), money=n=>'£'+Number(n).toFixed(2), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const byId=Object.fromEntries(catalogue.map(p=>[p.id,p]));let basket={};try{const b=JSON.parse(localStorage.getItem('vfTextBasket')||'{}');if(b&&typeof b==='object')for(const [k,v] of Object.entries(b))if(byId[k]&&Number.isInteger(v)&&v>0)basket[k]=Math.min(v,99)}catch{}
// Basket controls — original motion inspired by the FreeFrontend letter-disposal button.
const basketMotionReduced=matchMedia('(prefers-reduced-motion: reduce)');
const basketIcon='<svg class="action-icon basket-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="basket-handle" d="M8 9l4-6 4 6"/><path d="M3 9h18l-2 11H5L3 9zM9 12v5m6-5v5"/></svg>';
const trashIcon='<svg class="action-icon trash-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g class="trash-lid"><path d="M3 6h18M9 6V3h6v3"/></g><path d="M6 8l1 13h10l1-13M10 10v7m4-7v7"/></svg>';
const letterLabel=text=>'<span class="action-letters" aria-hidden="true">'+[...text].map((c,i)=>'<span style="--i:'+i+'">'+(c===' '?'&nbsp;':esc(c))+'</span>').join('')+'</span>';
const removePending=new Set();
const addTimers=new WeakMap();
const statusNode=document.createElement('span');statusNode.className='sr';statusNode.setAttribute('role','status');document.body.append(statusNode);
$('basket-open').insertAdjacentHTML('afterbegin',basketIcon);
function pulseBasket(){
 const b=$('basket-open');b.classList.remove('basket-pulse');void b.offsetWidth;b.classList.add('basket-pulse');
}
function updateBasket(){
 const active=document.activeElement?.dataset?.key;
 let count=0,total=0;
 $('basket-items').innerHTML=Object.entries(basket).filter(([id,q])=>byId[id]&&q>0).map(([id,q])=>{
  const p=byId[id];count+=q;total+=q*p.price;
  const busy=removePending.has(id)?' disabled':'';
  return '<div class="basket-line" data-basket-row="'+esc(id)+'"><strong>'+esc(p.name)+'</strong><p>'+money(p.price)+' × '+q+'</p><button data-key="'+id+':-1" aria-label="Remove one '+esc(p.name)+'"'+busy+'>−</button><button data-key="'+id+':1" aria-label="Add one '+esc(p.name)+'"'+busy+'>+</button><button class="remove-action" data-key="'+id+':0" aria-label="Remove '+esc(p.name)+' from basket"'+busy+'>'+letterLabel('Remove')+trashIcon+'</button></div>';
 }).join('')||'<p>Your basket is empty.</p>';
 $('basket-count').textContent=count;$('total').textContent=money(total);
 try{localStorage.setItem('vfTextBasket',JSON.stringify(basket))}catch{}
 if(active&&$('basket').open)([...$('basket-items').querySelectorAll('button')].find(b=>b.dataset.key===active&&!b.disabled)||$('basket-close')).focus();
}
function finishRemove(id){
 removePending.delete(id);delete basket[id];updateBasket();pulseBasket();statusNode.textContent=byId[id].name+' removed from basket.';
}
function animateRemove(button,id){
 if(removePending.has(id))return;
 if(basketMotionReduced.matches){finishRemove(id);return}
 removePending.add(id);
 button.classList.add('is-removing');
 const row=button.closest('.basket-line');
 row.querySelectorAll('button').forEach(b=>b.disabled=true);
 setTimeout(()=>finishRemove(id),610);
}
function addFeedback(button,id){
 clearTimeout(addTimers.get(button));
 button.classList.remove('is-adding','is-added');
 button.innerHTML=letterLabel('Add to basket')+basketIcon+'<span class="action-tick" aria-hidden="true">✓</span>';
 button.setAttribute('aria-label','Added '+byId[id].name+' to basket');
 void button.offsetWidth;
 if(!basketMotionReduced.matches)button.classList.add('is-adding');
 const showAdded=()=>{
  button.classList.remove('is-adding');button.classList.add('is-added');
  button.innerHTML='<span>Added</span><span aria-hidden="true">✓</span>';
  addTimers.set(button,setTimeout(()=>{
   button.classList.remove('is-added');button.innerHTML='<span>Add to basket</span>'+basketIcon;
   button.setAttribute('aria-label','Add '+byId[id].name+' to basket');
  },3000));
 };
 if(basketMotionReduced.matches)showAdded();else addTimers.set(button,setTimeout(showAdded,440));
}
// Mobile navigation: keep the visual icon and expanded state in sync.
const menuButton=$('menu'),mainNav=$('nav');
function setMenu(open){mainNav.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open))}
menuButton.onclick=()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true');
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menuButton.getAttribute('aria-expanded')==='true'){
  setMenu(false);if(getComputedStyle(menuButton).display!=='none')menuButton.focus();
 }
});
mainNav.addEventListener('click',e=>{if(e.target.closest('a')&&menuButton.getAttribute('aria-expanded')==='true')setMenu(false)});
matchMedia('(max-width: 760px)').addEventListener('change',()=>setMenu(false));
$('basket-open').onclick=()=>$('basket').showModal();
$('basket-close').onclick=()=>$('basket').close();
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-add]'),b=e.target.closest('[data-key]');
 if(a&&!a.disabled&&byId[a.dataset.add]?.stock){
  const id=a.dataset.add;if(removePending.has(id))return;
  const current=basket[id]||0;if(current>=99){statusNode.textContent='Maximum quantity reached.';return}
  basket[id]=current+1;updateBasket();addFeedback(a,id);pulseBasket();statusNode.textContent=byId[id].name+' added to basket.';
 }
 if(b&&!b.disabled){
  const [id,n]=b.dataset.key.split(':');if(!byId[id]||removePending.has(id))return;
  if(Number(n)===0){animateRemove(b,id);return}
  basket[id]=Math.max(0,Math.min(99,(basket[id]||0)+Number(n)));if(!basket[id])delete basket[id];updateBasket();pulseBasket();
 }
});
updateBasket();

const lifestylePhotos = new Set([
  'lights-vf-1', 'rear-light-vf-1', 'light-set-vf-1', 'saddle-bag', 'frame-bag',
  'top-tube-bag', 'bottle-vf-1', 'pocket-pump', 'gloves', 'mtb-shorts',
  'tubeless-kit', 'multi-tool-vf-1', 'bike-cleaner'
]);
const rideLabels = {road: 'Road', mountain: 'MTB', gravel: 'Gravel'};
const stockLabel = product => product.stock ? 'In stock' : 'Out of stock';
function basketButton(product) {
  return '<button type="button" data-add="' + esc(product.id) + '" aria-label="'+esc(product.stock?'Add '+product.name+' to basket':product.name+' unavailable')+'"' + (product.stock ? '' : ' disabled') + '>' +
    (product.stock ? '<span>Add to basket</span>'+basketIcon : 'Unavailable') + '</button>';
}
function card(product, featured = false) {
  const id = esc(product.id);
  const name = esc(product.name);
  const photoName = esc(product.photoModel || product.name);
  const photoClass = lifestylePhotos.has(product.id) ? 'product-photo is-lifestyle' : 'product-photo';
  const photo = product.photo ? '<button class="' + photoClass + '" type="button" data-photo="' + id +
    '" aria-label="View photo of ' + photoName + '"><img src="' + esc(product.photo) +
    '" alt="' + photoName + '" loading="lazy" decoding="async"><span class="photo-hint" aria-hidden="true">View image</span></button>' : '';
  const model = product.photoModel ? '<p class="model-note">Photo details available</p>' : '';
  return '<article class="product-card" id="' + id + '">' + photo +
    '<p class="product-brand">' + esc(brands[product.brand] || product.brand) + '</p>' +
    '<h3>' + name + '</h3>' + model +
    '<p class="product-price">' + money(product.price) + '</p>' +
    '<div class="product-actions"><button type="button" class="product-details-button" data-details="' +
    id + '" aria-label="View details for ' + name + '">View details</button>' +
    (featured ? '' : basketButton(product)) + '</div></article>';
}
if($('featured'))$('featured').innerHTML=['helmet-vf-1','lights-vf-1','tyres-vf-1','pedals-vf-2','gloves','bottle-vf-1','frame-bag','multi-tool-vf-1'].filter(id=>byId[id]).map(id=>card(byId[id],true)).join('');
// Shared search suggestions with keyboard navigation.
const globalSearch=$('global-search');
const searchForm=globalSearch.form;
const suggestions=$('search-suggestions');
const searchable=p=>[p.name,p.desc,p.fit,brands[p.brand],categories[p.type],p.type].filter(Boolean).join(' ').toLowerCase();
let searchMatches=[],activeSuggestion=-1,shopRender=null;
function closeSuggestions(){
 suggestions.hidden=true;globalSearch.setAttribute('aria-expanded','false');
 globalSearch.removeAttribute('aria-activedescendant');activeSuggestion=-1;
}
function setSuggestion(index){
 activeSuggestion=index;
 const rows=[...suggestions.children];
 rows.forEach((row,i)=>row.setAttribute('aria-selected',String(i===index)));
 if(index>=0){globalSearch.setAttribute('aria-activedescendant',rows[index].id);rows[index].scrollIntoView({block:'nearest'})}
 else globalSearch.removeAttribute('aria-activedescendant');
}
function showSuggestions(){
 const term=globalSearch.value.trim().toLowerCase();
 if(!term){closeSuggestions();return}
 const types=Object.values(categories).filter(name=>name.toLowerCase().includes(term)).map(name=>({name,kind:'Category'}));
 const products=catalogue.filter(p=>p.name.toLowerCase().includes(term)).sort((a,b)=>Number(b.name.toLowerCase().startsWith(term))-Number(a.name.toLowerCase().startsWith(term))).map(p=>({name:p.name,kind:'Product',photo:p.photo}));
 searchMatches=[...types,...products].slice(0,8);
 if(!searchMatches.length){closeSuggestions();return}
 suggestions.replaceChildren(...searchMatches.map((item,i)=>{
  const row=document.createElement('div');row.id='search-option-'+i;row.className='search-option';row.setAttribute('role','option');row.setAttribute('aria-selected','false');
  if(item.photo){const image=document.createElement('img');image.src=item.photo;image.alt='';row.append(image)}
  const text=document.createElement('span');text.textContent=item.name;row.append(text);
  const kind=document.createElement('small');kind.textContent=item.kind;row.append(kind);
  row.addEventListener('pointerdown',e=>e.preventDefault());row.addEventListener('click',()=>chooseSuggestion(i));return row;
 }));
 suggestions.hidden=false;globalSearch.setAttribute('aria-expanded','true');setSuggestion(-1);
}
function chooseSuggestion(i){
 if(!searchMatches[i])return;
 globalSearch.value=searchMatches[i].name;closeSuggestions();
 searchForm.requestSubmit();
}
globalSearch.addEventListener('input',()=>{showSuggestions();if(shopRender)shopRender()});
globalSearch.addEventListener('focus',showSuggestions);
globalSearch.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeSuggestions();return}
 if(suggestions.hidden)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const d=e.key==='ArrowDown'?1:-1;setSuggestion(activeSuggestion<0?(d===1?0:searchMatches.length-1):(activeSuggestion+d+searchMatches.length)%searchMatches.length)}
 if(e.key==='Enter'&&activeSuggestion>=0){e.preventDefault();chooseSuggestion(activeSuggestion)}
});
document.addEventListener('pointerdown',e=>{if(!searchForm.contains(e.target))closeSuggestions()});
searchForm.addEventListener('focusout',e=>{if(!searchForm.contains(e.relatedTarget))closeSuggestions()});
searchForm.addEventListener('submit',e=>{closeSuggestions();if(shopRender){e.preventDefault();shopRender()}});
if($('products')){
 const q=new URLSearchParams(location.search),f=$('filters'),price=$('price');
 const max=Math.ceil(Math.max(...catalogue.map(p=>p.price))/5)*5;
 price.max=max;price.defaultValue=max;price.value=max;
 const options=(el,items,label)=>{const prev=el.value;el.replaceChildren(new Option(label,''),...items.map(([v,n])=>new Option(n,v)));if([...el.options].some(o=>o.value===prev))el.value=prev};
 function dependent(){
  const cs=$('department').value?departments[$('department').value]:Object.keys(categories);
  options($('category'),cs.map(k=>[k,categories[k]]),'All product types');
  const found=catalogue.filter(p=>cs.includes(p.type)&&(!$('category').value||p.type===$('category').value));
  const keys=[...new Set(found.flatMap(p=>p.size.split(' ').filter(Boolean)))];
  options($('size'),keys.map(k=>[k,sizeNames[k]||k]),'Any size');
 }
 function render(){
  const val=id=>$(id).value,term=globalSearch.value.trim().toLowerCase();
  $('price-value').textContent=money(price.value);
  let rows=catalogue.filter(p=>(!term||searchable(p).includes(term))&&(!val('bike')||p.bike.split(' ').includes(val('bike')))&&(!val('department')||departments[val('department')].includes(p.type))&&(!val('category')||p.type===val('category'))&&(!val('size')||p.size.split(' ').includes(val('size')))&&(!val('brand')||p.brand===val('brand'))&&(!$('stock').checked||p.stock)&&p.price<=Number(price.value));
  rows.sort((a,b)=>val('sort')==='asc'?a.price-b.price:val('sort')==='desc'?b.price-a.price:a.name.localeCompare(b.name));
  $('count').textContent=rows.length+' products';
  $('products').innerHTML=rows.map(p=>card(p)).join('')||'<div class="empty-state"><h2>No matching gear</h2><p>Try another search or loosen your filters.</p><button type="button" data-clear-results>Clear search and filters</button></div>';
 }
 for(const id of ['bike','department','brand'])if(q.has(id)&&[...$(id).options].some(o=>o.value===q.get(id)))$(id).value=q.get(id);
 globalSearch.value=q.get('q')||'';dependent();
 if(q.has('category')&&[...$('category').options].some(o=>o.value===q.get('category')))$('category').value=q.get('category');
 dependent();f.addEventListener('input',e=>{if(['department','category'].includes(e.target.id))dependent();render()});
 f.addEventListener('reset',()=>setTimeout(()=>{dependent();$('sort').value='name';render()},0));
 $('products').addEventListener('click',e=>{if(e.target.closest('[data-clear-results]')){globalSearch.value='';f.reset();closeSuggestions();globalSearch.focus({preventScroll:true})}});
 $('sort').onchange=render;shopRender=render;render();
 if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
// Front-end enquiry demonstration. Never transmit or persist personal details.
if($('contact-form')){
 const form=$('contact-form'),preview=$('enquiry-preview'),status=$('status');
 const fields=['name','email','message'];
 fields.forEach(id=>$(id).addEventListener('input',()=>{
  $(id).setCustomValidity('');
  if(!preview.hidden){preview.hidden=true;status.textContent=''}
 }));
 form.addEventListener('submit',e=>{
  e.preventDefault();
  for(const id of fields){
   if(!$(id).value.trim()){$(id).setCustomValidity('Please enter a value.');$(id).reportValidity();return}
  }
  fields.forEach(id=>{$('preview-'+id).textContent=$(id).value.trim()});
  preview.hidden=false;
  status.textContent='Enquiry preview ready. Nothing has been sent.';
  $('enquiry-preview-heading').focus();
 });
 $('enquiry-edit').onclick=()=>{preview.hidden=true;status.textContent='';$('message').focus()};
 $('enquiry-clear').onclick=()=>{
  form.reset();fields.forEach(id=>{$(id).setCustomValidity('');$('preview-'+id).textContent=''});
  preview.hidden=true;status.textContent='Enquiry cleared.';$('name').focus();
 };
}
if($('featured')||$('products')){
 // Product information stays available without expanding every card in the grid.
 const details = document.createElement('dialog');
 details.id = 'product-details';
 details.setAttribute('aria-labelledby', 'product-details-title');
 details.innerHTML = '<div class="details-top"><h2 id="product-details-title"></h2>' +
   '<form method="dialog"><button type="submit" autofocus>Close</button></form></div>' +
   '<div class="details-content"></div>';
 document.body.append(details);
 const detailsContent = details.querySelector('.details-content');
 document.addEventListener('click', event => {
   const button = event.target.closest('button[data-details]');
   if (!button || details.open) return;
   const product = byId[button.dataset.details];
   if (!product) return;
   details.querySelector('h2').textContent = product.name;
   const photoNote = product.photoModel ? '<p class="model-note">Pictured: ' +
     esc(product.photoModel) + '.</p>' : '';
   const ridingTypes = product.bike.split(' ').map(type => rideLabels[type] || type).join(' / ');
   detailsContent.innerHTML = '<p class="product-price">' + money(product.price) + '</p>' +
     photoNote + '<p>' + esc(product.desc) + '</p><dl><dt>Compatibility and fit</dt><dd>' +
     esc(product.fit) + '</dd><dt>Riding types</dt><dd>' + esc(ridingTypes) + '</dd>' +
     '<dt>Availability</dt><dd>' + stockLabel(product) + '</dd></dl>' + basketButton(product);
   details.showModal();
 });

 const view=document.createElement('dialog');view.id='photo-view';view.setAttribute('aria-labelledby','photo-title');view.innerHTML='<div class="photo-controls"><button data-prev-photo>Previous</button><button data-close-photo>Close</button><button data-next-photo>Next</button></div><h2 id="photo-title"></h2><img alt=""><p class="model-note" id="photo-caption"></p>';document.body.append(view);
 let choices=[],index=0;
 function show(n){index=(n+choices.length)%choices.length;const p=byId[choices[index]];const image=view.querySelector('img');image.classList.remove('photo-changing');image.src=p.photo;void image.offsetWidth;image.classList.add('photo-changing');view.querySelector('img').alt=p.photoModel||p.name;$('photo-title').textContent=p.photoModel||p.name;$('photo-caption').textContent=(index+1)+' / '+choices.length}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(b){choices=[...document.querySelectorAll('[data-photo]')].map(b=>b.dataset.photo);show(choices.indexOf(b.dataset.photo));view.showModal()}});
 view.querySelector('[data-prev-photo]').onclick=()=>show(index-1);view.querySelector('[data-next-photo]').onclick=()=>show(index+1);view.querySelector('[data-close-photo]').onclick=()=>view.close();
 view.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1))}});
 view.addEventListener('click',e=>{if(e.target===view)view.close()});
}


// Brand animation: play on page entry or hover; keep a static fallback.
(function(){
 const video=document.getElementById('brand-motion'),still=document.getElementById('brand-still'),mark=document.querySelector('.wordmark');
 if(!video||!still||!mark)return;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
 let failed=false,sequence=0;
 function staticMark(){sequence++;video.pause();video.hidden=true;still.hidden=false}
 function playMark(){
  if(reduce.matches||failed)return;
  const run=++sequence;
  video.currentTime=0;
  video.play().catch(()=>{if(run===sequence)staticMark()});
 }
 video.addEventListener('playing',()=>{if(reduce.matches){staticMark();return}still.hidden=true;video.hidden=false});
 video.addEventListener('ended',staticMark);
 function unavailable(){failed=true;staticMark()}
 video.addEventListener('error',unavailable);
 video.querySelector('source').addEventListener('error',unavailable);
 mark.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')playMark()});
 mark.addEventListener('focus',()=>{if(mark.matches(':focus-visible'))playMark()});
 reduce.addEventListener('change',()=>{if(reduce.matches)staticMark();else playMark()});
 window.addEventListener('pageshow',e=>{if(e.persisted)playMark()});
 playMark();
})();


// Small, purposeful UI motion. All shopping features remain usable without motion.
(function(){
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 const header=document.querySelector('header');
 function updateHeader(){header.classList.toggle('is-scrolled',window.scrollY>8)}
 window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
 const current=location.pathname.split('/').pop()||'index.html';
 const active=[...document.querySelectorAll('#nav a')].find(a=>a.getAttribute('href')===current);
 if(active)active.setAttribute('aria-current','page');
 const drawer=$('basket'),open=$('basket-open'),close=$('basket-close');
 let closing=false;
 function finishClose(){if(!drawer.open)return;drawer.close();drawer.classList.remove('closing');closing=false;open.focus({preventScroll:true})}
 function closeDrawer(){
  if(!drawer.open||closing)return;
  if(reduced.matches){finishClose();return}
  closing=true;drawer.classList.add('closing');
  const done=e=>{if(e.target===drawer&&e.animationName==='drawer-out'){drawer.removeEventListener('animationend',done);finishClose()}};
  drawer.addEventListener('animationend',done);
  setTimeout(()=>{drawer.removeEventListener('animationend',done);if(closing)finishClose()},300);
 }
 open.onclick=()=>{if(!drawer.open){open.classList.remove('basket-opening');void open.offsetWidth;open.classList.add('basket-opening');drawer.classList.remove('closing');closing=false;drawer.showModal()}};
 close.onclick=closeDrawer;
 drawer.addEventListener('cancel',e=>{e.preventDefault();closeDrawer()});
 drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDrawer()}});
 const track=$('featured');
 if(track){
  const prev=$('featured-prev'),next=$('featured-next');
  function update(){prev.disabled=track.scrollLeft<3;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-3}
  function move(direction){const card=track.querySelector('article');if(!card)return;const gap=parseFloat(getComputedStyle(track).columnGap)||0;track.scrollBy({left:direction*(card.getBoundingClientRect().width+gap),behavior:reduced.matches?'instant':'smooth'})}
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);
  track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
  update();requestAnimationFrame(update);
 }
 if('IntersectionObserver' in window&&!reduced.matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{threshold:.06});
  document.querySelectorAll('main > .section:not(:has(#products)),main .tiles:not(#products):not(#featured) > article').forEach(el=>{
   if(el.getBoundingClientRect().top>innerHeight+30){el.classList.add('reveal-pending');observer.observe(el)}
  });
 }
})();

// Homepage editorial carousel: independent of product gallery and catalogue controls.
(function(){
 const root=document.querySelector('.hero-carousel');if(!root)return;
 const slides=[...root.querySelectorAll('.hero-photo')],dots=[...root.querySelectorAll('[data-hero-slide]')],pause=document.getElementById('hero-pause'),names=['Road','Mountain bike','Gravel'];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,timer=null,paused=reduced.matches,hovered=false,focused=false,visible=true;
 function show(n){index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.classList.toggle('is-active',i===index));dots.forEach((d,i)=>d.setAttribute('aria-pressed',String(i===index)));document.getElementById('hero-slide-name').textContent=names[index];document.getElementById('hero-slide-number').textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}
 function stop(){clearTimeout(timer);timer=null}
 function schedule(){stop();if(!paused&&!hovered&&!focused&&visible&&!document.hidden)timer=setTimeout(()=>{show(index+1);schedule()},6500)}
 function sync(){pause.textContent=paused?'\u25B6':'\u2161';pause.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');pause.title=paused?'Play slideshow':'Pause slideshow';schedule()}
 function navigate(n){show(n);schedule()}
 document.getElementById('hero-prev').onclick=()=>navigate(index-1);
 document.getElementById('hero-next').onclick=()=>navigate(index+1);
 dots.forEach((d,i)=>d.onclick=()=>navigate(i));
 pause.onclick=()=>{paused=!paused;sync()};
 root.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){hovered=true;schedule()}});
 root.addEventListener('pointerleave',()=>{hovered=false;schedule()});
 root.addEventListener('focusin',()=>{focused=true;schedule()});
 root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;schedule()}});
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{paused=reduced.matches;sync()});
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;schedule()},{threshold:.2}).observe(root);
 sync();
})();
