'use strict';
const products=window.BW_PRODUCTS, categories=window.BW_CATEGORIES;
const bagProducts=[...products,...(window.BW_LEGACY_GYM_PRODUCTS||[]),...(window.BW_ARCHIVED_PRODUCTS||[])];
const $=id=>document.getElementById(id);
const wingOptions=['Split wings — one per leg','Both wings — one leg'];
const wingOptionsFor=p=>p.wingOptions||wingOptions;
const state={collection:'heart-angel',category:'all',colour:'all',search:'',sort:'featured',bag:[]};
let currentProduct=null,selected={},view='Design preview',toastTimer;
const cardColours={};
try{const saved=JSON.parse(localStorage.getItem('bw-selection-v1')||'[]');if(Array.isArray(saved))state.bag=saved.map(x=>({...x,id:window.BW_PRODUCT_ALIASES?.[x.id]||x.id})).filter(x=>bagProducts.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99);}catch{}
const labelFor=id=>categories.find(c=>c[0]===id)?.[1]||id;
const colourLabel=c=>c==='White'?'Ivory White':c;
const collectionLabel=p=>p.collection==='heart-angel'?'Heart Angel':'Fallen Angel';
const formatPrice=p=>p.price!=null?'£'+p.price+' proposed'+(p.set?' / set':''):'Price TBC';
const launchLabel=p=>p.launch==='preorder'?'Available now · Pre-order interest':'Coming soon · February 2027';
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const genderClass=label=>/^unisex$/i.test(label)?'unisex':/^women/i.test(label)?'women':'men';
const genderMarkup=text=>String(text).split(/(\b(?:unisex|women(?:['’]s|s)?|men(?:['’]s|s)?)\b)/gi).map((part,i)=>i%2?'<strong class="gender-label gender-'+genderClass(part)+'">'+escape(part)+'</strong>':escape(part)).join('');
// Use the catalogue's approved fit, or an explicitly gendered product title; do not guess unspecified fits.
const fitFor=p=>p.fit||p.name.match(/^(Unisex|Women['’]s|Men['’]s)\b/i)?.[0]||'';
const fitMarkup=p=>fitFor(p)?genderMarkup(fitFor(p)):'';
function crop(p,rect=p.rect,asset=p.asset){if(!rect||!asset)return '<div class="pending-image"><span>Design preview coming soon</span></div>';const [x,y,w,h]=rect;return '<div class="crop" style="--ratio:'+w/h+';--iw:'+(window.BW_ASSET_WIDTHS?.[asset]||1536)/w*100+'%;--ix:'+(-x/w*100)+'%;--iy:'+(-y/h*100)+'%"><img loading="lazy" decoding="async" src="assets/'+asset+'.webp" alt="'+escape(p.name)+' design preview"></div>'}
function portraitFront(p,colour,neck='Round neck'){
 return crop(p,[colour==='White'?768:0,neck==='V-neck'?512:0,768,512],'invisible-fronts').replace(' design preview',' front view');
}
function portraitBack(p,colour){
 const v=p.colourViews?.[colour];return crop(p,v?.rect||p.rect,v?.asset||p.asset).replace(' design preview',' back view');
}
function portraitPair(p,colour,neck='Round neck'){
 return '<div class="portrait-duo">'+portraitFront(p,colour,neck)+portraitBack(p,colour)+'</div>';
}
function previewCrop(p,colour){if(p.sharedLine)return portraitPair(p,colour);const v=p.colourViews?.[colour];if(v)return crop(p,v.rect,v.asset);if(p.referenceColour&&colour!=='all'&&colour!==p.referenceColour)return crop(p)+'<span class="reference-colour">'+escape(p.referenceColour)+' reference · '+escape(colour)+' mock-up pending</span>';return crop(p)}
const MODEL_BOARDS=new Set(window.BW_VALID_MODEL_BOARDS||[]);
function colourFor(p){return p.colours.includes(state.colour)?state.colour:p.colours.includes(cardColours[p.id])?cardColours[p.id]:p.colours.includes(p.defaultColour)?p.defaultColour:p.colours[0]}
function productModel(p,colour=colourFor(p)){
 if(p.useArtworkOnly)return null;
 const extra=window.BW_PRODUCT_MODELS?.[p.id];
 if(extra&&extra.fullLength){const x=colour==='White'?768:0,y=extra.row*extra.height+(extra.offset||0);const h=extra.cropHeight||extra.height;const front=[x,y,384,h],back=[x+384,y,384,h];return {asset:extra.asset,rect:extra.frontOnly?front:[x,y,768,h],views:extra.frontOnly?{'On models':front}: {'On models':[x,y,768,h],'Model front':front,'Model back':back}};}
 if(!p.trackPair||!MODEL_BOARDS.has(p.asset))return null;
 const x=colour==='White'?768:0;
 return {asset:'model-'+p.asset,rect:[x,0,768,1024],views:{'On models':[x,0,768,1024],'Model front':[x,0,384,1024],'Model back':[x+384,0,384,1024]}};
}
function zipView(p){return p.asset==='high-collar'||p.asset==='high-love'}
function zipCrop(p,colour){const x=colour==='White'?768:0;return crop(p,[x,0,768,1024],'model-high-zipped').replace(' design preview',' fully zipped model views')}
function modelCrop(p,rect,colour=colourFor(p)){
 const m=productModel(p,colour), r=rect||m.rect;
 // The two-row model boards have broad empty gutters. Trim only the background
 // between the figures; retain safe head, extremity and footwear margins.
 if(p.category!=='swim'&&r[2]===768&&r[3]===512){
  const [x,y]=r,w=284,margin=50;
  return '<div class="model-duo" style="--ratio:'+2*w/r[3]+'">'+crop(p,[x+margin,y,w,r[3]],m.asset)+crop(p,[x+384+margin,y,w,r[3]],m.asset)+'</div>';
 }
 return crop(p,r,m.asset).replace(' design preview',' model styling preview');
}
function swatches(p,colour){return '<div class="swatches" role="group" aria-label="Choose '+escape(p.name)+' colour">'+p.colours.map(c=>'<button type="button" class="swatch '+c.toLowerCase()+'" data-card-colour="'+escape(c)+'" data-card-id="'+p.id+'" aria-label="'+escape(colourLabel(c))+'" title="'+escape(colourLabel(c))+'" aria-pressed="'+(c===colour)+'"></button>').join('')+'</div>'}
function cataloguePreview(p,colour=colourFor(p)){
 const m=productModel(p,colour);
 if(m)return modelCrop(p,undefined,colour);
 if(p.asset&&p.rect)return '<div class="design-art">'+previewCrop(p,colour)+'</div><span class="preview-note">Concept artwork</span>';
 return '<div class="pending-image"><span>Full-length preview<br>coming soon</span></div>';
}
function productCard(p){
 const colour=colourFor(p),m=productModel(p,colour);
 return '<article class="product-card" data-card="'+p.id+'"><button class="product-open" type="button" data-product="'+p.id+'" aria-label="View '+escape(p.name)+' in '+colourLabel(colour)+'"><div class="product-media'+(m?' model-media':' artwork-media')+'">'+cataloguePreview(p,colour)+'</div><div class="product-copy"><div class="product-category">'+escape(p.sharedLine?'Invisible Battles':collectionLabel(p))+(fitFor(p)?' / '+fitMarkup(p):'')+'</div><h3 class="product-name">'+genderMarkup(p.name)+'</h3><div class="product-price">'+formatPrice(p)+'</div><div class="product-launch '+(p.launch==='preorder'?'launch-first':'')+'">'+launchLabel(p)+'</div></div></button><div class="product-info"><span>'+colourLabel(colour)+' · '+p.colours.length+' colours</span>'+swatches(p,colour)+'</div></article>';
}
const displayFutureCategories=window.BW_FUTURE_CATEGORIES;
const futureIds=new Set(displayFutureCategories.map(([id])=>id));
const activeCategories=categories.filter(([id])=>!futureIds.has(id));
function futureSections(cat='all'){
 return '<div class="future-list">'+displayFutureCategories.filter(([id])=>cat==='all'||id===cat).map(([id,label])=>'<details class="future-range"><summary>'+escape(label)+'<span>Coming soon</span></summary><p>Coming soon. Details will be announced when the range is ready.</p></details>').join('')+'</div>';
}
function productSections(list){
 return activeCategories.filter(([id])=>id!=='all'&&list.some(p=>p.category===id)).map(([id,label])=>{
  const found=list.filter(p=>p.category===id);
  const release=['gym','tracksuits','characters','kids'].includes(id);
  return '<section class="product-section"><div class="category-banner'+(release?' release-banner':'')+'"><h3>'+escape(label)+'</h3><span>'+(release?'Pre-order interest':'Coming soon · February 2027')+'</span></div><div class="category-grid">'+found.map(productCard).join('')+'</div></section>';
 }).join('');
}
function render(){
 const q=state.search.trim().toLowerCase();
 let list=products.filter(p=>p.collection===state.collection&&(state.category==='all'?p.category!=='accessories':p.category===state.category)&&(state.colour==='all'||p.colours.includes(state.colour))&&(!q||[p.name,p.description,p.fit,labelFor(p.category),...p.colours].join(' ').toLowerCase().includes(q)));
 if(state.sort!=='featured')list.sort((a,b)=>a.name.localeCompare(b.name)*(state.sort==='az'?1:-1));
 $('category-tabs').innerHTML=activeCategories.map(([id,name])=>'<button type="button" data-category="'+id+'" aria-pressed="'+(state.category===id)+'">'+escape(name)+'</button>').join('');
 $('result-count').textContent=list.length+' design'+(list.length===1?'':'s');
 $('clear-filters').hidden=state.category==='all'&&state.colour==='all'&&!q&&state.sort==='featured';
 $('empty').hidden=list.length!==0||futureIds.has(state.category);
 const all=state.category==='all'&&!q&&state.colour==='all';
 $('products').innerHTML=productSections(list)+(all?'<a class="accessories-link" href="#shop/'+state.collection+'/accessories"><div><strong>Explore accessories</strong><span>Hats, wristbands, sweatbands &amp; socks</span></div><strong>↗</strong></a>':'')+(all||futureIds.has(state.category)?futureSections(state.category):'');
}
const COLLECTIONS={
 'heart-angel':{title:'Heart Angel',description:'Two contrasting wings united in a heart.'},
 'fallen-angel':{title:'Fallen Angel',description:'The original separate angel and devil wings.'}
};
function showRoute(){
 const hash=location.hash.slice(1),parts=hash.split('/'),shop=parts[0]==='shop',gallery=parts[0]==='lookbook',about=parts[0]==='story',movement=parts[0]==='movement'||parts[0]==='preorder',launchInfo=parts[0]==='launch-info';
 const next=shop&&COLLECTIONS[parts[1]]?parts[1]:shop&&parts[1]==='all'?'heart-angel':state.collection;
 const cat=shop&&categories.some(([id])=>id===parts[2])?parts[2]:'all';
 if(shop&&(state.collection!==next||state.category!==cat)){
  state.collection=next;state.category=cat;state.search='';state.colour='all';state.sort='featured';$('search').value='';$('colour-filter').value='all';$('sort').value='featured';
 }
 $('home-view').hidden=shop||gallery||movement||launchInfo;
 $('shop').hidden=!shop;$('lookbook').hidden=!gallery;$('wing-placement').hidden=!gallery;$('story').hidden=shop||gallery||movement||launchInfo;$('movement').hidden=!movement;$('launch-info').hidden=!launchInfo;$('prelaunch').hidden=true;
 if(gallery)document.querySelectorAll('[data-gallery-src]').forEach(img=>{img.src=img.dataset.gallerySrc;delete img.dataset.gallerySrc});
 $('shop-title').textContent=COLLECTIONS[state.collection].title+(state.category==='accessories'?' accessories':'');
 $('shop-description').textContent=COLLECTIONS[state.collection].description;
 const other=state.collection==='heart-angel'?'fallen-angel':'heart-angel';
 $('collection-switch').innerHTML='<a class="cross-collection" href="#shop/'+other+(state.category==='accessories'?'/accessories':'')+'"><div class="cross-preview"><img loading="lazy" decoding="async" src="assets/'+(other==='heart-angel'?'model-track-love':'model-tracksuits')+'.webp" alt=""></div><div><strong>Shop '+COLLECTIONS[other].title+'</strong><small>'+COLLECTIONS[other].description+'</small></div><span class="cross-arrow">↗</span></a>';
 if(shop)render();else $('products').innerHTML='';
 if(about)requestAnimationFrame(()=>$('story').scrollIntoView({behavior:'auto'}));else window.scrollTo({top:0,behavior:'auto'});
}
function goShop(collection=state.collection,id='all'){
 if(!COLLECTIONS[collection])collection='heart-angel';
 if(!categories.some(c=>c[0]===id))id='all';
 const target='#shop/'+collection+(id!=='all'?'/'+id:'');
 if(location.hash===target){render();window.scrollTo({top:0,behavior:'auto'})}else location.hash=target;
}
function category(id,scroll=false){
 if(!categories.some(c=>c[0]===id))return;
 goShop(state.collection,id);
}
window.addEventListener('hashchange',showRoute);

function modelAsset(p){
 if(p.id.startsWith('high-collar-')||p.id.startsWith('crop-jumper-')||p.id.startsWith('crop-track-'))return '';
 if(p.id.startsWith('track-')&&p.wingDesign==='Original Wings')return 'lookbook-street';
 if(p.trackPair)return '';
 if(p.character)return 'lookbook-characters';
 if(p.id.startsWith('sig-'))return 'lookbook-inclusive-wings';
 return ({denim:'lookbook-denim',signature:'lookbook-inclusive-wings',gym:'lookbook-gym',characters:'lookbook-characters',swim:'lookbook-swim',sleepwear:'lookbook-sleep'})[p.category]||'';
}
function detailMedia(p){
 if(p.trouserViews&&(p.trouserFullSet||selected.wingLayout===wingOptionsFor(p)[1]||['Wing placement','Trouser front','Trouser back'].includes(view))){
  const choice=selected.wingLayout||wingOptionsFor(p)[0],cv=p.trouserViews[choice]?.[selected.colour]||p.trouserViews[wingOptionsFor(p)[0]]?.[selected.colour];
  if(cv){
   const tabs=p.trouserFullSet?['Design preview','Front','Back']:(choice===wingOptionsFor(p)[1]?['Wing placement','Trouser front','Trouser back']:['On models','Design preview','Wing placement','Trouser front','Trouser back']);
   if(!tabs.includes(view))view=p.trouserFullSet?'Design preview':'Wing placement';
   const r=cv.views[view==='Trouser front'?'Front':view==='Trouser back'?'Back':view]||cv.rect;
   $('detail-media').innerHTML='<div class="detail-picture">'+crop(p,r,cv.asset)+'</div><p class="detail-preview-label">'+escape(choice)+' · '+(p.trouserFullSet?'Complete set concept':'Trouser design concept')+' · subject to sampling</p><div class="detail-tabs" aria-label="Image views">'+tabs.map(v=>'<button type="button" data-view="'+escape(v)+'" aria-pressed="'+(v===view)+'">'+escape(v)+'</button>').join('')+'</div>';
   return;
  }
 }
 if(p.sharedLine){
  const tabs=['Design preview','Front artwork','Back artwork'];
  if(!tabs.includes(view))view=tabs[0];
  const photo=view==='Front artwork'?portraitFront(p,selected.colour,selected.neck):view==='Back artwork'?portraitBack(p,selected.colour):portraitPair(p,selected.colour,selected.neck);
  $('detail-media').innerHTML='<div class="detail-picture">'+photo+'</div><p class="detail-preview-label">Small BW script on the front · original portrait back print · design concept</p><div class="detail-tabs" aria-label="Image views">'+tabs.map(v=>'<button type="button" data-view="'+escape(v)+'" aria-pressed="'+(v===view)+'">'+escape(v)+'</button>').join('')+'</div>';
  return;
 }
 if(p.planned&&!p.asset&&!productModel(p,selected.colour)){$('detail-media').innerHTML='<div class="detail-picture pending-image"><span>Collection-specific full-length preview coming soon</span></div><p class="detail-preview-label">No substitute artwork shown.</p>';return;}
 if(p.planned&&productModel(p,selected.colour)){const m=productModel(p,selected.colour);const tabs=[...Object.keys(m.views),...(p.wingChoice?['Wing placement']:[])];if(!tabs.includes(view))view=tabs[0];const layout=view==='Wing placement';$('detail-media').innerHTML='<div class="detail-picture">'+(layout?'<img class="model-picture" src="assets/wing-layout.webp" alt="Side-seam wing placement options">':modelCrop(p,m.views[view],selected.colour))+'</div><p class="detail-preview-label">'+(layout?'Outer side-seam placement on the leggings · concept guide':p.set?'Complete two-piece set · full-length concept preview · subject to sampling':'Full-length concept preview · subject to sampling')+'</p><div class="detail-tabs" aria-label="Image views">'+tabs.map(v=>'<button type="button" data-view="'+escape(v)+'" aria-pressed="'+(v===view)+'">'+escape(v)+'</button>').join('')+'</div>';return;}
 const cv=p.colourViews?.[selected.colour], views=cv?.views||p.views||{};
 let r=cv?.rect||p.rect,a=cv?.asset||p.asset;
 const matchedModel=productModel(p,selected.colour);
 const pending=!matchedModel&&p.referenceColour&&selected.colour!==p.referenceColour;
 if(!cv&&p.character&&view==='Front – black')r=[19,215,322,331];
 else if(!cv&&p.character&&view==='Front – white')r=[31,582,316,367];
 else if(view==='Full collection')r=[0,0,1536,1024];
 else if(views[view])r=views[view];
 const model=null,tabs=pending?['Design preview']:[...(matchedModel?Object.keys(matchedModel.views):[]),...(zipView(p)?['Fully zipped']:[]),'Design preview',...Object.keys(views),...(model?['On models']:[]),...(p.wingChoice?['Wing placement']:[]),...(p.character&&!cv?['Front – black','Front – white']:[]),...(p.fullCollection===false||['grey-secondary','grey-gym','outdoor'].includes(a)?[]:['Full collection'])];
 $('detail-media').innerHTML='<div class="detail-picture">'+(pending?crop(p):view==='Fully zipped'&&zipView(p)?zipCrop(p,selected.colour):matchedModel&&matchedModel.views[view]?modelCrop(p,matchedModel.views[view],selected.colour):view==='Wing placement'&&p.wingChoice?'<img class="model-picture" src="assets/wing-layout.webp" alt="Side-seam placement: split wings on opposite outer sides or both wings together on one side">':view==='On models'&&model?'<img class="model-picture" src="assets/'+model+'.webp" alt="Styled BW lookbook fashion concept">':crop(p,r,a))+'</div><div class="detail-preview-label">'+(pending?escape(p.referenceColour)+' reference shown · '+escape(selected.colour)+' mock-up pending (colour preference only)':view==='Fully zipped'?'Hood up, collar fully zipped · front and side views shared by both wing designs':view==='Wing placement'?'Outer SIDE-SEAM placement (profile views) · not front or back leg panels':matchedModel&&matchedModel.views[view]?(p.character?'Model fit preview · original character back print is shown under Design preview':'Model styling preview · smaller BW emblem; flat artwork is the design reference'):view==='On models'?'AI styling study · the flat design is authoritative'+(p.category==='gym'?' · One-leg placement study shown':''):matchedModel?(p.referenceColour&&selected.colour!==p.referenceColour?'Original '+p.referenceColour+' artwork reference · selected '+selected.colour+' shown on models':'Wing and garment artwork reference · updated fit and smaller front logo shown on models'):'Front/back product illustration · design reference')+(selected.colour==='Grey'&&!cv&&p.colours.length>1?' · Grey-specific image pending':'')+'</div><div class="detail-tabs" aria-label="Image views">'+tabs.map(v=>'<button type="button" data-view="'+escape(v)+'" aria-pressed="'+(v===view)+'">'+escape(v)+'</button>').join('')+'</div>';
}
function group(label,key,values){return '<div><span class="variant-label">'+label+': <strong>'+escape(key==='colour'?colourLabel(selected[key]):selected[key]||'Select')+'</strong></span><div class="variant-group" role="group" aria-label="'+label+'">'+values.map(v=>'<button class="variant-button" type="button" data-variant="'+key+'" data-value="'+escape(v)+'" aria-pressed="'+(v===selected[key])+'">'+escape(key==='colour'?colourLabel(v):v)+'</button>').join('')+'</div></div>'}
function detailContent(p){
 const care=p.category==='accessories'?'Material and care instructions will follow final supplier confirmation.':p.id.includes('cargo')?'Proposed technical stretch nylon/elastane, embroidered artwork.':'Proposed premium '+(p.id.includes('tee')||p.name.toLowerCase().includes('t-shirt')?'printed artwork with an embroidered logo':'embroidered artwork and BW script monogram')+'. Fabric composition, wash instructions and artwork durability will be confirmed after sampling.';
 $('detail-content').innerHTML='<div class="detail-content"><div class="eyebrow"><span></span> '+escape(collectionLabel(p))+' / '+genderMarkup(labelFor(p.category))+(fitFor(p)?' / '+fitMarkup(p):'')+'</div><h2>'+genderMarkup(p.name)+'</h2><p class="status '+(p.launch==='preorder'?'launch-first':'')+'">'+launchLabel(p)+'</p><p class="detail-price">'+formatPrice(p)+'</p><p class="detail-description">'+genderMarkup(p.description)+'</p>'+group('Colour','colour',p.colours)+(p.set?group('Top size preference','topSize',p.sizes)+group('Bottom size preference','bottomSize',p.sizes):group('Size preference','size',p.sizes))+(p.neck?group('Neckline','neck',p.neck):'')+(p.wingChoice?group(p.trouserViews?'Trouser design':'Wing placement','wingLayout',wingOptionsFor(p)):'')+'<label class="quantity-label">'+(p.set?'Set quantity':'Quantity')+' <input id="product-quantity" type="number" min="1" max="99" value="'+(selected.qty||1)+'"></label><button class="button light" id="save-product">'+(p.launch==='preorder'?'Save pre-order interest':'Save to wishlist')+'</button><p class="fine-print">No payment is taken and no order or reservation is placed. Prices are provisional; February 2027 is a target, not a guaranteed delivery date.</p><div class="detail-guides"><details><summary>Size guide</summary><p>Size preference only. Manufacturer-confirmed UK/EU/US conversions and centimetre/inch measurements (chest/bust, waist, hips and inseam where applicable), model measurements and fit guidance will be published before checkout.</p></details><details><summary>Fabric &amp; care</summary><p>'+escape(care)+'</p></details><details><summary>Delivery &amp; returns</summary><p>Delivery dates, charges and returns terms will be confirmed before paid pre-orders open.</p><a href="#launch-info" data-close="product-dialog">Launch information</a></details></div></div>';
}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;currentProduct=p;selected={qty:1,colour:colourFor(p),size:p.sizes.length===1?p.sizes[0]:'',neck:p.neck?p.neck[0]:'',accent:p.custom?'Signature red':'',wingLayout:p.wingChoice?wingOptionsFor(p)[0]:''};view=productModel(p,selected.colour)?'On models':'Design preview';detailMedia(p);detailContent(p);$('product-dialog').showModal();}
function showToast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2400)}
function saveBag(){try{localStorage.setItem('bw-selection-v1',JSON.stringify(state.bag))}catch{}$('bag-count').textContent=state.bag.reduce((n,x)=>n+x.qty,0);renderBag()}
function add(){if(currentProduct.set?(!selected.topSize||!selected.bottomSize):!selected.size){showToast(currentProduct.set?'Choose a top size and bottom size first.':'Choose a size preference first.');return;}const item={id:currentProduct.id,...selected,qty:Math.max(1,Math.min(99,Math.floor(Number(selected.qty))||1))},key=JSON.stringify([item.id,item.colour,item.size,item.topSize||'',item.bottomSize||'',item.neck,item.accent,item.wingLayout]);const existing=state.bag.find(x=>JSON.stringify([x.id,x.colour,x.size,x.topSize||'',x.bottomSize||'',x.neck,x.accent,x.wingLayout||(currentProduct.wingChoice?wingOptionsFor(currentProduct)[0]:'')])===key);if(existing)existing.qty=Math.min(99,existing.qty+item.qty);else state.bag.push(item);saveBag();$('product-dialog').close();showToast('Your selection is saved in this browser');}
const bagSizes=(p,x)=>p.set?['Top: '+(x.topSize||'Not selected'),'Bottom: '+(x.bottomSize||'Not selected')]:[x.size];
function bagPreview(p,x){const alt=p.trouserViews?.[x.wingLayout]?.[x.colour];if(alt&&(p.trouserFullSet||x.wingLayout===wingOptionsFor(p)[1]))return crop(p,alt.rect,alt.asset);return productModel(p,x.colour)?modelCrop(p,undefined,x.colour):previewCrop(p,x.colour);}
function renderBag(){if(!state.bag.length){$('bag-items').innerHTML='<div class="empty"><h3>Your bag is empty</h3><p>Choose a design to save it here.</p></div>';$('download-selection').disabled=true;return;}$('download-selection').disabled=false;$('bag-items').innerHTML=state.bag.map((x,i)=>{const p=bagProducts.find(y=>y.id===x.id);return '<div class="bag-row"><div class="bag-media">'+bagPreview(p,x)+'</div><div><h3>'+genderMarkup(p.name)+'</h3><p>'+(fitFor(p)?fitMarkup(p)+' · ':'')+escape([colourLabel(x.colour),...bagSizes(p,x),x.neck,x.accent,x.wingLayout||(p.wingChoice?wingOptionsFor(p)[0]:'')].filter(Boolean).join(' · '))+'</p>'+(p.archived?'<p class="fine-print">Archived preference — this item is not in the current release.</p>':'')+'<div class="qty"><button data-qty="-1" data-index="'+i+'" aria-label="Decrease quantity">−</button><span>'+x.qty+'</span><button data-qty="1" data-index="'+i+'" aria-label="Increase quantity">+</button></div></div><button class="remove-button" data-remove="'+i+'" aria-label="Remove '+escape(p.name)+'">×</button></div>'}).join('');}
function openBag(){renderBag();$('bag-dialog').showModal();}
function download(){if(!state.bag.length)return;const lines=['BW | BATTLES WITHIN — Saved selection','Concept preview only. Not an order, quote or reservation.','',...state.bag.map(x=>{const p=bagProducts.find(y=>y.id===x.id);return x.qty+' × '+p.name+(p.archived?' (archived preference; not currently available)':'')+' | '+[x.colour,...bagSizes(p,x),x.neck,x.accent,x.wingLayout||(p.wingChoice?wingOptionsFor(p)[0]:'')].filter(Boolean).join(' | ')}),'','Final prices, sizing and availability are pending.'];const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain'}));a.download='BW-saved-selection.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}
document.addEventListener('click',e=>{let b=e.target.closest('button,a');if(!b)return;if(b.dataset.nav){e.preventDefault();category(b.dataset.nav,true);}if(b.dataset.category)category(b.dataset.category);if(b.dataset.cardColour){const p=products.find(x=>x.id===b.dataset.cardId);if(p){if(state.colour!=='all'&&state.colour!==b.dataset.cardColour){state.colour='all';$('colour-filter').value='all';}cardColours[p.id]=b.dataset.cardColour;render();const replacement=document.querySelector('[data-card-id="'+p.id+'"][data-card-colour="'+b.dataset.cardColour+'"]');if(replacement)replacement.focus();}}if(b.dataset.product)openProduct(b.dataset.product);if(b.dataset.lookbook){$('lookbook-photo').src='assets/'+b.dataset.lookbook+'.webp';$('lookbook-photo').alt=b.querySelector('img')?.alt||'BW fashion concept';$('lookbook-dialog').showModal();}if(b.dataset.close)$(b.dataset.close).close();if(b.dataset.view){view=b.dataset.view;detailMedia(currentProduct);}if(b.dataset.variant){selected.qty=$('product-quantity')?.value||1;selected[b.dataset.variant]=b.dataset.value;detailContent(currentProduct);if(b.dataset.variant==='neck'&&currentProduct.sharedLine)detailMedia(currentProduct);if(b.dataset.variant==='wingLayout'){view=currentProduct.trouserFullSet?'Design preview':currentProduct.referenceColour&&selected.colour!==currentProduct.referenceColour?'Design preview':'Wing placement';detailMedia(currentProduct);}if(b.dataset.variant==='colour'){cardColours[currentProduct.id]=selected.colour;render();view=currentProduct.trouserViews&&!currentProduct.trouserFullSet&&selected.wingLayout===wingOptionsFor(currentProduct)[1]?'Wing placement':productModel(currentProduct,selected.colour)?'On models':'Design preview';const match=Object.keys(currentProduct.views||{}).find(v=>v.startsWith(b.dataset.value));if(match&&!productModel(currentProduct,selected.colour)&&!currentProduct.colourViews?.[b.dataset.value])view=match;detailMedia(currentProduct);}}if(b.id==='save-product'){selected.qty=$('product-quantity')?.value||1;add();}if(['bag-button','footer-bag','open-bag-footer','movement-bag'].includes(b.id))openBag();if(b.id==='download-selection')download();if(b.dataset.remove!==undefined){state.bag.splice(Number(b.dataset.remove),1);saveBag();}if(b.dataset.qty){const i=Number(b.dataset.index);if(state.bag[i]){state.bag[i].qty+=Number(b.dataset.qty);if(state.bag[i].qty<=0)state.bag.splice(i,1);else state.bag[i].qty=Math.min(99,state.bag[i].qty);saveBag()}}});
$('search').addEventListener('input',e=>{state.search=e.target.value;render()});$('colour-filter').addEventListener('change',e=>{state.colour=e.target.value;render()});$('sort').addEventListener('change',e=>{state.sort=e.target.value;render()});$('search-button').addEventListener('click',()=>{if($('shop').hidden)goShop(state.collection);setTimeout(()=>$('search').focus(),30)});$('clear-filters').addEventListener('click',()=>{state.sort='featured';state.search='';state.colour='all';$('sort').value='featured';$('search').value='';$('colour-filter').value='all';category('all')});document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));$('year').textContent=new Date().getFullYear();showRoute();saveBag();


