'use strict';
const products=window.BW_PRODUCTS, categories=window.BW_CATEGORIES;
const $=id=>document.getElementById(id);
const wingOptions=['Split wings — one per leg','Both wings — one leg'];
const state={category:'all',colour:'all',search:'',sort:'featured',bag:[]};
let currentProduct=null,selected={},view='Design preview',toastTimer;
try{const saved=JSON.parse(localStorage.getItem('bw-selection-v1')||'[]');if(Array.isArray(saved))state.bag=saved.filter(x=>products.some(p=>p.id===x.id)&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99);}catch{}
const labelFor=id=>categories.find(c=>c[0]===id)?.[1]||id;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function crop(p,rect=p.rect,asset=p.asset){const [x,y,w,h]=rect;return '<div class="crop" style="--ratio:'+w/h+';--iw:'+1536/w*100+'%;--ix:'+(-x/w*100)+'%;--iy:'+(-y/h*100)+'%"><img decoding="async" src="assets/'+asset+'.webp" alt="'+escape(p.name)+' design preview"></div>'}
function previewCrop(p,colour){const v=p.colourViews?.[colour];if(v)return crop(p,v.rect,v.asset);if(p.referenceColour&&colour!=='all'&&colour!==p.referenceColour)return crop(p)+'<span class="reference-colour">'+escape(p.referenceColour)+' reference · '+escape(colour)+' mock-up pending</span>';return crop(p)}
const MODEL_BOARDS=new Set(window.BW_VALID_MODEL_BOARDS||[]);
function productModel(p){
 if(!p.trackPair||!MODEL_BOARDS.has(p.asset))return null;
 const x=p.colours[0]==='White'?768:0;
 return {asset:'model-'+p.asset,rect:[x,0,768,1024],views:{'On models':[x,0,768,1024],'Model front':[x,0,384,1024],'Model back':[x+384,0,384,1024]}};
}
function zipView(p){return p.asset==='high-collar'||p.asset==='high-love'}
function zipCrop(p){const x=p.colours[0]==='White'?768:0;return crop(p,[x,0,768,1024],'model-high-zipped').replace(' design preview',' fully zipped model views')}
function modelCrop(p,rect){
 const m=productModel(p);return crop(p,rect||m.rect,m.asset).replace(' design preview',' model styling preview');
}
function swatches(p){return '<span class="swatches" aria-label="'+escape(p.colours.join(', '))+'">'+p.colours.map(c=>'<span class="swatch '+c.toLowerCase()+'" title="'+c+'"></span>').join('')+'</span>'}
function productCard(p){
 const m=productModel(p);
 return '<article class="product-card"><button class="product-open" type="button" data-product="'+p.id+'" aria-label="View '+escape(p.name)+'"><div class="product-media'+(m?' model-media':'')+'">'+(m?modelCrop(p):previewCrop(p,state.colour))+'</div><div class="product-copy"><div class="product-category">'+escape(labelFor(p.category))+(p.fit?' / '+escape(p.fit):'')+'</div><h3 class="product-name">'+escape(p.name)+'</h3><div class="product-info"><span>'+ (['tracksuits','gym'].includes(p.category)?'Launch collection':'February 2027') +'</span>'+swatches(p)+'</div></div></button></article>';
}
function render(){
 const q=state.search.trim().toLowerCase();let list=products.filter(p=>(state.category==='all'||p.category===state.category)&&(state.colour==='all'||p.colours.includes(state.colour))&&(!q||[p.name,p.description,p.fit,labelFor(p.category),...p.colours].join(' ').toLowerCase().includes(q)));
 if(state.sort!=='featured')list.sort((a,b)=>a.name.localeCompare(b.name)*(state.sort==='az'?1:-1));
 $('category-tabs').innerHTML=categories.map(([id,name])=>'<button type="button" data-category="'+id+'" aria-pressed="'+(state.category===id)+'">'+escape(name)+'</button>').join('');
 $('result-count').textContent=list.length+' design'+(list.length===1?'':'s');
 $('clear-filters').hidden=state.category==='all'&&state.colour==='all'&&!q&&state.sort==='featured';$('empty').hidden=list.length!==0;
 const pairs=new Set();
 $('products').innerHTML=list.map(p=>{
   if(!p.trackPair)return productCard(p);
   if(pairs.has(p.trackPair))return '';
   pairs.add(p.trackPair);
   const matched=list.filter(x=>x.trackPair===p.trackPair).sort((a,b)=>(a.wingDesign==='Love Wings')-(b.wingDesign==='Love Wings'));
   return '<div class="track-pair">'+matched.map(productCard).join('')+'</div>';
 }).join('');
}
function category(id,scroll=false){if(!categories.some(c=>c[0]===id))return;state.category=id;state.search='';$('search').value='';state.colour='all';$('colour-filter').value='all';render();if(scroll)$('shop').scrollIntoView({behavior:'smooth'});}
function modelAsset(p){
 if(p.id.startsWith('high-collar-')||p.id.startsWith('crop-jumper-')||p.id.startsWith('crop-track-'))return '';
 if(p.id.startsWith('track-')&&p.wingDesign==='Original Wings')return 'lookbook-street';
 if(p.trackPair)return '';
 if(p.character)return 'lookbook-characters';
 if(p.id.startsWith('sig-'))return 'lookbook-inclusive';
 return ({denim:'lookbook-denim',signature:'lookbook-inclusive',gym:'lookbook-gym',characters:'lookbook-characters',swim:'lookbook-swim',sleepwear:'lookbook-sleep'})[p.category]||'';
}
function detailMedia(p){
 const cv=p.colourViews?.[selected.colour], views=cv?.views||p.views||{};
 let r=cv?.rect||p.rect,a=cv?.asset||p.asset;
 const pending=p.referenceColour&&selected.colour!==p.referenceColour;
 if(!cv&&p.character&&view==='Front – black')r=[19,215,322,331];
 else if(!cv&&p.character&&view==='Front – white')r=[31,582,316,367];
 else if(view==='Full collection')r=[0,0,1536,1024];
 else if(views[view])r=views[view];
 const matchedModel=productModel(p),model=matchedModel?null:modelAsset(p),tabs=pending?['Design preview']:[...(matchedModel?Object.keys(matchedModel.views):[]),...(zipView(p)?['Fully zipped']:[]),'Design preview',...Object.keys(views),...(model?['On models']:[]),...(p.wingChoice?['Wing placement']:[]),...(p.character&&!cv?['Front – black','Front – white']:[]),...(p.fullCollection===false||['grey-secondary','grey-gym','outdoor'].includes(a)?[]:['Full collection'])];
 $('detail-media').innerHTML='<div class="detail-picture">'+(pending?crop(p):view==='Fully zipped'&&zipView(p)?zipCrop(p):matchedModel&&matchedModel.views[view]?modelCrop(p,matchedModel.views[view]):view==='Wing placement'&&p.wingChoice?'<img class="model-picture" src="assets/wing-layout.webp" alt="Side-seam placement: split wings on opposite outer sides or both wings together on one side">':view==='On models'&&model?'<img class="model-picture" src="assets/'+model+'.webp" alt="Styled BW lookbook fashion concept">':crop(p,r,a))+'</div><div class="detail-preview-label">'+(pending?escape(p.referenceColour)+' reference shown · '+escape(selected.colour)+' mock-up pending (colour preference only)':view==='Fully zipped'?'Hood up, collar fully zipped · front and side views shared by both wing designs':view==='Wing placement'?'Outer SIDE-SEAM placement (profile views) · not front or back leg panels':matchedModel&&matchedModel.views[view]?'Model styling preview · smaller BW emblem; flat artwork is the design reference':view==='On models'?'AI styling study · the flat design is authoritative'+(p.category==='gym'?' · One-leg placement study shown':''):matchedModel?'Wing and garment artwork reference · updated fit and smaller front logo shown on models':'Front/back product illustration · design reference')+(selected.colour==='Grey'&&!cv&&p.colours.length>1?' · Grey-specific image pending':'')+'</div><div class="detail-tabs" aria-label="Image views">'+tabs.map(v=>'<button type="button" data-view="'+escape(v)+'" aria-pressed="'+(v===view)+'">'+escape(v)+'</button>').join('')+'</div>';
}
function group(label,key,values){return '<div><span class="variant-label">'+label+': <strong>'+escape(selected[key]||'Select')+'</strong></span><div class="variant-group" role="group" aria-label="'+label+'">'+values.map(v=>'<button class="variant-button" type="button" data-variant="'+key+'" data-value="'+escape(v)+'" aria-pressed="'+(v===selected[key])+'">'+escape(v)+'</button>').join('')+'</div></div>'}
function detailContent(p){$('detail-content').innerHTML='<div class="detail-content"><div class="eyebrow"><span></span> '+escape(labelFor(p.category))+(p.fit?' / '+escape(p.fit):'')+'</div><h2>'+escape(p.name)+'</h2><p class="status">'+(['tracksuits','gym'].includes(p.category)?'Launch collection':'February 2027 · Pre-order interest')+' · Pricing to be confirmed</p><p class="detail-description">'+escape(p.description)+'</p>'+group('Colour','colour',p.colours)+group('Size preference','size',p.sizes)+(p.neck?group('Neckline','neck',p.neck):'')+(p.wingChoice?group('Wing placement','wingLayout',wingOptions):'')+(p.custom?group('Accent request','accent',['Signature red']):'')+'<button class="button light" id="save-product">Add to saved bag</button><p class="fine-print">Size is a preference only; final measurements and availability will be published after sampling. Selected colours or necklines may differ from the concept image.</p><ul class="spec-lines"><li>Black and white are the core fabric colours, with signature crimson graphics. Denim jackets are black or white.</li><li>No payment is taken and no order is placed.</li>'+ (p.custom?'<li>Other accents are a made-to-order request, subject to supplier confirmation.</li>':'')+'</ul></div>';}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;currentProduct=p;selected={colour:p.colours.includes(state.colour)?state.colour:p.colours[0],size:p.sizes.length===1?p.sizes[0]:'',neck:p.neck?p.neck[0]:'',accent:p.custom?'Signature red':'',wingLayout:p.wingChoice?wingOptions[0]:''};view=productModel(p)?'On models':'Design preview';detailMedia(p);detailContent(p);$('product-dialog').showModal();}
function showToast(message){$('toast').textContent=message;$('toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('visible'),2400)}
function saveBag(){try{localStorage.setItem('bw-selection-v1',JSON.stringify(state.bag))}catch{}$('bag-count').textContent=state.bag.reduce((n,x)=>n+x.qty,0);renderBag()}
function add(){if(!selected.size){showToast('Choose a size preference first.');return;}const item={id:currentProduct.id,...selected,qty:1},key=JSON.stringify([item.id,item.colour,item.size,item.neck,item.accent,item.wingLayout]);const existing=state.bag.find(x=>JSON.stringify([x.id,x.colour,x.size,x.neck,x.accent,x.wingLayout||(currentProduct.wingChoice?wingOptions[0]:'')])===key);if(existing)existing.qty=Math.min(99,existing.qty+1);else state.bag.push(item);saveBag();$('product-dialog').close();showToast('Design saved to your bag');}
function renderBag(){if(!state.bag.length){$('bag-items').innerHTML='<div class="empty"><h3>Your bag is empty</h3><p>Choose a design to save it here.</p></div>';$('download-selection').disabled=true;return;}$('download-selection').disabled=false;$('bag-items').innerHTML=state.bag.map((x,i)=>{const p=products.find(y=>y.id===x.id);return '<div class="bag-row"><div class="bag-media">'+previewCrop(p,x.colour)+'</div><div><h3>'+escape(p.name)+'</h3><p>'+escape([x.colour,x.size,x.neck,x.accent,x.wingLayout||(p.wingChoice?wingOptions[0]:'')].filter(Boolean).join(' · '))+'</p><div class="qty"><button data-qty="-1" data-index="'+i+'" aria-label="Decrease quantity">−</button><span>'+x.qty+'</span><button data-qty="1" data-index="'+i+'" aria-label="Increase quantity">+</button></div></div><button class="remove-button" data-remove="'+i+'" aria-label="Remove '+escape(p.name)+'">×</button></div>'}).join('');}
function openBag(){renderBag();$('bag-dialog').showModal();}
function download(){if(!state.bag.length)return;const lines=['BW | BATTLES WITHIN — Saved selection','Concept preview only. Not an order, quote or reservation.','',...state.bag.map(x=>{const p=products.find(y=>y.id===x.id);return x.qty+' × '+p.name+' | '+[x.colour,x.size,x.neck,x.accent,x.wingLayout||(p.wingChoice?wingOptions[0]:'')].filter(Boolean).join(' | ')}),'','Final prices, sizing and availability are pending.'];const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain'}));a.download='BW-saved-selection.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);}
document.addEventListener('click',e=>{let b=e.target.closest('button,a');if(!b)return;if(b.dataset.nav){e.preventDefault();category(b.dataset.nav,true);}if(b.dataset.category)category(b.dataset.category);if(b.dataset.product)openProduct(b.dataset.product);if(b.dataset.lookbook){$('lookbook-photo').src='assets/'+b.dataset.lookbook+'.webp';$('lookbook-photo').alt=b.querySelector('img')?.alt||'BW fashion concept';$('lookbook-dialog').showModal();}if(b.dataset.close)$(b.dataset.close).close();if(b.dataset.view){view=b.dataset.view;detailMedia(currentProduct);}if(b.dataset.variant){selected[b.dataset.variant]=b.dataset.value;detailContent(currentProduct);if(b.dataset.variant==='wingLayout'){view=currentProduct.referenceColour&&selected.colour!==currentProduct.referenceColour?'Design preview':'Wing placement';detailMedia(currentProduct);}if(b.dataset.variant==='colour'){view=productModel(currentProduct)?'On models':'Design preview';const match=Object.keys(currentProduct.views||{}).find(v=>v.startsWith(b.dataset.value));if(match&&!currentProduct.colourViews?.[b.dataset.value])view=match;detailMedia(currentProduct);}}if(b.id==='save-product')add();if(['bag-button','footer-bag','open-bag-footer'].includes(b.id))openBag();if(b.id==='download-selection')download();if(b.dataset.remove!==undefined){state.bag.splice(Number(b.dataset.remove),1);saveBag();}if(b.dataset.qty){const i=Number(b.dataset.index);if(state.bag[i]){state.bag[i].qty+=Number(b.dataset.qty);if(state.bag[i].qty<=0)state.bag.splice(i,1);else state.bag[i].qty=Math.min(99,state.bag[i].qty);saveBag()}}});
$('search').addEventListener('input',e=>{state.search=e.target.value;render()});$('colour-filter').addEventListener('change',e=>{state.colour=e.target.value;render()});$('sort').addEventListener('change',e=>{state.sort=e.target.value;render()});$('search-button').addEventListener('click',()=>{$('shop').scrollIntoView();$('search').focus()});$('clear-filters').addEventListener('click',()=>{state.sort='featured';$('sort').value='featured';category('all')});document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));$('year').textContent=new Date().getFullYear();render();saveBag();

