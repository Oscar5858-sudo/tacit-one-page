(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const three = document.createElement('script'); three.type = 'module'; three.src = 'three-scenes.js'; document.head.appendChild(three);
  const topbar = document.querySelector('.topbar');
  addEventListener('scroll', () => topbar.classList.toggle('scrolled', scrollY > 24), { passive: true });
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');
  toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = `${Math.min((i % 4) * 70, 210)}ms`; observer.observe(el); });
  const canvas = document.querySelector('#field'); if (!canvas || reduced) return;
  const ctx = canvas.getContext('2d'); let w, h, particles = [], pointer = { x: .7, y: .5 };
  const resize = () => { const dpr = Math.min(devicePixelRatio || 1, 2); w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); const count = Math.min(120, Math.floor(w * h / 12000)); particles = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, z: .25 + Math.random() * .75, r: .25 + Math.random() * .8, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .08 })); };
  const draw = () => { ctx.clearRect(0, 0, w, h); particles.forEach(p => { p.x += p.vx; p.y += p.vy; if (p.x < 0) p.x = w; if (p.x > w) p.x = 0; if (p.y < 0) p.y = h; if (p.y > h) p.y = 0; const dx = (pointer.x - .5) * 18 * p.z, dy = (pointer.y - .5) * 18 * p.z; ctx.beginPath(); ctx.arc(p.x + dx, p.y + dy, p.r, 0, Math.PI * 2); ctx.fillStyle = `rgba(210,238,220,${.15 + p.z * .35})`; ctx.fill(); }); requestAnimationFrame(draw); };
  addEventListener('resize', resize); addEventListener('pointermove', e => { pointer.x = e.clientX / innerWidth; pointer.y = e.clientY / innerHeight; }, { passive: true }); resize(); draw();
})();
