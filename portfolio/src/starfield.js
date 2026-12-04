// Source for js/starfield.js. Rebuild after editing:
//   npx esbuild src/starfield.js --bundle --minify --format=esm --outfile=js/starfield.js
import {
  Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, Float32BufferAttribute,
  Points, ShaderMaterial, AdditiveBlending, Color,
} from "three";

const canvas = document.getElementById("stars");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function start() {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "low-power" });
  } catch {
    return; // No WebGL: the CSS gradient background stays.
  }
  const dpr = Math.min(devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 2000);
  camera.position.z = 0;

  const mobile = innerWidth < 760;
  const COUNT = mobile ? 1400 : 3200;
  const pos = new Float32Array(COUNT * 3);
  const size = new Float32Array(COUNT);
  const col = new Float32Array(COUNT * 3);
  const phase = new Float32Array(COUNT);
  const white = new Color("#ffffff"), purple = new Color("#c084fc"), blue = new Color("#93c5fd");

  for (let i = 0; i < COUNT; i++) {
    // Spread stars in a thick shell around the camera.
    const r = 250 + Math.random() * 750;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th);
    pos[i * 3 + 2] = r * Math.cos(ph);
    const big = Math.random() < 0.035;
    size[i] = big ? 3.2 + Math.random() * 2.5 : 0.9 + Math.random() * 1.6;
    const c = Math.random() < 0.12 ? purple : Math.random() < 0.08 ? blue : white;
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    phase[i] = Math.random() * Math.PI * 2;
  }

  const geo = new BufferGeometry();
  geo.setAttribute("position", new Float32BufferAttribute(pos, 3));
  geo.setAttribute("size", new Float32BufferAttribute(size, 1));
  geo.setAttribute("color", new Float32BufferAttribute(col, 3));
  geo.setAttribute("phase", new Float32BufferAttribute(phase, 1));

  const mat = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uDpr: { value: dpr } },
    vertexShader: `
      attribute float size; attribute vec3 color; attribute float phase;
      uniform float uTime; uniform float uDpr;
      varying vec3 vColor; varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = size * uDpr * (420.0 / -mv.z);
        vColor = color;
        vAlpha = 0.55 + 0.45 * sin(uTime * 1.3 + phase);
      }`,
    fragmentShader: `
      varying vec3 vColor; varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.0, d);
        a = pow(a, 1.6);
        gl_FragColor = vec4(vColor, a * vAlpha);
      }`,
  });

  const stars = new Points(geo, mat);
  scene.add(stars);

  let mx = 0, my = 0, tx = 0, ty = 0, scrollT = 0;
  addEventListener("pointermove", (e) => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  addEventListener("scroll", () => { scrollT = scrollY; }, { passive: true });

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  };
  addEventListener("resize", resize);
  resize();

  let last = performance.now(), running = true;
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) { last = performance.now(); requestAnimationFrame(frame); }
  });

  function frame(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    mat.uniforms.uTime.value = now / 1000;
    stars.rotation.y += dt * 0.012;
    stars.rotation.x = scrollT * 0.00012;
    tx += (mx - tx) * 0.04; ty += (my - ty) * 0.04;
    camera.rotation.y = -tx * 0.05;
    camera.rotation.x = -ty * 0.05;
    renderer.render(scene, camera);
    if (!reduced) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

start();
