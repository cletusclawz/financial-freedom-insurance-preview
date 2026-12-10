'use strict';
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-ambient-video]').forEach(film=>{
 const button=document.querySelector('[data-video-toggle="'+film.id+'"]');
 let manuallyPaused=false,manuallyAllowed=false;
 function refresh(){const paused=film.paused;button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Play motion ▷':'Pause motion Ⅱ';button.setAttribute('aria-label',(paused?'Play ':'Pause ')+(film.id==='hero-film'?'background motion':'older couple video'));}
 function play(){if((!motionPreference.matches||manuallyAllowed)&&!manuallyPaused)film.play().catch(refresh);}
 function preference(){manuallyAllowed=false;film.classList.remove('user-started-motion');if(motionPreference.matches){film.pause();}else{play();}refresh();}
 film.muted=true;
 film.addEventListener('play',refresh);film.addEventListener('pause',refresh);
 film.addEventListener('error',()=>{film.style.visibility='hidden';button.hidden=true;});
 button.addEventListener('click',()=>{if(film.paused){manuallyPaused=false;manuallyAllowed=true;film.classList.add('user-started-motion');play();}else{manuallyPaused=true;film.pause();}});
 motionPreference.addEventListener('change',preference);
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){if(film.preload==='none')film.preload='metadata';play();}else{film.pause();}}),{threshold:0.08});observer.observe(film);
 if(film.id==='hero-film')preference();else{film.pause();refresh();}
});
