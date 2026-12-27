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
