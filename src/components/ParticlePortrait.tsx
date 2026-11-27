import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PortraitPose {
  posX: number;
  posY: number;
  posZ: number;
  rotY: number;
  rotX: number;
  scale: number;
  dispersion: number;
  pointScale: number;
  warmth: number;
  opacity: number;
}

const VERTEX_SHADER = /* glsl */ `
  attribute float aBrightness;
  attribute float aSize;
  attribute vec3 aRandomDir;
  attribute float aPhase;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uDispersion;
  uniform float uPointScale;
  uniform float uWarmth;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 pos = position;

    // Subtle organic breathing motion
    float breathe = sin(uTime * 1.3 + aPhase) * 0.012;
    pos.z += breathe;

    // Scroll-driven particle dispersion (Agents / Experience section)
    float disp = uDispersion;
    if (disp > 0.001) {
      float swirl = sin(uTime * 0.9 + aPhase * 1.7) * 0.16 * disp;
      vec3 drift = aRandomDir * (disp * 1.45) + vec3(swirl, cos(uTime * 0.7 + aPhase) * 0.12 * disp, disp * 0.55);
      pos += drift;
    }

    // Cursor repulsion wave in projected view space
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(clipPos.w, 0.0001);

    float dist = distance(ndc, uMouse);
    float radius = 0.24;
    if (uMouseActive > 0.01 && dist < radius) {
      float force = pow(1.0 - dist / radius, 2.0) * uMouseActive;
      vec2 away = normalize(ndc - uMouse + vec2(0.0001, 0.0001));
      pos.x += away.x * force * 0.28;
      pos.y += away.y * force * 0.28;
      pos.z += force * 0.34;
      mvPosition = modelViewMatrix * vec4(pos, 1.0);
    }

    gl_Position = projectionMatrix * mvPosition;

    // Crisp square point sizing with perspective attenuation
    float perspectiveSize = aSize * uPointScale * uPixelRatio * (3.55 / max(-mvPosition.z, 0.75));
    gl_PointSize = clamp(perspectiveSize, 1.8, 15.0);

    // Warm ivory-chartreuse shift in final close-up section (matching reference Section 5)
    vec3 warmTone = vec3(0.95, 0.96, 0.66);
    vec3 finalColor = mix(aColor, mix(aColor * 1.12, warmTone, 0.58), uWarmth);

    vColor = finalColor;
    vAlpha = clamp(aBrightness * (1.0 - disp * 0.14), 0.22, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Crisp square pixel-tile aesthetic matching Particle Self close-ups
    vec2 uv = gl_PointCoord - 0.5;
    float edge = max(abs(uv.x), abs(uv.y));
    if (edge > 0.46) discard;

    float innerMask = smoothstep(0.46, 0.36, edge);
    gl_FragColor = vec4(vColor, vAlpha * innerMask * uOpacity);
  }
`;

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Flood-fill from top, left, and right borders to remove the blue sky & cloud background
 * while keeping 100% of Gifar's head, face, hair, and hoodie intact.
 */
function buildBackgroundMask(
  data: Uint8ClampedArray,
  width: number,
  height: number
): Uint8Array {
  const mask = new Uint8Array(width * height); // 1 = background
  const queue = new Int32Array(width * height);
  let head = 0;
  let tail = 0;

  const isSkyPixel = (idx: number) => {
    const o = idx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    // Blue sky or light blue-white clouds in the uploaded pixel portrait
    return (b > r + 20 && b > 125) || (b > 170 && g > 140 && r < 185);
  };

  const enqueue = (x: number, y: number) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const idx = y * width + x;
    if (mask[idx] === 1) return;
    if (!isSkyPixel(idx)) return;
    mask[idx] = 1;
    queue[tail++] = idx;
  };

  for (let x = 0; x < width; x++) {
    enqueue(x, 0);
    enqueue(x, 1);
  }
  for (let y = 0; y < height; y++) {
    enqueue(0, y);
    enqueue(width - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;
    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  return mask;
}

export function ParticlePortrait() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      50
    );
    camera.position.set(0, 0, 4.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uDispersion: { value: 0 },
      uPointScale: { value: 1.0 },
      uWarmth: { value: 0 },
      uMouse: { value: new THREE.Vector2(99, 99) },
      uMouseActive: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uOpacity: { value: 1.0 },
    };

    let points: THREE.Points | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;

    // Load Gifar's pixel portrait and convert into 3D point cloud
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/profile.jpg';

    img.onload = () => {
      const sampleSize = 148;
      const offscreen = document.createElement('canvas');
      offscreen.width = sampleSize;
      offscreen.height = sampleSize;
      const ctx = offscreen.getContext('2d');
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);
      const bgMask = buildBackgroundMask(data, sampleSize, sampleSize);

      const positions: number[] = [];
      const colors: number[] = [];
      const brightnesses: number[] = [];
      const sizes: number[] = [];
      const randomDirs: number[] = [];
      const phases: number[] = [];

      const lavenderTop = new THREE.Color('#efe7ff');
      const lavenderMid = new THREE.Color('#c6a7f5');
      const yellowShoulder = new THREE.Color('#ddf236');
      const oliveShoulder = new THREE.Color('#b8c94b');
      const tempColor = new THREE.Color();

      for (let y = 0; y < sampleSize; y++) {
        for (let x = 0; x < sampleSize; x++) {
          const idx = y * sampleSize + x;
          if (bgMask[idx] === 1) continue;

          const o = idx * 4;
          const r = data[o] / 255;
          const g = data[o + 1] / 255;
          const b = data[o + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;

          // Normalized coords: -1 to +1
          const nx = (x / (sampleSize - 1) - 0.5) * 2.0;
          const ny = (0.5 - y / (sampleSize - 1)) * 2.0;

          // Subtle stippling in darkest areas so facial features (eyes, brows, smile, hair) stay crisp
          const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
          const rand = hash - Math.floor(hash);
          if (lum < 0.14 && rand > 0.62) continue;

          // Sculpt genuine 3D head & shoulders depth curvature
          const headFactor = smoothstep(-0.42, -0.05, ny);
          const headDistSq = nx * nx * 1.45 + (ny - 0.12) * (ny - 0.12) * 1.1;
          const headBulge = Math.sqrt(Math.max(0, 1.0 - headDistSq)) * 0.58;
          const shoulderBulge = Math.max(0, 1.0 - nx * nx * 0.85) * 0.26;

          const zDepth =
            lerp(shoulderBulge, headBulge, headFactor) +
            lum * 0.18 +
            (rand - 0.5) * 0.025;

          const worldX = nx * 1.24;
          const worldY = ny * 1.24;

          positions.push(worldX, worldY, zDepth);

          // Vertical color grading matching Particle Self:
          // Cool luminous lavender/white on crown & face -> warm chartreuse/acid-yellow on shoulders
          const shoulderBlend = smoothstep(-0.18, -0.78, ny);
          const crownBlend = smoothstep(-0.1, 0.72, ny);

          tempColor.copy(lavenderMid).lerp(lavenderTop, crownBlend * 0.75 + lum * 0.25);
          const warmShoulder = tempColor.clone().copy(oliveShoulder).lerp(yellowShoulder, 0.45 + lum * 0.55);
          tempColor.lerp(warmShoulder, shoulderBlend);

          // Boost facial highlights so eyes, brows, cheeks, smile & shoulders glow clearly
          const brightness = 0.36 + Math.pow(lum, 0.72) * 0.64;
          colors.push(tempColor.r, tempColor.g, tempColor.b);
          brightnesses.push(brightness);

          // Slightly larger tiles on key highlights & contours
          sizes.push(2.55 + lum * 1.35 + (rand - 0.5) * 0.35);

          // Outward dispersion vector for Section 4 (Agents / Experience)
          const theta = rand * Math.PI * 2;
          const phi = Math.acos(2 * ((x * 37 + y * 17) % 100) / 100 - 1);
          const dirX = Math.sin(phi) * Math.cos(theta) + nx * 0.55;
          const dirY = Math.sin(phi) * Math.sin(theta) + ny * 0.35;
          const dirZ = Math.cos(phi) * 0.85;
          randomDirs.push(dirX, dirY, dirZ);
          phases.push(rand * Math.PI * 2);
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('aBrightness', new THREE.Float32BufferAttribute(brightnesses, 1));
      geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));
      geometry.setAttribute('aRandomDir', new THREE.Float32BufferAttribute(randomDirs, 3));
      geometry.setAttribute('aPhase', new THREE.Float32BufferAttribute(phases, 1));

      material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);
    };

    // Mouse tracking for repulsion & gentle parallax
    const mouseTarget = { x: 99, y: 99, active: 0, parallaxX: 0, parallaxY: 0 };
    const mouseCurrent = { x: 99, y: 99, active: 0, parallaxX: 0, parallaxY: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseTarget.x = nx;
      mouseTarget.y = ny;
      mouseTarget.active = 1;
      mouseTarget.parallaxX = nx;
      mouseTarget.parallaxY = ny;
    };

    const handlePointerLeave = () => {
      mouseTarget.active = 0;
      mouseTarget.parallaxX = 0;
      mouseTarget.parallaxY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const pr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pr);
      uniforms.uPixelRatio.value = pr;
    };
    window.addEventListener('resize', handleResize);

    // Compute target 3D pose from current scroll position relative to actual sections
    const getTargetPose = (): PortraitPose => {
      const isMobile = window.innerWidth < 900;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 900;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - vh,
        vh * 4
      );

      // Measure section centers if available for exact alignment
      const overviewEl = document.getElementById('overview');
      const projectsEl = document.getElementById('projects');
      const experienceEl = document.getElementById('experience');
      const stackEl = document.getElementById('stack');
      const contactEl = document.getElementById('contact');

      const yOverview = overviewEl ? overviewEl.offsetTop : vh;
      const yProjects = projectsEl ? projectsEl.offsetTop : vh * 2;
      const yExperience = experienceEl ? experienceEl.offsetTop : vh * 3.2;
      const yStack = stackEl ? stackEl.offsetTop : vh * 4.3;
      const yContact = contactEl ? contactEl.offsetTop : docHeight;

      // Keyframe poses matching Particle Self choreography:
      // 0: Hero (centered bust rising from bottom)
      // 1: Overview (shrunk cleanly inside light-mode centered black stage)
      // 2: Projects / Memory (zoomed in close-up on LEFT half)
      // 3: Experience / Agents (panned RIGHT + dispersing particle cloud)
      // 4: Stack / Status (re-condensed warm crisp square grid on RIGHT half)
      // 5: Contact footer (centered calm low-opacity backdrop)
      const heroPose: PortraitPose = {
        posX: 0,
        posY: isMobile ? -0.32 : -0.34,
        posZ: isMobile ? -0.4 : 0.15,
        rotY: 0,
        rotX: 0.02,
        scale: isMobile ? 0.92 : 1.15,
        dispersion: 0,
        pointScale: 1.0,
        warmth: 0,
        opacity: 1,
      };

      const overviewPose: PortraitPose = {
        posX: 0,
        posY: isMobile ? -0.22 : -0.28,
        posZ: -0.35,
        rotY: 0.04,
        rotX: 0.02,
        scale: isMobile ? 0.62 : 0.72,
        dispersion: 0,
        pointScale: 0.92,
        warmth: 0,
        opacity: 1,
      };

      const projectsPose: PortraitPose = {
        posX: isMobile ? 0 : -1.18,
        posY: isMobile ? -0.1 : -0.08,
        posZ: isMobile ? -0.6 : 1.35,
        rotY: isMobile ? 0.1 : 0.34,
        rotX: 0.04,
        scale: isMobile ? 0.85 : 1.38,
        dispersion: 0,
        pointScale: isMobile ? 1.0 : 1.48,
        warmth: 0.08,
        opacity: isMobile ? 0.32 : 0.96,
      };

      const experiencePose: PortraitPose = {
        posX: isMobile ? 0 : 1.38,
        posY: 0.04,
        posZ: isMobile ? -0.5 : 0.48,
        rotY: isMobile ? -0.1 : -0.26,
        rotX: -0.04,
        scale: isMobile ? 0.9 : 1.2,
        dispersion: isMobile ? 0.55 : 0.68,
        pointScale: 1.15,
        warmth: 0.15,
        opacity: isMobile ? 0.28 : 0.92,
      };

      const stackPose: PortraitPose = {
        posX: isMobile ? 0 : 1.24,
        posY: -0.06,
        posZ: isMobile ? -0.5 : 1.44,
        rotY: isMobile ? -0.1 : -0.32,
        rotX: 0.02,
        scale: isMobile ? 0.85 : 1.42,
        dispersion: 0.0,
        pointScale: isMobile ? 1.0 : 1.56,
        warmth: 0.92,
        opacity: isMobile ? 0.28 : 0.98,
      };

      const contactPose: PortraitPose = {
        posX: 0,
        posY: -0.22,
        posZ: -0.25,
        rotY: 0,
        rotX: 0,
        scale: isMobile ? 0.78 : 0.96,
        dispersion: 0.12,
        pointScale: 0.95,
        warmth: 0.35,
        opacity: 0.55,
      };

      const blend = (a: PortraitPose, b: PortraitPose, t: number): PortraitPose => ({
        posX: lerp(a.posX, b.posX, t),
        posY: lerp(a.posY, b.posY, t),
        posZ: lerp(a.posZ, b.posZ, t),
        rotY: lerp(a.rotY, b.rotY, t),
        rotX: lerp(a.rotX, b.rotX, t),
        scale: lerp(a.scale, b.scale, t),
        dispersion: lerp(a.dispersion, b.dispersion, t),
        pointScale: lerp(a.pointScale, b.pointScale, t),
        warmth: lerp(a.warmth, b.warmth, t),
        opacity: lerp(a.opacity, b.opacity, t),
      });

      if (scrollY < yOverview) {
        const t = smoothstep(0, yOverview, scrollY);
        return blend(heroPose, overviewPose, t);
      }
      if (scrollY < yProjects) {
        const t = smoothstep(yOverview + vh * 0.12, yProjects - vh * 0.08, scrollY);
        return blend(overviewPose, projectsPose, t);
      }
      if (scrollY < yExperience) {
        const t = smoothstep(yProjects + vh * 0.35, yExperience - vh * 0.08, scrollY);
        return blend(projectsPose, experiencePose, t);
      }
      if (scrollY < yStack) {
        const t = smoothstep(yStack - vh * 0.65, yStack - vh * 0.08, scrollY);
        return blend(experiencePose, stackPose, t);
      }
      const t = smoothstep(yContact - vh * 0.55, yContact, scrollY);
      return blend(stackPose, contactPose, t);
    };

    const currentPose: PortraitPose = getTargetPose();
    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      uniforms.uTime.value = elapsed;

      // Smooth pointer interpolation
      mouseCurrent.x = lerp(mouseCurrent.x, mouseTarget.x, 0.12);
      mouseCurrent.y = lerp(mouseCurrent.y, mouseTarget.y, 0.12);
      mouseCurrent.active = lerp(mouseCurrent.active, mouseTarget.active, 0.08);
      mouseCurrent.parallaxX = lerp(mouseCurrent.parallaxX, mouseTarget.parallaxX, 0.05);
      mouseCurrent.parallaxY = lerp(mouseCurrent.parallaxY, mouseTarget.parallaxY, 0.05);

      uniforms.uMouse.value.set(mouseCurrent.x, mouseCurrent.y);
      uniforms.uMouseActive.value = mouseCurrent.active;

      // Smooth scroll-driven pose interpolation
      const target = getTargetPose();
      const damp = 0.075;
      currentPose.posX = lerp(currentPose.posX, target.posX, damp);
      currentPose.posY = lerp(currentPose.posY, target.posY, damp);
      currentPose.posZ = lerp(currentPose.posZ, target.posZ, damp);
      currentPose.rotY = lerp(currentPose.rotY, target.rotY, damp);
      currentPose.rotX = lerp(currentPose.rotX, target.rotX, damp);
      currentPose.scale = lerp(currentPose.scale, target.scale, damp);
      currentPose.dispersion = lerp(currentPose.dispersion, target.dispersion, damp);
      currentPose.pointScale = lerp(currentPose.pointScale, target.pointScale, damp);
      currentPose.warmth = lerp(currentPose.warmth, target.warmth, damp);
      currentPose.opacity = lerp(currentPose.opacity, target.opacity, damp);

      uniforms.uDispersion.value = currentPose.dispersion;
      uniforms.uPointScale.value = currentPose.pointScale;
      uniforms.uWarmth.value = currentPose.warmth;
      uniforms.uOpacity.value = currentPose.opacity;

      if (points) {
        points.position.set(currentPose.posX, currentPose.posY, currentPose.posZ);
        points.rotation.y =
          currentPose.rotY + mouseCurrent.parallaxX * 0.14 + Math.sin(elapsed * 0.45) * 0.03;
        points.rotation.x = currentPose.rotX - mouseCurrent.parallaxY * 0.08;
        points.scale.setScalar(currentPose.scale);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    >
      {/* Subtle radial lavender & olive ambient glow behind the 3D bust */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(198,167,245,0.11) 0%, rgba(221,242,54,0.04) 36%, rgba(0,0,0,0) 68%)',
        }}
      />
    </div>
  );
}
