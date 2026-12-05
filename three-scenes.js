/* Real 3D layer for the Tacit explainer.
   Replaces the flat CSS placeholders (hero core, TAC sphere) with WebGL objects.
   Three.js is loaded from a CDN on demand. If WebGL or the CDN is unavailable,
   nothing is touched and the original CSS illustrations stay exactly as they are. */
(async () => {
  const CDN = 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
  const heroHost = document.querySelector('.hero-object');
  const tokenHost = document.querySelector('.token-visual');
  if (!heroHost && !tokenHost) return;

  let gl = false;
  try {
    const probe = document.createElement('canvas');
    gl = !!(window.WebGLRenderingContext && (probe.getContext('webgl') || probe.getContext('experimental-webgl')));
  } catch (e) { gl = false; }
  if (!gl) return;

  let THREE;
  try { THREE = await import(CDN); } catch (e) { return; }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = matchMedia('(max-width: 768px)').matches;
  const dprCap = mobile ? 1.5 : 2;
  const rad = d => d * Math.PI / 180;

  const style = document.createElement('style');
  style.textContent =
    '.tacit-3d{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}' +
    '.webgl-on .hero-object .core,.webgl-on .hero-object .halo{display:none}' +
    '.webgl-on .hero-object .orbit-label{z-index:2}' +
    '.webgl-on .token-visual .token-orbit{display:none}' +
    '.webgl-on .token-visual .token-disc{background:none;border:0;box-shadow:none;z-index:2}' +
    '.webgl-on .token-visual .token-disc span{text-shadow:0 6px 26px rgba(20,32,6,.35)}';
  document.head.appendChild(style);
  document.documentElement.classList.add('webgl-on');

  /* One tiny equirectangular gradient used as a reflection probe for both scenes. */
  const envMap = (() => {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 64;
    const g = c.getContext('2d');
    const base = g.createLinearGradient(0, 0, 0, 64);
    base.addColorStop(0, '#f4ffe2');
    base.addColorStop(.42, '#9fc06f');
    base.addColorStop(1, '#0b1208');
    g.fillStyle = base; g.fillRect(0, 0, 128, 64);
    const spot = g.createRadialGradient(36, 14, 0, 36, 14, 26);
    spot.addColorStop(0, 'rgba(255,255,255,.95)');
    spot.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = spot; g.fillRect(0, 0, 128, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  })();

  const scenes = [];

  const mount = (host, build) => {
    const canvas = document.createElement('canvas');
    canvas.className = 'tacit-3d';
    canvas.setAttribute('aria-hidden', 'true');
    host.insertBefore(canvas, host.firstChild);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setClearAlpha(0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, .1, 60);
    const api = build(scene, camera);
    const entry = { renderer, scene, camera, update: api.update, visible: true };

    const resize = () => {
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (api.layout) api.layout(w, h, 2 * camera.position.z * Math.tan(rad(camera.fov / 2)));
      renderer.render(scene, camera);
    };
    resize();

    if (window.ResizeObserver) new ResizeObserver(resize).observe(host);
    else addEventListener('resize', resize, { passive: true });

    if (window.IntersectionObserver) {
      new IntersectionObserver(es => es.forEach(e => { entry.visible = e.isIntersecting; }), { rootMargin: '150px' }).observe(host);
    }

    scenes.push(entry);
  };

  /* Hero: a lit, reflective core cube with real edges and three orbital rings. */
  if (heroHost) mount(heroHost, (scene, camera) => {
    camera.position.set(0, 0, 7);
    scene.add(new THREE.AmbientLight(0xdff2c8, .9));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight(0x83e9ff, 1.3); rim.position.set(4, -2, -3); scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);

    const shell = new THREE.Mesh(
      new THREE.BoxGeometry(2, 2, 2),
      new THREE.MeshStandardMaterial({ color: 0x9ad24f, metalness: .75, roughness: .25, envMap, envMapIntensity: .85, transparent: true, opacity: .3, depthWrite: false })
    );
    shell.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(shell.geometry),
      new THREE.LineBasicMaterial({ color: 0xb9ff66, transparent: true, opacity: .9 })
    ));

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(.78, mobile ? 0 : 1),
      new THREE.MeshStandardMaterial({ color: 0xb9ff66, metalness: .55, roughness: .3, flatShading: true, emissive: 0x24400c, emissiveIntensity: .9, envMap, envMapIntensity: .6 })
    );

    const rings = new THREE.Group();
    [[1.95, 0xffffff, .22, [rad(72), 0, 0]], [2.45, 0x83e9ff, .3, [rad(20), rad(70), 0]], [2.15, 0xb9ff66, .35, [rad(66), 0, rad(58)]]]
      .forEach(spec => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(spec[0], .009, 3, mobile ? 72 : 120),
          new THREE.MeshBasicMaterial({ color: spec[1], transparent: true, opacity: spec[2] })
        );
        ring.rotation.set(spec[3][0], spec[3][1], spec[3][2]);
        rings.add(ring);
      });

    group.add(shell, core, rings);

    let t = 0;
    return {
      layout: (w, h, visible) => { group.scale.setScalar(Math.min(w, h) / h * visible / 6); },
      update: dt => {
        t += dt;
        group.rotation.y += dt * .22;
        group.rotation.x = Math.sin(t * .35) * .22;
        rings.rotation.z -= dt * .12;
        core.rotation.y -= dt * .3;
      }
    };
  });

  /* Section 04: the TAC sphere as an actual lit, reflective 3D object. */
  if (tokenHost) mount(tokenHost, (scene, camera) => {
    camera.position.set(0, 0, 4.2);
    scene.add(new THREE.AmbientLight(0xffffff, .65));
    const key = new THREE.DirectionalLight(0xffffff, 2.6); key.position.set(-2.4, 3.2, 3); scene.add(key);
    const fill = new THREE.DirectionalLight(0xd9ffb0, 1.1); fill.position.set(3, -1.6, 1.4); scene.add(fill);
    const rim = new THREE.DirectionalLight(0x9fd45a, 1.4); rim.position.set(.5, -2.5, -3); scene.add(rim);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(1, mobile ? 32 : 56, mobile ? 20 : 36),
      new THREE.MeshStandardMaterial({ color: 0x9fcf5a, metalness: .68, roughness: .2, envMap, envMapIntensity: 1.2 })
    );
    scene.add(sphere);

    const disc = tokenHost.querySelector('.token-disc');
    let t = 0;
    return {
      layout: (w, h, visible) => {
        const target = disc && disc.offsetWidth ? disc.offsetWidth : Math.min(w, h) * .62;
        sphere.scale.setScalar(Math.min(target / h, 1) * visible / 2 * 1.06);
      },
      update: dt => {
        t += dt;
        sphere.rotation.y += dt * .18;
        sphere.rotation.x = Math.sin(t * .3) * .12;
        sphere.position.y = Math.sin(t * .6) * .03;
      }
    };
  });

  if (reduced) {
    scenes.forEach(s => s.renderer.render(s.scene, s.camera));
    return;
  }

  let last = performance.now();
  const tick = now => {
    const dt = Math.min((now - last) / 1000, .05);
    last = now;
    if (!document.hidden) {
      for (let i = 0; i < scenes.length; i++) {
        const s = scenes[i];
        if (!s.visible) continue;
        s.update(dt);
        s.renderer.render(s.scene, s.camera);
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
