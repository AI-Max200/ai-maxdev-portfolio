(() => {
  const nav = document.querySelector('#nav');
  const gsap = window.gsap;
  const current = nav?.querySelector('[aria-current="page"]');
  if (!current || !gsap) return;

  const links = [...nav.querySelectorAll('a')];
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const key = 'max.nav.transition';

  // Carry the underline position across full page loads without delaying links.
  function previousPosition() {
    try {
      const data = JSON.parse(sessionStorage.getItem(key));
      sessionStorage.removeItem(key);
      if (data?.to === location.href && Date.now() - data.time < 3000) return data;
    } catch { /* Storage may be disabled for local files. */ }
  }
  const previous = previousPosition();
  let first = true;
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    const controller = new AbortController();
    const listen = (el, type, fn) => el.addEventListener(type, fn, {signal: controller.signal});
    const line = document.createElement('i');
    line.className = 'nav-line';
    line.setAttribute('aria-hidden', 'true');
    nav.append(line);
    nav.classList.add('enhanced');
    const labels = links.map(link => link.querySelector('span'));
    const moves = labels.map(label => ({
      x: gsap.quickTo(label, 'x', {duration:.28, ease:'power3.out'}),
      y: gsap.quickTo(label, 'y', {duration:.28, ease:'power3.out'}),
      scale: gsap.quickTo(label, 'scaleX', {duration:.12, ease:'power2.out'}),
      height: gsap.quickTo(label, 'scaleY', {duration:.12, ease:'power2.out'})
    }));
    let hovered, focused, pressed, target, boxes;

    function position(link, duration = .35) {
      if (duration && link === target) return;
      target = link;
      const {left, width} = boxes.get(link);
      gsap.killTweensOf(line);
      if (!duration) {
        gsap.set(line, {x:left, scaleX:width});
        return;
      }
      const distance = Math.abs(left - gsap.getProperty(line, 'x'));
      const extra = Math.min(18, distance * .19);
      gsap.to(line, {x:left, duration, ease:'power2.out'});
      gsap.to(line, {scaleX:width + extra, duration:duration*.36, ease:'power1.out'});
      gsap.to(line, {scaleX:width, delay:duration*.36, duration:duration*.64, ease:'power2.out'});
    }
    function measure() {
      boxes = new Map(links.map((link,i) => {
        const width = labels[i].offsetWidth;
        const center = link.offsetLeft + link.offsetWidth / 2;
        return [link, {left:center - width/2, width, center}];
      }));
      position(target || current, 0);
    }
    measure();
    if (first && previous && Number.isFinite(previous.x) && previous.width > 0) {
      gsap.set(line, {x:previous.x, scaleX:previous.width});
      target = null;
      position(current);
    }
    first = false;
    const observer = new ResizeObserver(() => {
      const box = boxes.get(target);
      if (box.width !== target.firstElementChild.offsetWidth ||
          box.center !== target.offsetLeft + target.offsetWidth / 2) measure();
    });
    observer.observe(nav);
    links.forEach(link => observer.observe(link));
    listen(window,'resize',measure);

    function restore() { position(hovered || focused || current, .45); }
    function release() {
      if (!pressed) return;
      pressed.scale(1);
      pressed.height(1);
      pressed = null;
      restore();
    }
    links.forEach((link,i) => {
      const move = moves[i];
      listen(link,'pointermove',event => {
        if (!hover.matches || event.pointerType === 'touch') return;
        hovered = link;
        position(link);
        const dx = event.clientX - nav.getBoundingClientRect().left - boxes.get(link).center;
        move.x(Math.max(-3, Math.min(3, dx * .14)));
        move.y(-2);
      });
      listen(link,'pointerleave',() => {
        move.x(0);
        move.y(0);
        if (hovered === link) {
          hovered = null;
          restore();
        }
      });
      listen(link,'focus',() => {
        if (!link.matches(':focus-visible')) return;
        focused = link;
        position(link);
      });
      listen(link,'blur',() => {
        focused = null;
        restore();
      });
      listen(link,'pointerdown',event => {
        if (event.button !== 0) return;
        pressed = move;
        move.scale(.96);
        move.height(.96);
        position(link);
      });
      listen(link,'click',event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        try {
          sessionStorage.setItem(key, JSON.stringify({
            to:link.href, time:Date.now(), x:gsap.getProperty(line,'x'),
            width:gsap.getProperty(line,'scaleX')
          }));
        } catch { /* Native navigation still works. */ }
      });
    });
    listen(nav,'pointerleave',restore);
    listen(window,'pointerup',release);
    listen(window,'pointercancel',release);
    function reset() {
      hovered = focused = null;
      moves.forEach(move => { move.x(0); move.y(0); });
      release();
      position(current,0);
    }
    listen(window,'blur',reset);
    listen(window,'pageshow',e => { if(e.persisted) reset(); });
    return () => {
      controller.abort();
      observer.disconnect();
      gsap.killTweensOf(line);
      line.remove();
      nav.classList.remove('enhanced');
    };
  });
})();
