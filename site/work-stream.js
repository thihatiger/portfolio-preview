export function streamMarkup(cards){
 if(!cards.length)return '<p class="showcase-empty">作品は準備中です。</p>';
 return `<div class="work-stream" data-count="${cards.length}"><div class="work-stream-viewport" role="region" aria-label="作品の展示。横にスクロールできます"><div class="work-stream-track"><div class="work-stream-group">${cards.join('')}</div></div></div></div>`;
}
export function setupWorkStream(root){
 if(!root||Number(root.dataset.count)<2)return ()=>{};
 const viewport=root.querySelector('.work-stream-viewport'),track=root.querySelector('.work-stream-track'),original=track.firstElementChild;
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,last=0,visible=false,focused=false,touching=false,settling=false,touchTimer=0,cycle=0,disposed=false;
 const canRun=()=>!disposed&&visible&&!document.hidden&&!motion.matches&&!focused&&!touching&&!settling&&cycle>0;
 const stop=()=>{cancelAnimationFrame(frame);frame=0;last=0};
 const tick=now=>{if(!canRun()){stop();return}if(last){const step=Math.min(now-last,50)*.024;viewport.scrollLeft=(viewport.scrollLeft+step)%cycle}last=now;frame=requestAnimationFrame(tick)};
 const sync=()=>{stop();if(canRun())frame=requestAnimationFrame(tick)};
 const rebuild=()=>{
  stop();for(const clone of track.querySelectorAll('[data-stream-copy]'))clone.remove();
  cycle=original.getBoundingClientRect().width;
  if(!motion.matches&&cycle>0){const copies=Math.ceil(viewport.clientWidth/cycle)+1;for(let i=0;i<copies;i++){const clone=original.cloneNode(true);clone.dataset.streamCopy='';clone.setAttribute('aria-hidden','true');clone.querySelectorAll('a').forEach(a=>a.tabIndex=-1);track.append(clone)}}
  if(cycle>0)viewport.scrollLeft%=cycle;sync();
 };
 const focus=()=>{focused=true;sync()},blur=()=>queueMicrotask(()=>{focused=viewport.contains(document.activeElement);sync()});
 const down=e=>{if(e.pointerType==='touch'){touching=true;clearTimeout(touchTimer);sync()}};
 const settle=()=>{if(touching){touching=false;settling=true;clearTimeout(touchTimer);touchTimer=setTimeout(()=>{settling=false;sync()},2500)}sync()};
 const wheel=()=>{settling=true;clearTimeout(touchTimer);sync();touchTimer=setTimeout(()=>{settling=false;sync()},2500)};
 const visibility=()=>sync(),change=()=>rebuild();
 const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.2});observer.observe(root);
 const resize=new ResizeObserver(rebuild);resize.observe(viewport);
 viewport.addEventListener('focusin',focus);viewport.addEventListener('focusout',blur);viewport.addEventListener('pointerdown',down);viewport.addEventListener('wheel',wheel,{passive:true});
 window.addEventListener('pointerup',settle);window.addEventListener('pointercancel',settle);document.addEventListener('visibilitychange',visibility);motion.addEventListener('change',change);
 rebuild();
 return ()=>{disposed=true;stop();clearTimeout(touchTimer);observer.disconnect();resize.disconnect();viewport.removeEventListener('focusin',focus);viewport.removeEventListener('focusout',blur);viewport.removeEventListener('pointerdown',down);viewport.removeEventListener('wheel',wheel);window.removeEventListener('pointerup',settle);window.removeEventListener('pointercancel',settle);document.removeEventListener('visibilitychange',visibility);motion.removeEventListener('change',change)};
}
