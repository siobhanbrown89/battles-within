'use strict';
// Both collections share a single view selector and interval so the wing
// motifs are always compared at the same gender and camera orientation.
(() => {
 const carousel=document.getElementById('home-model-carousel');
 const home=document.getElementById('home-view');
 const choices=[...document.querySelectorAll('[data-home-view]')];
 const slides=carousel?[...carousel.querySelectorAll('[data-home-slide]')]:[];
 const toggle=document.getElementById('home-carousel-toggle');
 const toggleText=document.getElementById('home-carousel-toggle-text');
 if(!carousel||!home||!choices.length||!slides.length||!toggle||!toggleText)return;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,paused=motion.matches,hovered=false,focused=false,timer=null,requestSerial=0;
 const VIEW_TIME=3000;
 const ready=next=>slides.filter(s=>Number(s.dataset.homeSlide)===next).every(s=>[...s.querySelectorAll('img')].every(img=>img.complete&&img.naturalWidth>0));
 function show(next){
  if(!ready(next))return false;
  index=(next+choices.length)%choices.length;
  slides.forEach(s=>s.classList.toggle('is-active',Number(s.dataset.homeSlide)===index));
  choices.forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.homeView)===index)));
  carousel.dataset.activeView=String(index);
  return true;
 }
 function updateToggle(){
  toggle.setAttribute('aria-label',paused?'Play model carousel':'Pause model carousel');
  toggle.setAttribute('aria-pressed',String(paused));
  toggleText.textContent=paused?'Play':'Pause';
  toggle.querySelector('.carousel-pause-icon').textContent=paused?'▶':'Ⅱ';
 }
 function restart(){
  clearInterval(timer);timer=null;
  if(!paused&&!hovered&&!focused&&!home.hidden&&!document.hidden){
   timer=setInterval(()=>show((index+1)%choices.length),VIEW_TIME);
  }
 }
 choices.forEach(b=>b.addEventListener('click',()=>{
  const next=Number(b.dataset.homeView),request=++requestSerial;
  if(!show(next)){
   // The companion images preload with the page. Keep the current slide if
   // network loading has not completed, rather than presenting blank pictures.
   Promise.all(slides.filter(s=>Number(s.dataset.homeSlide)===next).flatMap(s=>[...s.querySelectorAll('img')]).map(img=>img.decode().catch(()=>{}))).then(()=>{if(paused&&request===requestSerial)show(next);});
  }
  paused=true;updateToggle();restart();
 }));
 toggle.addEventListener('click',()=>{requestSerial++;paused=!paused;updateToggle();restart()});
 carousel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;restart()}});
 carousel.addEventListener('pointerleave',()=>{hovered=false;restart()});
 carousel.addEventListener('focusin',()=>{focused=true;restart()});
 carousel.addEventListener('focusout',e=>{focused=carousel.contains(e.relatedTarget);restart()});
 document.addEventListener('visibilitychange',restart);
 window.addEventListener('hashchange',restart);
 motion.addEventListener?.('change',e=>{if(e.matches){paused=true;updateToggle();restart()}});
 carousel.dataset.activeView='0';
 updateToggle();restart();
})();

