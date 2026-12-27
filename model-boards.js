// Only full-length model photography is used in the catalogue.
// Original product artwork remains available as a separate design reference.
window.BW_PRODUCT_MODELS={};
const modelRows=(asset,rows,height=512)=>rows.forEach((ids,row)=>ids.forEach(id=>{
 window.BW_PRODUCT_MODELS[id]={asset:'model-'+asset,row,height,fullLength:true};
}));
modelRows('gym-men',[['gym-tee'],['gym-tank']]);
modelRows('gym-women',[['gym-bra','gym-legging-black']]);
modelRows('sleepwear',[['pyjama-black'],['gown-black']]);
modelRows('denim-dress',[['denim-jacket-black'],['dress-black']]);
// Accessories are deliberately shown using their garment-only illustrations.
modelRows('gym-fallen-extras',[['gym-crop'],['gym-shorts']]);
modelRows('gym-fallen-hot-pants',[['fallen-angel-hot-pants']],1024);
modelRows('gym-heart-men',[['heart-gym-tee'],['heart-gym-tank']]);
modelRows('gym-heart-women',[['heart-gym-bra','heart-gym-legging-black'],['heart-gym-crop']]);
modelRows('gym-heart-mens-shorts',[['heart-gym-shorts']],1024);
modelRows('gym-heart-shorts',[[],['heart-angel-hot-pants']]);
modelRows('casual-fallen-tees',[['sig-short'],['sig-long']]);
modelRows('casual-fallen-women-tees',[['women-tee-short'],['women-tee-long']]);
modelRows('casual-fallen-crops',[['women-crop-short'],['women-crop-long']]);
modelRows('casual-heart-crops',[['heart-women-crop-short'],['heart-women-crop-long']]);
modelRows('casual-heart-denim',[['heart-denim-jacket-black'],['heart-dress-black']]);
modelRows('casual-fallen-cargo',[['cargo-mens-black'],['cargo-womens-black']]);
modelRows('casual-heart-tees',[['heart-sig-short'],['heart-sig-long']]);
modelRows('casual-heart-sleep',[['heart-pyjama-black'],['heart-gown-black']]);

// Full-length, four-column, black/ivory tracksuit contact sheets.
// The catalogue uses this explicit allowlist to avoid substituting flat artwork.
window.BW_VALID_MODEL_BOARDS=Object.freeze([
 'tracksuits','track-love','high-collar','high-love',
 'crop-original','crop-love','crew-original','crew-love'
]);

// Coordinated gym sets: the same complete lower garment across each pair.
modelRows('gym-set-fallen-men', [['fallen-angel-gym-set-tee-shorts'],['fallen-angel-gym-set-vest-shorts']]);
modelRows('gym-set-heart-men', [['heart-angel-gym-set-tee-shorts'],['heart-angel-gym-set-vest-shorts']]);
modelRows('gym-set-fallen-women-shorts',[['fallen-angel-gym-set-crop-shorts'],['fallen-angel-gym-set-racer-shorts']]);
modelRows('gym-set-heart-women-shorts-v2',[['heart-angel-gym-set-crop-shorts'],['heart-angel-gym-set-racer-shorts']]);
modelRows('gym-fallen-extras',[['fallen-angel-gym-set-crop-leggings']]);
modelRows('gym-women',[['fallen-angel-gym-set-racer-leggings']]);
modelRows('gym-heart-women',[['heart-angel-gym-set-racer-leggings'],['heart-angel-gym-set-crop-leggings']]);

// Both swim ranges use matching front/rear studio model photographs.
// Keep the garment-only artwork in the detail viewer as a design reference.
for(const collection of ['heart-angel','fallen-angel']){
 const swim=window.BW_PRODUCTS.filter(p=>p.collection===collection&&p.category==='swim');
 const heart=collection==='heart-angel';
 modelRows(heart?'swim-heart':'swim',swim.slice(0,2).map(p=>[p.id]));
 modelRows(heart?'swim-heart-extended':'swim-fallen-extended',swim.slice(2).map(p=>[p.id]));
}
