(() => {
  const button = document.querySelector('.principles');
  if (!button || !window.gsap || button.children.length < 2) return;
  const lines = [...button.children];
  const titles = lines.map(line => line.textContent);
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const loop = gsap.timeline({repeat:-1,paused:true});
  const stops = [];
  for (const line of lines) {
    const chars = Array.from(line.textContent, char => {
      const span = document.createElement('span');
      span.textContent = char;
      return span;
    });
    line.replaceChildren(...chars);
    gsap.set(chars,{autoAlpha:0,y:6});
    gsap.set(line,{visibility:'visible'});
    const start = loop.duration();
    loop.to(chars,{autoAlpha:1,y:0,duration:.44,stagger:.04,ease:'power2.out'});
    stops.push({start,readable:loop.duration()+.1});
    loop.to(chars,{autoAlpha:0,y:-7,duration:.33,stagger:.03,ease:'power2.in'},'+=3');
  }
  function play(enabled) {
    if (enabled) loop.play();
    else loop.pause(stops.filter(s=>s.start<=loop.time()).pop().readable);
    button.setAttribute('aria-label',titles.join('')+(enabled?'暂停轮播':'继续轮播'));
  }
  play(!preference.matches);
  button.disabled=false;
  button.addEventListener('click',()=>play(loop.paused()));
  preference.addEventListener('change',()=>play(!preference.matches));
})();
