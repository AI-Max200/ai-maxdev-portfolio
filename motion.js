(() => {
  const gsap = window.gsap;
  if (!gsap) return;
  const media = gsap.matchMedia();
  const motion = '(prefers-reduced-motion: no-preference)';
  if ('IntersectionObserver' in window) media.add(motion, context => {
    context.add('reveal', nodes => {
      gsap.from(nodes, {
        y:12, opacity:0, duration:.6, stagger:.08, ease:'expo.out',
        clearProps:'transform,opacity'
      });
    });
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).map(e => e.target);
      visible.forEach(node => observer.unobserve(node));
      if (visible.length) context.reveal(visible);
    });
    document.querySelectorAll('main>h1,.intro,.desk,.listing,.bio,.history,.case,.story,.reading section,.channel')
      .forEach(node => observer.observe(node));
    return () => observer.disconnect();
  });

  const desk = document.querySelector('.desk');
  if (!desk) return;
  media.add(motion + ' and (hover:hover) and (pointer:fine)', () => {
    const eyes = desk.querySelector('.eyes');
    const x = gsap.quickTo(eyes,'x',{duration:.42,ease:'power3.out'});
    const y = gsap.quickTo(eyes,'y',{duration:.42,ease:'power3.out'});
    const sparkle = gsap.to(desk.querySelector('.spark'),{
      scale:1.06, transformOrigin:'50% 50%', duration:.45, paused:true
    });
    const controller = new AbortController();
    const options = {signal:controller.signal};
    function reset(){ x(0); y(0); sparkle.reverse(); }
    document.addEventListener('pointermove', e => {
      const rect = desk.getBoundingClientRect();
      if (rect.bottom < 0) return;
      const dx = e.clientX - rect.left - rect.width * .42;
      const dy = e.clientY - rect.top - rect.height * .37;
      const distance = Math.max(130,Math.hypot(dx,dy));
      x(6*dx/distance);
      y(4*dy/distance);
    },options);
    desk.addEventListener('pointerenter',()=>sparkle.play(),options);
    desk.addEventListener('pointerleave',()=>sparkle.reverse(),options);
    document.addEventListener('pointerleave',reset,options);
    window.addEventListener('blur',reset,options);
    return () => controller.abort();
  });
})();
