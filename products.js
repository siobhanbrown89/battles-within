/* The approved design language lives here. Product previews are concepts, not stock photography. */
window.BW_CATEGORIES=[
 ['all','All designs'],['tracksuits','Tracksuits'],['gym','Gymwear'],['cropped','Cropped collection'],['signature','Signature tees'],['women',"Women's wear"],['dresses','Dresses'],['cardigans','Cardigans'],['outerwear',"Men’s outdoor coats"],['cargo','Cargo trousers'],['characters','Invisible Battles'],['denim','Denim jackets'],['sleepwear','Sleepwear'],['swim','Swimwear'],['accessories','Accessories']
];
const both=['Black','White','Grey'], sizes=['XS','S','M','L','XL','2XL','3XL'];
const mark='Small BW chest crest; detailed silver-white feather wing and crimson angular wing on the back. No extra wording on the back.';
const waistband='BATTLES WITHIN on the rear waistband, with plain leg hems and large contrasting wings concentrated along the outer side seams, wrapping mostly towards the back of the legs; the front remains clean.';
const portrait='Original fictional teen character with hands against the head, red facial highlights and softly flowing red and white tones. Full back artwork with wings and “The Devil Was Once an Angel”; understated BW chest badge on front.';
const make=(id,name,category,asset,rect,description,opts={})=>({id,name,category,asset,rect,description,colours:both,sizes,fit:'',...opts});
window.BW_PRODUCTS=[
make('track-black','Signature Tracksuit – Black','tracksuits','tracksuits',[38,244,700,731],'Unisex two-piece hoodie and jogger set. Red B, white W chest and right pocket mark; black branded hoodie cords, signature white/red wings on the hoodie back and around the joggers’ outer-back side seams, leaving the front nearly plain. BATTLES WITHIN stays at the bottom of both trouser legs.',{colours:['Black'],fit:'Unisex',views:{'Front':[38,244,354,731],'Back':[398,244,340,731]},custom:true}),
make('track-white','Signature Tracksuit – White','tracksuits','tracksuits',[780,244,720,731],'Unisex two-piece hoodie and jogger set. White base, black and red wing artwork, black branded hoodie cords. Jogger wings follow the outer-back side seams with a clean front. BATTLES WITHIN stays on the trouser cuffs.',{colours:['White'],fit:'Unisex',views:{'Front':[780,244,350,731],'Back':[1140,244,360,731]},custom:true}),
make('track-grey','Signature Tracksuit – Grey','tracksuits','grey-core',[9,265,518,715],'Unisex heather-grey hoodie and jogger set with the BW crest on the chest and right pocket, signature split wings on the back of the hoodie, large wings following the outer-back leg seams and BATTLES WITHIN at the cuffs. Black branded drawstrings.',{colours:['Grey'],fit:'Unisex',views:{'Front':[9,265,263,715],'Back':[274,265,253,715]},custom:true}),
...['Black','White','Grey'].map((colour,i)=>{
 const x=[8,510,1025][i],w=[502,512,501][i],half=Math.floor(w/2);
 return make('high-collar-'+colour.toLowerCase(),'High-Collar Tracksuit – '+colour,'tracksuits','high-collar',[x,163,w,835],'Men’s statement zip hoodie and matching joggers. Oversized rounded hood (without physical horns), high zip-up collar, contrasting seam piping and the BW chest crest. Signature detailed wings across the back and along the outer-back leg seams, with branded cuffs. An additional design alongside the original tracksuit.',{colours:[colour],fit:"Men's",views:{'Front':[x,163,half,835],'Back':[x+half,163,w-half,835]},custom:true});
}),
make('crop-jumper-black','Heart Wings Cropped Jumper & Joggers Set – Black','cropped','cropped',[68,165,675,282],'Long-sleeve cropped crew-neck jumper, with a small BW chest monogram. Silver-white and crimson wings curl together on the back to form a heart-shaped silhouette. A design variation of the original BW wings. Matching full-length joggers feature white angel and red devil wings along the outer-back legs and branded cuffs.',{colours:['Black'],fit:"Women's",views:{'Front':[68,165,323,282],'Back':[423,165,320,282]}}),
make('crop-jumper-white','Heart Wings Cropped Jumper & Joggers Set – White','cropped','cropped',[787,166,688,282],'Long-sleeve cropped crew-neck jumper in white with BW chest monogram. Two contrasting wings form a heart-shaped back graphic, a design variation of the original BW wings. Matching full-length joggers feature white angel and red devil wings along the outer-back legs and branded cuffs.',{colours:['White'],fit:"Women's",views:{'Front':[787,166,322,282],'Back':[1143,166,332,282]}}),
make('crop-jumper-grey','Heart Wings Cropped Jumper – Grey','cropped','grey-jumper',[22,75,1492,848],'Charcoal-grey long-sleeve cropped crew-neck jumper. Small embroidered-style BW crest on the right breast, plain front, and the full detailed white and crimson split wings across the back in a heart-inspired silhouette. No large front print.',{colours:['Grey'],fit:'Unisex',views:{'Front':[22,75,724,848],'Back':[783,75,731,848]}}),
make('crop-track-grey','Heart Wings Cropped Tracksuit – Grey','cropped','grey-core',[544,265,506,715],'Unisex cropped hoodie and joggers in heather grey. BW chest and right-pocket crest, heart-shaped split wings on the hoodie back, wings along the outer-back legs and lettering at the jogger cuffs.',{colours:['Grey'],fit:'Unisex',views:{'Front':[544,265,252,715],'Back':[796,265,254,715]},custom:true}),
make('crop-track-black','Heart Wings Cropped Tracksuit – Black','cropped','cropped',[93,440,643,579],'Women\'s cropped hoodie and matching jogger set. Small BW crest on chest and front right pocket; heart-shaped wing connection on the hoodie back. White and red wing artwork wraps around the outer-back leg seams. Clean front legs. BATTLES WITHIN on the jogger cuffs.',{colours:['Black'],fit:"Women's",views:{'Front':[93,440,284,579],'Back':[445,440,288,579]},custom:true}),
make('crop-track-white','Heart Wings Cropped Tracksuit – White','cropped','cropped',[808,440,637,579],'Women\'s cropped hoodie and matching jogger set in white. Small BW crest on chest and front right pocket; heart-shaped wing connection on hoodie back. Wings wrap mostly around the outer-back leg seams; branded jogger cuffs and clean front legs.',{colours:['White'],fit:"Women's",views:{'Front':[808,440,287,579],'Back':[1156,440,289,579]},custom:true}),
make('gym-tee','Training T-shirt','gym','gym',[6,285,403,270],mark+' Designed as a fitted training tee.',{fit:'Unisex',views:{'Front':[5,286,204,270],'Back':[208,286,202,270]}}),
make('gym-tank','Training Vest','gym','gym',[432,285,350,270],mark+' Sleeveless training silhouette.',{fit:'Unisex',views:{'Front':[432,285,182,270],'Back':[618,285,164,270]}}),
make('gym-shorts','Training Shorts','gym','gym',[15,596,390,279],waistband+' BW crest near the front right pocket. Also the home for all separate shorts, rather than the Signature tee collection.',{fit:'Unisex',colourViews:{Grey:{asset:'grey-core',rect:[1070,291,446,216]}},views:{'Front':[15,596,202,279],'Back':[219,596,186,279]}}),
make('gym-bra','Racerback Sports Bra','gym','gym',[803,286,338,190],mark+' Racerback silhouette with clean underband.',{fit:"Women's",views:{'Front':[803,286,172,190],'Back':[978,286,163,190]}}),
make('gym-crop','Training Crop T-shirt','gym','gym',[1157,289,367,182],mark+' Cropped short-sleeved training top.',{fit:"Women's",views:{'Front':[1157,289,186,182],'Back':[1345,289,179,182]}}),
make('gym-legging-black','High-Rise Leggings – Black','gym','gym',[801,505,343,446],waistband+' High-rise silhouette; small BW front hip crest.',{fit:"Women's",colours:['Black'],views:{'Front':[801,505,174,446],'Back':[980,505,163,446]}}),
make('gym-legging-white','High-Rise Leggings – White','gym','gym',[1166,507,358,444],waistband+' High-rise silhouette; small BW front hip crest.',{fit:"Women's",colours:['White'],views:{'Front':[1166,507,174,444],'Back':[1344,507,180,444]}}),
make('gym-legging-grey','High-Rise Leggings – Grey','gym','grey-core',[1071,555,449,429],waistband+' High-rise heather-grey silhouette; small BW front hip crest.',{fit:"Women's",colours:['Grey'],views:{'Front':[1071,555,219,429],'Back':[1290,555,230,429]}}),
make('sig-short','Signature Short-Sleeve T-shirt','signature','tops',[7,268,373,284],mark+' Short sleeve in black, white and grey. Choose a classic round or V-neck.',{fit:'Unisex',neck:['Round neck','V-neck'],colourViews:{Grey:{asset:'grey-secondary',rect:[3,290,380,255]}},views:{'Black – front & back':[6,268,374,284],'White – front & back':[391,268,374,284]}}),
make('sig-long','Signature Long-Sleeve T-shirt','signature','tops',[778,268,365,284],mark+' Full-length sleeves in black, white and grey. Choose round or V-neck.',{fit:'Unisex',neck:['Round neck','V-neck'],colourViews:{Grey:{asset:'grey-secondary',rect:[399,290,365,255]}},views:{'Black – front & back':[778,268,365,284],'White – front & back':[1157,268,369,284]}}),
make('women-crop-short','Fitted Short-Sleeve Crop Top','women','tops',[7,647,373,254],mark+' Close-fitting, short-sleeved cropped silhouette.',{fit:"Women's",colourViews:{Grey:{asset:'grey-secondary',rect:[1161,301,367,219]}},neck:['Round neck','V-neck']}),
make('women-crop-long','Fitted Long-Sleeve Crop Top','women','tops',[395,642,368,275],mark+' Long-sleeved cropped silhouette.',{fit:"Women's",neck:['Round neck','V-neck']}),
make('women-tee-short','Fitted Short-Sleeve T-shirt','women','tops',[777,642,369,275],mark+' Fitted short-sleeved tee.',{fit:"Women's",neck:['Round neck','V-neck']}),
make('women-tee-long','Fitted Long-Sleeve T-shirt','women','tops',[1156,642,371,275],mark+' Fitted long-sleeved tee.',{fit:"Women's",neck:['Round neck','V-neck']}),
make('women-shirt','Button-Up Shirt','women','womens-shirts',[6,369,503,406],mark+' Long-sleeve collared shirt.',{fit:"Women's",views:{'Front':[6,369,255,406],'Back':[267,369,244,406]}}),
make('women-sleeveless','Sleeveless Crop Top','women','womens-shirts',[1057,395,469,326],mark+' Sleeveless crop alternative.',{fit:"Women's",views:{'Front':[1060,395,241,326],'Back':[1304,395,222,326]}}),
make('char-locs','Invisible Battles – Resilience','characters','characters',[1211,11,319,471],portrait+' Black teenage boy with locs.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('char-woman','Invisible Battles – Courage','characters','characters',[339,12,293,470],portrait+' Black teenage girl with natural curls.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('char-older','Invisible Battles – Strength','characters','characters',[632,10,294,473],portrait+' Black teenage boy with short textured hair.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('char-young','Invisible Battles – Resolve','characters','characters',[925,10,286,473],portrait+' White teenage boy.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('char-midwoman','Invisible Battles – Endurance','characters','characters',[335,488,372,490],portrait+' White teenage girl.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('char-chinese','Invisible Battles – Reflection','characters','characters',[710,488,343,490],portrait+' Chinese teenage girl.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('char-arab','Invisible Battles – Perseverance','characters','characters',[1060,488,368,490],portrait+' Arab teenage boy.',{fit:'Unisex',neck:['Round neck','V-neck'],character:true}),
make('denim-jacket-black','Signature Denim Jacket – Black','denim','denim',[4,370,756,520],'Classic oversized unisex black denim trucker jacket. Contrast crimson stitching, a small BW chest crest and the signature white and crimson wings across the back. Denim jackets are offered in black and white only.',{fit:'Unisex',colours:['Black'],views:{'Front':[4,370,388,520],'Back':[401,370,359,520]}}),
make('denim-jacket-white','Signature Denim Jacket – White','denim','denim',[765,370,758,520],'Classic oversized unisex ivory-white denim trucker jacket, with subtle black and red contrast stitching, BW chest crest and detailed split wings across the back.',{fit:'Unisex',colours:['White'],views:{'Front':[765,370,381,520],'Back':[1150,370,373,520]}}),
...['Black','White','Grey'].flatMap((colour,i)=>{
 const x=[40,525,1030][i],w=[442,452,465][i], half=Math.floor(w/2);
 return [
 make('pyjama-'+colour.toLowerCase(),'Signature Pyjama Set – '+colour,'sleepwear','sleepwear',[x,128,w,400],'Unisex button-up long-sleeve pyjama shirt with matching relaxed trousers, contrasting piping, discreet BW chest crest and detailed split wings across the back. Trousers feature understated wings wrapping toward the outer-back seams.',{fit:'Unisex',colours:[colour],views:{'Front':[x,128,half,400],'Back':[x+half,128,w-half,400]}}),
 make('gown-'+colour.toLowerCase(),'Signature Dressing Gown – '+colour,'sleepwear','sleepwear',[x,539,w,476],'Unisex long, soft-look dressing gown with a shawl collar, tie belt, roomy pockets, contrast piping, small BW chest crest and the signature wings across the back. Final material and sizing to be confirmed.',{fit:'Unisex',colours:[colour],views:{'Front':[x,539,half,476],'Back':[x+half,539,w-half,476]}})
 ];
}),
make('swim-trunks-black','Men’s Swim Trunks – Black','swim','swim',[18,318,363,653],'Black swim shorts with BATTLES WITHIN across the elastic waistband, front and back. Small BW logo near the front pocket, contrasting wings on the outer sides.',{fit:"Men's",colours:['Black'],views:{'Front':[18,318,363,306],'Back':[18,669,363,302]}}),
make('swim-trunks-white','Men’s Swim Trunks – White','swim','swim',[419,318,355,653],'White swim shorts with contrast BATTLES WITHIN elastic waistband, front and back, small BW crest and detailed wings on the outer sides.',{fit:"Men's",colours:['White'],views:{'Front':[419,318,355,306],'Back':[419,669,355,302]}}),
make('swim-trunks-grey','Men’s Swim Trunks – Grey','swim','grey-secondary',[4,663,383,287],'Charcoal-grey swim shorts with BATTLES WITHIN on the waistband, BW crest at the front and wings along the outer sides.',{fit:"Men's",colours:['Grey'],views:{'Front':[4,663,190,287],'Back':[196,663,191,287]}}),
make('bikini-black','Sporty Bikini Set – Black','swim','swim',[829,300,296,678],'Two-piece bikini with BW chest emblem and split wings across the back of the bottoms. BATTLES WITHIN branded underbust band and waistband.',{fit:"Women's",colours:['Black'],views:{'Front':[829,300,296,330],'Back':[829,667,296,311]}}),
make('bikini-white','Sporty Bikini Set – White','swim','swim',[1199,300,301,678],'Two-piece white bikini with black/red branded underbust and bottom waistband, BW chest mark and contrasting wings on the back of the bottoms.',{fit:"Women's",colours:['White'],views:{'Front':[1199,300,301,330],'Back':[1199,667,301,311]}}),
make('bikini-grey','Sporty Bikini Set – Grey','swim','grey-secondary',[399,650,368,295],'Charcoal-grey bikini with BW mark on the chest, contrasting branded underbust and waistbands and detailed wings across the back of the bottoms.',{fit:"Women's",colours:['Grey'],views:{'Front':[399,650,185,295],'Back':[584,650,183,295]}}),
make('cap','BW Baseball Cap','accessories','accessories',[142,254,555,205],'Adjustable concept baseball cap with BW front emblem and split wings on the rear.',{fit:'Unisex',sizes:['One size'],colourViews:{Grey:{asset:'grey-secondary',rect:[777,681,369,254]}},views:{'Black':[141,254,557,205],'White':[831,254,581,205]}}),
make('bucket','BW Bucket Hat','accessories','accessories',[96,501,627,167],'Bucket hat with front BW crest and detailed wings on the back.',{fit:'Unisex',sizes:['S/M','L/XL'],views:{'Black':[96,501,627,167],'White':[802,501,654,167]}}),
make('socks','BW Crew Socks','accessories','accessories',[132,725,562,257],'Crew socks featuring the BW mark and one contrasting wing on each sock. No extra lettering.',{fit:'Unisex',sizes:['S/M','L/XL'],colourViews:{Grey:{asset:'grey-secondary',rect:[1165,674,365,268]}},views:{'Black':[132,725,562,257],'White':[835,725,588,257]}})
];

// Grey variants are individual approved-colour product concepts, not the black/white board.
const withGrey=(id,asset,rect,views={})=>{
 const p=window.BW_PRODUCTS.find(x=>x.id===id);
 if(!p)throw new Error('Missing grey product: '+id);
 p.colourViews={...p.colourViews,Grey:{asset,rect,views}};
};
for(const id of ['gym-tee','gym-tank','gym-bra','gym-crop']){
 const p=window.BW_PRODUCTS.find(x=>x.id===id);
 withGrey(id,'grey-gym',p.rect,p.views);
}
const greyWomen=[
 ['women-crop-long',[15,108,490,339]],
 ['women-tee-short',[522,104,490,339]],
 ['women-tee-long',[1033,104,492,339]],
 ['women-shirt',[15,588,490,360]],
 ['women-sleeveless',[532,615,473,282]],
 ['bucket',[1035,651,490,209]]
];
for(const [id,[x,y,w,h]] of greyWomen){const half=Math.floor(w/2);withGrey(id,'grey-womens',[x,y,w,h],{'Front':[x,y,half,h],'Back':[x+half,y,w-half,h]});}
for(const p of window.BW_PRODUCTS.filter(p=>p.character)){
 withGrey(p.id,'grey-characters',p.rect,{'Front – round neck':[19,215,322,331],'Front – V-neck':[31,582,316,367],'Back artwork':p.rect});
}
// On any grey front/back board, maintain its own views rather than show a different colour.
for(const p of window.BW_PRODUCTS){const cv=p.colourViews?.Grey;if(cv&&!Object.keys(cv.views||{}).length){const [x,y,w,h]=cv.rect;const half=Math.floor(w/2);cv.views={'Front':[x,y,half,h],'Back':[x+half,y,w-half,h]};}}
const legIds=['track-black','track-white','track-grey','high-collar-black','high-collar-white','high-collar-grey','crop-track-black','crop-track-white','crop-track-grey','gym-shorts','gym-legging-black','gym-legging-white','gym-legging-grey','pyjama-black','pyjama-white','pyjama-grey','swim-trunks-black','swim-trunks-white','swim-trunks-grey'];
for(const p of window.BW_PRODUCTS.filter(p=>legIds.includes(p.id))){p.wingChoice=true;p.description+=' The default has a separate silver-white angel wing on the left outer-back leg and a crimson devil wing on the right. The alternative places both wings together on one outer-back leg. Fronts remain clean.';}

// New lifestyle silhouettes. The catalog views use three coordinated fabric colourways.
for(const [i,colour] of both.entries()){
 const x=i*512,w=512,half=256;
 for(const [slug,name,category,asset,y,h,desc,fit] of [
  ['dress','Signature T-shirt Dress','dresses','dresses',320,595,'Relaxed knee-length short-sleeve crew-neck dress. Small BW right-breast crest and detailed silver-white and crimson split wing artwork on the back. No large front print.',"Women's"],
  ['cardigan','Longline Button-Front Cardigan','cardigans','cardigans',425,530,'Longline V-neck cardigan with button front, ribbed cuffs and patch pockets. Discreet BW crest on the right breast and detailed white feather and red angular wings on the back.',"Women's"],
  ['outdoor-coat',"Men’s Hooded Outdoor Coat",'outerwear','outdoor',209,480,'Quilted zip-up hooded coat with a rounded horn-free hood, high collar, side zip pockets, subtle contrast piping and a small BW right-chest crest. Large detailed split wings across the back. Weather-performance specifications are not yet confirmed.',"Men's"]
 ])window.BW_PRODUCTS.push(make(slug+'-'+colour.toLowerCase(),name+' – '+colour,category,asset,[x,y,w,h],desc,{colours:[colour],fit,views:{Front:[x,y,half,h],Back:[x+half,y,half,h]}}));
 const cx=[144,601,1050][i],cw=[446,445,458][i],chalf=Math.floor(cw/2);
 for(const [fit,slug,y,h,description] of [["Men's",'mens',190,374,'Relaxed straight-leg utility cargo trousers with thigh cargo pockets.'],["Women's",'womens',579,429,'High-rise relaxed utility cargo trousers with thigh cargo pockets.']]){
  window.BW_PRODUCTS.push(make('cargo-'+slug+'-'+colour.toLowerCase(),fit+' Cargo Trousers – '+colour,'cargo','cargo',[cx,y,cw,h],description+' Small right front pocket BW crest. Select split wings (one angel and one devil wing on opposite outer-side seams) or both wings together on one outer-side seam. The front and rear panels remain clear.',{colours:[colour],fit,wingChoice:true,views:{Front:[cx,y,chalf,h],Back:[cx+chalf,y,cw-chalf,h]}}));
 }
}
// The outer side seam—not the rear panel—is the production placement.
for(const p of window.BW_PRODUCTS.filter(p=>p.wingChoice)){
 p.description=p.description
  .replace(/outer-back side seams/gi,'outer side seams')
  .replace(/outer-back leg seams/gi,'outer side seams')
  .replace(/outer-back seams/gi,'outer side seams')
  .replace(/outer-back leg/gi,'outer side of the leg')
  .replace(/outer-back legs/gi,'outer sides of the legs')
  .replace(/outer-back side/gi,'outer side')
  .replace(/outer-back/gi,'outer side')
  .replace(/wrapping mostly towards the back of the legs/gi,'centered directly over the outer side seams')
  .replace(/towards the back/gi,'centered over the outer side seam')
  .replace(/toward the outer side seams/gi,'directly on the outer side seams')
  ; 
 p.description+=' Wing artwork is positioned on the lateral side seam, not across the front or rear leg panels.';
}

// Collection 01 launch assortment
window.BW_CATEGORIES= [['all','All designs'],['tracksuits','Tracksuits'],['gym','Gymwear'],['swim','Swimwear'],['casual','Casual wear'],['denim','Denim'],['sleepwear','Sleepwear'],['dresses','Dresses'],['accessories','Accessories']];
window.BW_PRODUCTS=window.BW_PRODUCTS.filter(p=>!['cardigans','outerwear'].includes(p.category)&&p.colours.some(c=>c!=='Grey')).map(p=>{p.colours=p.colours.filter(c=>c!=='Grey');if(p.colourViews)delete p.colourViews.Grey;if(p.category==='cropped')p.category='tracksuits';if(['signature','women','cargo','characters'].includes(p.category))p.category='casual';p.description=p.description.replace(/BW (chest crest|crest|chest badge|chest emblem|chest mark)/gi,'BW script monogram');return p;});

// Collection 01 — 4 silhouettes × 2 fabric colours × 2 distinct wing designs.
// Retain the original product IDs for existing saved selections.
const trackSilhouettes=[
 {id:'track',name:'Signature Tracksuit',fit:'Unisex',original:'tracksuits',love:'track-love',rects:[[38,244,700,731],[780,244,720,731]],detail:'Full-length pullover hoodie and matching joggers with signature branded drawstrings.'},
 {id:'high-collar',name:'High-Collar Tracksuit',fit:"Men's",original:'high-collar',love:'high-love',rects:[[8,163,502,835],[510,163,512,835]],detail:'Men’s high zip-up collar that closes over the chin, rounded hood, zip pockets and contrast seam piping with matching joggers.'},
 {id:'crop-track',name:'Cropped Hoodie Tracksuit',fit:"Women's",original:'crop-original',love:'crop-love',rects:[[68,160,700,840],[768,160,710,840]],detail:'Women’s short cropped pullover hoodie finishing at the lower ribs, leaving a visible gap above matching high-waisted full-length cuffed joggers.'},
 {id:'crop-jumper',name:'Cropped Jumper Tracksuit',fit:"Women's",original:'crew-original',love:'crew-love',rects:[[38,160,722,840],[768,160,730,840]],detail:'Women’s fitted, body-skimming cropped crew-neck jumper finishing at the lower ribs, leaving a visible gap above matching high-waisted full-length cuffed joggers.'}
];
const trackMatrix=trackSilhouettes.flatMap(s=>['Black','White'].flatMap((colour,i)=>['Original Wings','Love Wings'].map((wing,j)=>{
  const rect=s.rects[i], [x,y,w,h]=rect, half=Math.floor(w/2), base=s.id+'-'+colour.toLowerCase();
  return make(base+(s.id.startsWith('crop-')?(j?'':'-original'):(j?'-love':'')),s.name+' — '+colour+' / '+wing,'tracksuits',j?s.love:s.original,rect,
    s.detail+' Discreet red script B and contrasting W monogram with a gold halo on the chest and front pocket, approximately half the size of the original concept mark. '+(j?'The silver angel wing and crimson devil wing form the Love Wings heart silhouette on the back.':'The original separate silver angel wing and crimson devil wing sit side by side on the back.')+' Signature wings follow the outer side seams of the joggers; BATTLES WITHIN lettering remains at the cuffs.',
    {colours:[colour],fit:s.fit,views:{'Front':[x,y,half,h],'Back':[x+half,y,w-half,h]},custom:true,wingChoice:true,wingDesign:wing,trackPair:base,fullCollection:false});
})));
window.BW_PRODUCTS=[...trackMatrix,...window.BW_PRODUCTS.filter(p=>p.category!=='tracksuits')];
for(const p of window.BW_PRODUCTS.filter(p=>p.id==='gym-shorts'||p.id.startsWith('swim-trunks-'))){
  p.fit="Men's"; p.wingChoice=false;
  p.description='Men’s '+(p.category==='swim'?'swim':'training')+' shorts. Small BW script monogram with gold halo near the front pocket. Silver-white angel wing and crimson devil wing cover the reverse and wrap around the outer sides; the main front panels remain clear. BATTLES WITHIN on the '+(p.category==='swim'?'front and rear waistband.':'rear waistband.');
}

// Explicit colour views where both existing illustrations are available.
const colourPair=(id,asset,black,white)=>{
 const p=window.BW_PRODUCTS.find(x=>x.id===id); if(!p)return;
 p.colourViews=Object.fromEntries([['Black',black],['White',white]].map(([colour,rect])=>{
   const [x,y,w,h]=rect, half=Math.floor(w/2);
   return [colour,{asset,rect,views:{Front:[x,y,half,h],Back:[x+half,y,w-half,h]}}];
 }));
};
colourPair('sig-short','tops',[7,268,373,284],[391,268,374,284]);
colourPair('sig-long','tops',[778,268,365,284],[1157,268,369,284]);
colourPair('cap','accessories',[142,254,555,205],[831,254,581,205]);
colourPair('bucket','accessories',[96,501,627,167],[802,501,654,167]);
colourPair('socks','accessories',[132,725,562,257],[835,725,588,257]);
colourPair('gym-shorts','training-shorts',[24,411,734,440],[778,411,734,440]);
const training=window.BW_PRODUCTS.find(p=>p.id==='gym-shorts');
training.asset='training-shorts'; training.rect=training.colourViews.Black.rect; training.views=training.colourViews.Black.views;
// Distinguish a genuine colour-specific reference from an unpictured preference.
const whiteReference=new Set(['gym-tank','gym-crop','women-crop-long','women-tee-long','char-older','char-midwoman','char-arab']);
for(const p of window.BW_PRODUCTS){
 if(p.colours.length>1&&!p.colourViews?.White)p.referenceColour=whiteReference.has(p.id)?'White':'Black';
 if(p.colours.length>1&&p.referenceColour)p.colours=[p.referenceColour,...p.colours.filter(c=>c!==p.referenceColour)];
}


// One listing per silhouette/design, with actual fabric-colour variants.
window.BW_PRODUCT_ALIASES={};
const unified=[];
const colourGroups=new Map();
for(const p of window.BW_PRODUCTS){
 const single=p.colours.length===1&&/-(black|white)(-|$)/.test(p.id);
 const key=p.category==='tracksuits'?'track:'+p.asset:single?p.id.replace(/-(black|white)(?=-|$)/,''):'unique:'+p.id;
 if(!colourGroups.has(key))colourGroups.set(key,[]);
 colourGroups.get(key).push(p);
}
for(const variants of colourGroups.values()){
 if(variants.length===1){unified.push(variants[0]);continue;}
 const first=variants.find(p=>p.colours[0]==='Black')||variants[0];
 const p={...first,colours:['Black','White'],colourViews:{}};
 for(const v of variants){const c=v.colours[0];p.colourViews[c]={asset:v.asset,rect:v.rect,views:v.views||{}};if(v.id!==p.id)window.BW_PRODUCT_ALIASES[v.id]=p.id;}
 p.name=p.name.replace(/ — (Black|White) \/ /,' — ').replace(/ [–—] (Black|White)$/,'');
 p.description=p.description.replace(/\b(?:black|white) denim\b/gi,'denim').replace(/\b(?:Black|White) (base|fabric)\b/g,'Fabric');
 if(p.trackPair)p.trackPair=p.trackPair.replace(/-(black|white)$/,'');
 delete p.referenceColour;
 unified.push(p);
}
window.BW_PRODUCTS=unified;

// Collection identity changes presentation only; all existing garment IDs and artwork remain intact.
for(const p of window.BW_PRODUCTS){
 p.collection=p.wingDesign==='Love Wings'?'heart-angel':'fallen-angel';
 if(p.wingDesign)p.name=p.name.replace(/Original Wings|Love Wings/,p.collection==='heart-angel'?'Heart Angel':'Fallen Angel');
}

// December 2026 launch register — approved range and proposed GBP prices.
// A missing colour/design image is never substituted with another collection's art.
const launchPrices={
 'gym-tee':30,'gym-tank':30,'gym-bra':30,'gym-crop':30,'gym-shorts':35,'gym-legging-black':45,
 'sig-short':35,'women-crop-short':30,'women-crop-long':40,'women-tee-short':35,'women-sleeveless':30,
 'char-locs':35,'char-woman':35,'char-older':35,'char-young':35,'char-midwoman':35,'char-chinese':35,'char-arab':35,
 'denim-jacket-black':95,'pyjama-black':55,'gown-black':65,'swim-trunks-black':35,'cargo-mens-black':75,'cargo-womens-black':75
};
for(const p of window.BW_PRODUCTS){
 p.price=p.category==='tracksuits'?(p.id.startsWith('crop-')?110:125):(launchPrices[p.id]??null);
 p.launch=p.category==='tracksuits'?'preorder':'coming';
 p.description=p.description.replace(/black, white and grey/gi,'Black and Ivory White').replace(/black and white only/gi,'Black and Ivory White only').replace(/including grey/gi,'');
 if(p.id.startsWith('cargo-')){
  p.description=(p.fit==="Women's"?"High-rise women’s utility fit.":"Relaxed men’s upper-leg utility fit.")+' Proposed smooth matte structured stretch cargo fabric: 90–95% nylon and 5–10% elastane. Functional pockets, tightly tapered ankles with concealed elastic, no separate ribbed cuff or visible horizontal cuff seam. Signature embroidered wings along the outer side seams; small BW script and gold halo. Final construction is subject to sampling.';
 }
}
const pendingRange=[
 ['hoodie','Signature Hoodie','casual',65],['jogger','Signature Joggers','casual',60],['jacket','Signature Jacket','outerwear',95],
 ['gilet','Bodywarmer / Gilet','outerwear',85],['jeans','Signature Jeans','denim',75],['denim-shorts','Denim Shorts','denim',45],
 ['three-quarter-denim','Men’s Three-Quarter Denim','denim',55],['dungarees','Dungarees','denim',85],
 ['midi','V-Neck Midi Dress','dresses',65],['maxi','V-Neck Maxi Dress','dresses',80],['jumpsuit','Jumpsuit','dresses',80],
 ['skirt-set','Long-Sleeve Crop & Ankle-Length Skirt Set','dresses',85,'Fitted long-sleeve crop and high-waisted ankle-length skirt. Small BW logo on top front; wings across top back; small paired wings below rear skirt waistband only.'],
 ['skirt','High-Waisted Long Skirt','dresses',55],['hot-pants','Training Hot Pants','gym',30],
 ['short-pyjamas','Short Pyjama Set','sleepwear',40],['swimsuit','Women’s Swimsuit','swim',45],['modest-men','Men’s Modest Swimwear','swim',75],
 ['modest-women','Women’s Modest Swimwear','swim',75],
 ['wristband','Wrist Sweatbands (Pair)','accessories',12],['headband','Head Sweatband','accessories',10],['sweatband-set','Sweatband Set','accessories',18],
 ['utility-belt','Utility Nylon Belt','accessories',25],['leather-belt','Signature Leather Belt','accessories',45],
 ['lanyard-neck','Neck Lanyard','accessories',12],['lanyard-wrist','Wrist Lanyard','accessories',8],['lanyard-set','Lanyard Set','accessories',16],
 ['wallet','Classic Wallet','accessories',35],['cardholder','Cardholder','accessories',20],['zip-purse','Zip Purse','accessories',45],
 ['coin-purse','Coin Purse','accessories',25],['phone-case','Standard Phone Case','accessories',25],['magnetic-case','Magnetic Phone Case','accessories',35]
];
window.BW_CATEGORIES.splice(window.BW_CATEGORIES.findIndex(c=>c[0]==='denim'),0,['outerwear','Jackets & outerwear']);
const planned=(id,name,category,price,collection,description,fit='',sizesList)=>({
 id,name,category,price,collection,description:description||'This design is planned for the February 2027 range. Collection-specific photography and final specifications are pending.',fit,
 colours:['Black','White'],sizes:sizesList||(category==='accessories'?['To be confirmed']:sizes),planned:true,launch:'coming'
});
const mirrored=window.BW_PRODUCTS.filter(p=>p.category!=='tracksuits').map(p=>planned('heart-'+p.id,p.name,p.category,p.price,'heart-angel','Heart Angel edition planned. The corresponding heart-wing artwork and colour-specific preview will be published once approved.',p.fit,p.sizes));
window.BW_PRODUCTS.push(...mirrored);
for(const [id,name,category,price,description] of pendingRange){
 for(const collection of ['fallen-angel','heart-angel'])window.BW_PRODUCTS.push(planned(collection+'-'+id,name,category,price,collection,description));
}

// Both collections release the exact same garment ranges at the same time.
// A planned image is separate from launch availability.
for (const p of window.BW_PRODUCTS) {
 p.launch=['tracksuits','gym'].includes(p.category)?'preorder':'coming';
 p.colours=["Black","White"];
 if(p.category==='gym' && p.planned){
  if(p.id.endsWith('hot-pants')){
   p.fit="Women's";
   p.description='Fitted training hot pants with a small BW hip emblem and collection-specific wing detailing. Proposed fit and fabric are subject to sampling.';
  }else{
   const source=window.BW_PRODUCTS.find(x=>'heart-'+x.id===p.id);
   p.description=(source?.description||'Training wear designed for movement.').replace(/detailed silver-white feather wing and crimson angular wing on the back/gi,'silver-white feather and crimson angular wings joined in a heart on the back')+' Heart Angel edition.';
  }
 }
}

// Keep the product options in corresponding Heart Angel listings as well.
// Garment artwork is independent; never copy the other collection's image.
for (const p of window.BW_PRODUCTS.filter(p=>p.collection==='heart-angel'&&p.category!=='tracksuits'&&p.planned)) {
 const base=window.BW_PRODUCTS.find(x=>x.collection==='fallen-angel'&&('heart-'+x.id===p.id||x.id.replace(/^fallen-angel-/,'heart-angel-')===p.id));
 if(!base)continue;
 for(const key of ['neck','wingChoice','custom'])if(base[key]!==undefined)p[key]=base[key];
 if(p.category!=='gym'){
  const illustration = 'Heart Angel edition with collection-specific heart-wing detailing. Final artwork, fit and fabric are subject to sampling.';
  p.description=base.description.replace(/detailed silver-white feather wing and crimson angular wing on the back/gi,'a silver-white feather wing and crimson angular wing joined in a heart on the back').replace(/separate silver angel wing and crimson devil wing/gi,'joined silver angel and crimson devil wings')+' '+illustration;
 }
}

// Gymwear launches as coordinated two-piece outfits only, rather than
// separates. Keep historic browser-saved preferences recognisable without
// silently upgrading them to a differently priced set.
const oldGymProducts=window.BW_PRODUCTS.filter(p=>p.category==='gym');
window.BW_LEGACY_GYM_PRODUCTS=oldGymProducts.map(p=>({...p,archived:true}));
const gymSets=[
 ['tee-shorts','Training T-shirt & Shorts Set',"Men's",65,'Fitted short-sleeve training T-shirt and matching knee-length training shorts.','Training T-shirt','Training shorts'],
 ['vest-shorts','Training Vest & Shorts Set',"Men's",65,'Men’s sleeveless training vest and the same knee-length training shorts as the T-shirt set.','Training vest','Training shorts'],
 ['crop-shorts','Training Crop & Shorts Set',"Women's",60,'Short-sleeve training crop top and matching fitted high-waisted training shorts.','Training crop top','Training shorts'],
 ['crop-leggings','Training Crop & Leggings Set',"Women's",75,'Short-sleeve training crop top and matching full-length high-rise leggings.','Training crop top','High-rise leggings'],
 ['racer-shorts','Racerback & Shorts Set',"Women's",60,'Racerback sports bra and matching fitted high-waisted training shorts.','Racerback sports bra','Training shorts'],
 ['racer-leggings','Racerback & Leggings Set',"Women's",75,'Racerback sports bra and matching full-length high-rise leggings.','Racerback sports bra','High-rise leggings']
];
const newGymSets=['fallen-angel','heart-angel'].flatMap(collection=>gymSets.map(([slug,name,fit,price,detail,top,bottom])=>{
 const heart=collection==='heart-angel', men=fit==="Men's";
 const wing=heart?'The silver feather and crimson angular wings join in a heart silhouette on the back of the top.':'The silver feather and crimson angular wings remain distinct on the back of the top.';
 const lower=men?(heart?'The plain knee-length shorts have a single matching-fabric left rear patch pocket with a small Heart Angel wing emblem embroidered on the pocket. The existing discreet front BW script monogram remains. No central or large wing artwork on the shorts.':'The plain knee-length shorts have a single matching-fabric left rear patch pocket with a small Fallen Angel wing emblem embroidered on the pocket. The existing discreet front BW script monogram remains. No central or large wing artwork on the shorts.'):
 'Silver and crimson wing detail follows the outer sides of the bottoms; a small BW script and gold halo mark the front hip.';
 return {id:collection+'-gym-set-'+slug,name,category:'gym',collection,fit,price,launch:'preorder',colours:['Black','White'],sizes:[...sizes],
  planned:true,set:true,setPieces:[top,bottom],wingChoice:slug.endsWith('leggings'),description:detail+' Sold together as a colour-matched two-piece set. '+wing+' '+lower+' Fabric, sizing and artwork dimensions are subject to sampling.'};
}));
const firstGym=window.BW_PRODUCTS.findIndex(p=>p.category==='gym');
window.BW_PRODUCTS=window.BW_PRODUCTS.filter(p=>p.category!=='gym');
window.BW_PRODUCTS.splice(firstGym,0,...newGymSets);


// Curated public collection; archived ranges remain in the source register,
// not in the customer-facing catalogue or search.
window.BW_ARCHIVED_PRODUCTS=window.BW_PRODUCTS.filter(p=>!['tracksuits','gym','swim','accessories'].includes(p.category)&&!p.id.includes('char-'));
const activeAccessoryIds=new Set(['cap','bucket','socks','wristband','sweatband-set']);
const futureCategories=[['casual','Casual wear'],['outerwear','Jackets & outerwear'],['denim','Denim'],['sleepwear','Sleepwear'],['dresses','Dresses'],['additional-accessories','Additional accessories']];
window.BW_FUTURE_CATEGORIES=futureCategories;
window.BW_CATEGORIES=[['all','Collection'],['tracksuits','Tracksuits'],['gym','Gymwear'],['characters','Invisible Battles'],['swim','Swimwear'],['accessories','Accessories'],...futureCategories];
const gymOrder=['crop-leggings','racer-leggings','crop-shorts','racer-shorts','tee-shorts','vest-shorts'];
const charOrder=['char-locs','char-woman','char-older','char-young','char-midwoman','char-chinese','char-arab'];
const swimOrder=['swim-trunks-black','bikini-black','swimsuit','modest-men','modest-women'];
const accOrder=['cap','bucket','wristband','sweatband-set','socks'];
const getBase=p=>p.id.replace(/^heart-angel-|^fallen-angel-|^heart-/,'');
const prior=window.BW_PRODUCTS;
const visible=[];
for(const collection of ['heart-angel','fallen-angel']){
 const all=prior.filter(p=>p.collection===collection);
 const tracks=all.filter(p=>p.category==='tracksuits');
 tracks.forEach((p,i)=>{p.defaultColour=i%2?'White':'Black';visible.push(p)});
 gymOrder.forEach((slug,i)=>{const p=all.find(p=>p.id===collection+'-gym-set-'+slug);if(p){p.defaultColour=i%2?'White':'Black';visible.push(p)}});
 // The portrait line is shared between the two collections; it is not a
 // substitute photograph of a distinct Heart Angel garment.
 charOrder.forEach((id,i)=>{
  const base=prior.find(p=>p.id===id);if(!base)return;
  const p={...base,id:collection==='heart-angel'?'heart-'+id:id,collection,category:'characters',launch:'preorder',defaultColour:i%2?'White':'Black',sharedLine:true};
  visible.push(p);
 });
 swimOrder.forEach((id,i)=>{const p=all.find(p=>getBase(p)===id);if(p){p.defaultColour=i%2?'White':'Black';visible.push(p)}});
 accOrder.forEach((id,i)=>{const p=all.find(p=>getBase(p)===id);if(p){p.defaultColour=i%2?'White':'Black';visible.push(p)}});
}
window.BW_ARCHIVED_PRODUCTS=[...new Map([...window.BW_ARCHIVED_PRODUCTS,...prior.filter(p=>!visible.some(x=>x.id===p.id))].map(p=>[p.id,{...p,archived:true}])).values()];
window.BW_PRODUCTS=visible;

// Eight distinct shared Invisible Battles portraits, each in both fabric colours.
for(const collection of ['heart-angel','fallen-angel']){
 const line=window.BW_PRODUCTS.filter(p=>p.collection===collection&&p.category==='characters');
 const eighth={...line[0],id:(collection==='heart-angel'?'heart-':'')+'char-vitality',name:'Invisible Battles – Vitality',description:'Original portrait celebrating visible difference and individuality. A mixed-race young person with vitiligo, signature crimson and silver wings and the original back-print message. Discreet BW script front monogram.',defaultColour:'White'};
 window.BW_PRODUCTS.splice(window.BW_PRODUCTS.indexOf(line.at(-1))+1,0,eighth);
 [...line,eighth].forEach((p,i)=>{
  const row=Math.floor(i/2),offset=(i%2)*768;
  p.asset='invisible-8';p.rect=[offset,row*256,384,256];
  p.colours=['Black','White'];p.referenceColour=undefined;p.fullCollection=false;
  p.colourViews=Object.fromEntries(['Black','White'].map((c,j)=>{
   const r=[offset+j*384,row*256,384,256];return [c,{asset:'invisible-8',rect:r,views:{'Back artwork':r}}];
  }));
  p.planned=false;p.character=false;p.sharedLine=true;
 });
}

// Matching accessory photography, same shape and angle; only motif and colour vary.
const accRows=[[0,219],[219,187],[406,144],[550,208],[758,266]];
for(const p of window.BW_PRODUCTS.filter(p=>p.category==='accessories')){
 const i=accOrder.indexOf(getBase(p)), [y,h]=accRows[i],offset=p.collection==='heart-angel'?768:0;
 p.asset='accessories-matched';p.rect=[offset,y,384,h];p.planned=false;p.fullCollection=false;p.referenceColour=undefined;
 p.colourViews=Object.fromEntries(['Black','White'].map((c,j)=>{const r=[offset+j*384,y,384,h];return[c,{asset:p.asset,rect:r,views:{'Product view':r}}]}));
 const names=['BW Baseball Cap','BW Bucket Hat','BW Wristband','BW Sweatband Set','BW Crew Socks'];
 p.name=names[i];p.description=['Adjustable baseball cap','Bucket hat','Silicone wristband','Fabric headband and two wrist sweatbands','Pair of crew socks'][i]+'. Small BW script and gold halo with '+(p.collection==='heart-angel'?'joined Heart Angel wings.':'separate Fallen Angel wings.')+' Material and dimensions subject to sampling.';
 if(i===2||i===3)p.sizes=['One size'];
}

// Five matched swimwear concepts in both fabric colours and both wing motifs.
const swimRows=[[0,186],[186,208],[394,199],[593,209],[802,222]];
for(const p of window.BW_PRODUCTS.filter(p=>p.category==='swim')){
 const i=swimOrder.indexOf(getBase(p)), [y,h]=swimRows[i],offset=p.collection==='heart-angel'?768:0;
 p.asset='swim-matched';p.rect=[offset,y,384,h];p.planned=false;p.fullCollection=false;p.referenceColour=undefined;
 p.colourViews=Object.fromEntries(['Black','White'].map((c,j)=>{const x=offset+j*384,r=[x,y,384,h];return[c,{asset:p.asset,rect:r,views:{'Front':[x,y,192,h],'Back':[x+192,y,192,h]}}]}));
 p.fit=(i===0||i===3)?"Men's":"Women's";
 p.name=['Men’s Swim Trunks','Sporty Bikini Set','Women’s Swimsuit','Men’s Modest Swimwear','Women’s Modest Swimwear'][i];
 p.description=['Swim trunks with branded waistband and discreet script monogram.','Two-piece sporty bikini with branded underbust and waistband.','Sporty one-piece swimsuit with contrast seam piping and a discreet chest monogram.','Long-sleeve fitted rashguard with matching long swim shorts for greater coverage.','Long-sleeve swim tunic, full-length leggings and matching swim hood for full coverage.'][i]+' '+(p.collection==='heart-angel'?'Silver and crimson wings joined in a heart on the back.':'Separate silver feather and crimson angular wings on the back.')+' Quick-dry swim fabric proposed; composition, fit and any sun-protection rating subject to sampling and testing.';
 p.wingChoice=false;p.launch='coming';
}

/* Mini Battles: child-specific pre-order interest, no adult imagery substituted. */
window.BW_CATEGORIES.splice(window.BW_CATEGORIES.findIndex(c=>c[0]==='accessories'),0,['kids','Mini Battles · Kids']);
for(const collection of ['heart-angel','fallen-angel']){
 const wing=collection==='heart-angel'?'Silver and crimson wings joined in a heart.':'Separate silver angel and crimson devil wings.';
 const common={collection,category:'kids',fit:'Unisex',colours:['Black','White'],sizes:['3–4 years','5–6 years','7–8 years','9–10 years','11–12 years','13–14 years'],launch:'preorder',planned:false,fullCollection:false,defaultColour:'Black'};
 window.BW_PRODUCTS.push({...common,id:collection+'-kids-tracksuit',name:'Kids’ Unisex Tracksuit',price:44.99,description:'Matching hoodie and joggers with discreet BW halo emblem and signature wings on the back and legs. '+wing+' Child-specific fit and artwork subject to sampling.'},{...common,id:collection+'-kids-swimsuit',name:'Kids’ Unisex UV Swim Costume',price:29.99,description:'Long-sleeved high-neck rashguard and matching knee-length swim shorts, with discreet BW halo emblem and small wing emblem on the upper back. '+wing+' Target UPF 50+ fabric; sun protection rating is not yet tested or certified. Final fit and fabric subject to sampling.'});
}

/* Real collection-specific children's concept boards. */
for(const p of window.BW_PRODUCTS.filter(p=>p.category==='kids')){
 const col=(p.id.endsWith('swimsuit')?2:0)+(p.collection==='fallen-angel'?1:0);
 const boundaries=[0,443,887,1330,1774], rows=[0,443,887];
 p.asset='kids-collection';p.planned=false;p.fullCollection=false;
 p.colourViews=Object.fromEntries(['Black','White'].map((colour,j)=>{
  const x=boundaries[col]+2,y=rows[j]+2,w=boundaries[col+1]-boundaries[col]-4,h=rows[j+1]-rows[j]-4;
  const m=Math.floor(w/2);
  return [colour,{asset:p.asset,rect:[x,y,w,h],views:{'Front':[x,y,m,h],'Back':[x+m,y,w-m,h]}}];
 }));
 p.rect=p.colourViews.Black.rect;
}

/* Placement revision: collection-specific design previews and selectable trouser options. */
window.BW_ASSET_WIDTHS={'kids-collection':1774,'kids-pocket-v2':1774,'kids-wings-v2':1774,'mens-gym-swim-logo-v3':1254,'jogger-options-v2':1774};
const placementSheet=(asset,xs,ys,col,row)=>{
 const x=xs[col]+2,y=ys[row]+2,w=xs[col+1]-xs[col]-4,h=ys[row+1]-ys[row]-4,m=Math.floor(w/2);
 return {asset,rect:[x,y,w,h],views:{Front:[x,y,m,h],Back:[x+m,y,w-m,h]}};
};
const wideX=[0,443,887,1330,1774],wideY=[0,443,887];
const menX=[0,313,626,940,1254],menY=[0,313,627,940,1254];
const legOptionNames=['Wings down outer legs','Rear-pocket emblem'];
const variantPair=fn=>Object.fromEntries(['Black','White'].map((colour,i)=>[colour,fn(i)]));
const usePlacement=(p,variants)=>{
 p.colourViews=variants;p.asset=variants.Black.asset;p.rect=variants.Black.rect;p.views=variants.Black.views;
 p.planned=false;p.fullCollection=false;p.referenceColour=undefined;p.useArtworkOnly=true;
};
for(const p of window.BW_PRODUCTS){
 const heart=p.collection==='heart-angel',motif=heart?'Silver and crimson wings joined in a heart.':'Separate silver feathered angel and crimson angular devil wings.';
 if(p.category==='kids'){
  const tracks=p.id.endsWith('tracksuit'),col=(tracks?0:2)+(heart?0:1);
  usePlacement(p,variantPair(i=>placementSheet('kids-wings-v2',wideX,wideY,col,i)));
  if(tracks){
   p.wingChoice=true;p.wingOptions=legOptionNames;p.trouserFullSet=true;
   p.trouserViews={
    [legOptionNames[0]]:p.colourViews,[legOptionNames[1]]:variantPair(i=>placementSheet('kids-pocket-v2',wideX,wideY,col,i))
   };
   p.description='Matching zip hoodie and joggers. Large signature wings on the hoodie back, discreet BW halo logo on the chest. Choose large wings down the outer leg seams or plain joggers with a small wing emblem on a rear patch pocket. No front thigh wing emblem. '+motif+' Fit and artwork subject to sampling.';
  }else{
   p.description='Long-sleeved high-neck rashguard and matching swim shorts. Large signature wings across the top back, small BW chest logo, small emblem on a rear shorts pocket only. No wings on the front or across the shorts. '+motif+' Target UPF 50+ fabric; sun protection rating not yet tested or certified. Fit and fabric subject to sampling.';
  }
 }
 if(p.category==='tracksuits'){
  p.wingChoice=true;p.wingOptions=legOptionNames;
  p.trouserViews=Object.fromEntries(legOptionNames.map((option,j)=>[option,variantPair(i=>placementSheet('jogger-options-v2',wideX,wideY,(heart?0:2)+(j===0?1:0),i))]));
  p.description=p.description.replace(/chest and front pocket/gi,'chest and a small BW front logo').replace(/Signature wings follow the outer side seams of the joggers; BATTLES WITHIN lettering remains at the cuffs\./i,'Choose large wings wrapping down the outer leg seams or a single small wing emblem on a rear patch pocket. Front trouser panels remain plain except a discreet BW logo.');
 }
 if((p.category==='gym'&&p.fit==="Men's")||(p.category==='swim'&&p.fit==="Men's")){
  const col=p.category==='gym'?(p.id.endsWith('tee-shorts')?0:1):p.id.includes('modest-men')?2:3;
  usePlacement(p,variantPair(i=>placementSheet('mens-gym-swim-logo-v3',menX,menY,col,(heart?0:2)+i)));
  if(p.category==='gym'){
   p.description=(col===0?'Fitted short sleeve training T-shirt':'Sleeveless fitted training vest')+' and matching knee-length training shorts. Large wings on the top back; discreet BW chest logo. Shorts have a single rear patch pocket with a small collection emblem and plain front panels except a small BW logo. '+motif+' Fabric and artwork subject to sampling.';
  }else{
   p.description=(col===2?'Long sleeve high-neck swim rashguard with large wings across the back and matching knee-length shorts.':'Knee-length swim trunks.')+' A single rear patch pocket carries a small collection-specific wing emblem. No large artwork on the shorts; clean front panels. '+motif+' Quick-dry swim fabric, fit and specifications subject to sampling.';
  }
 }
}

window.BW_ASSET_WIDTHS['womens-swim-v2']=1159;
for(const p of window.BW_PRODUCTS.filter(p=>p.category==='swim'&&p.fit==="Women's")){
 const heart=p.collection==='heart-angel',col=p.id.includes('bikini')?0:p.id.includes('modest-women')?2:1;
 usePlacement(p,variantPair(i=>placementSheet('womens-swim-v2',[0,367,706,1159],[0,339,679,1018,1358],col,(heart?0:2)+i)));
 const motif=heart?'Heart Angel silver and crimson heart-wing emblem.':'Fallen Angel silver feather and crimson devil-wing emblem.';
 p.description=(col===0?'Sporty bikini with small BW chest script and a small collection emblem at the centre back of the bikini bottoms, just below the waistband. No broad wings or side graphics.':col===1?'Sporty one-piece swimsuit with small BW chest logo and a discreet collection emblem centred on the upper back. No large lower-back artwork.':'Long-sleeved modest swim tunic, full-length swim leggings and matching hood. Large collection wings across the back of the tunic; small emblem centred on rear leggings waistband.')+' '+motif+' Quick-dry fabric, fit and specifications subject to sampling.';
}
