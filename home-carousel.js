'use strict';
// One continuous, synchronized cycle, with no manual selection or hover pause.
(() => {
 const carousel=document.getElementById('home-model-carousel');
 const label=document.getElementById('home-scene-label');
 if(!carousel)return;
 const slides=[...carousel.querySelectorAll('[data-home-slide]')];
 const indexes=[...new Set(slides.map(s=>Number(s.dataset.homeSlide)))];
 if(!indexes.length)return;
 let index=0;
 const ready=next=>slides.filter(s=>Number(s.dataset.homeSlide)===next).every(s=>[...s.querySelectorAll('img')].every(img=>img.complete&&img.naturalWidth>0));
 function show(next){
  if(!ready(next))return false;
  index=next;
  slides.forEach(s=>s.classList.toggle('is-active',Number(s.dataset.homeSlide)===index));
  carousel.dataset.activeView=String(index);
  if(label)label.textContent=slides.find(s=>Number(s.dataset.homeSlide)===index).dataset.scene;
  return true;
 }
 carousel.dataset.activeView='0';
 // No hover, click, focus or scroll pauses. Keep the current photo if a
 // connection is slow; subsequent intervals automatically retry.
 setInterval(()=>{
  if(document.hidden)return;
  for(let offset=1;offset<indexes.length;offset++){
   if(show(indexes[(indexes.indexOf(index)+offset)%indexes.length]))break;
  }
 },3000);
})();
