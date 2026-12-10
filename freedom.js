'use strict';
/* Ambient motion: built in, starts by itself, no buttons (Dad 2026-12-10).
   - plays on load, on canplay, when scrolled into view, when the tab returns, and on the first touch/scroll/key anywhere
   - if the browser refuses to play muted video (iPhone Low Power Mode etc.), the hero swaps to a same-footage animated image
   - the small dot still lets a visitor pause */
(function(){
 const gestures=['touchstart','pointerdown','click','keydown','scroll','wheel'];
 document.querySelectorAll('[data-ambient-video]').forEach(film=>{
  const button=document.querySelector('[data-video-toggle="'+film.id+'"]');
  const fallbackSrc=film.getAttribute('data-fallback');
  let manuallyPaused=false,visible=false,usingFallback=false,started=false,img=null;
  film.muted=true;film.defaultMuted=true;film.setAttribute('muted','');film.playsInline=true;film.setAttribute('webkit-playsinline','');
  function refresh(){if(!button)return;const paused=usingFallback?(img&&img.dataset.paused==='1'):film.paused;button.setAttribute('aria-pressed',String(!!paused));button.textContent=paused?'Play motion ▷':'Pause motion Ⅱ';button.setAttribute('aria-label',(paused?'Play ':'Pause ')+(film.id==='hero-film'?'background motion':'older couple video'));}
  function useFallback(){
   if(usingFallback||!fallbackSrc||manuallyPaused)return;usingFallback=true;
   img=document.createElement('img');img.src=fallbackSrc;img.alt='';img.setAttribute('aria-hidden','true');img.className='ambient-fallback';img.decoding='async';
   film.after(img);film.pause();film.style.visibility='hidden';refresh();
  }
  function play(){
   if(manuallyPaused||usingFallback)return;
   const p=film.play();
   if(p&&p.then)p.then(()=>{started=true;refresh();}).catch(()=>{if(visible)useFallback();refresh();});
  }
  film.addEventListener('playing',()=>{started=true;refresh();});
  film.addEventListener('play',refresh);film.addEventListener('pause',refresh);
  ['loadedmetadata','loadeddata','canplay'].forEach(e=>film.addEventListener(e,()=>{if(visible)play();}));
  film.addEventListener('error',()=>{if(fallbackSrc)useFallback();else{film.style.visibility='hidden';if(button)button.hidden=true;}});
  const kick=()=>{if(visible&&film.paused&&!manuallyPaused)play();};
  gestures.forEach(g=>window.addEventListener(g,kick,{passive:true}));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)kick();});
  window.addEventListener('pageshow',kick);
  if(button)button.addEventListener('click',e=>{e.stopPropagation();
   if(usingFallback){const p=img.dataset.paused==='1';img.dataset.paused=p?'0':'1';img.style.visibility=p?'visible':'hidden';manuallyPaused=!p;refresh();return;}
   if(film.paused){manuallyPaused=false;play();}else{manuallyPaused=true;film.pause();}});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{visible=entry.isIntersecting;
   if(visible){if(film.preload==='none')film.preload='auto';play();
     /* if nothing is moving 3 s after it came into view, switch to the animated image */
     setTimeout(()=>{if(visible&&!started&&!manuallyPaused&&film.paused)useFallback();},3000);}
   else if(!usingFallback)film.pause();}),{threshold:0.08});
  observer.observe(film);
  refresh();
 });
})();
