import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface EcosystemNodeVisualizerProps {
  activeId: string;
  accentHex: string;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createRadialGlowTexture(innerAlpha = 1): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(255, 255, 255, ${innerAlpha})`);
    grad.addColorStop(0.22, `rgba(255, 255, 255, ${0.62 * innerAlpha})`);
    grad.addColorStop(0.55, `rgba(255, 255, 255, ${0.16 * innerAlpha})`);
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function deduplicateVertices(geometry: THREE.BufferGeometry): Float32Array {
  const pos = geometry.attributes.position;
  const seen = new Set<string>();
  const unique: number[] = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const key = `${x.toFixed(3)},${y.toFixed(3)},${z.toFixed(3)}`;
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(x, y, z);
    }
  }
  return new Float32Array(unique);
}

export function EcosystemNodeVisualizer({
  activeId,
  accentHex,
}: EcosystemNodeVisualizerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const accentRef = useRef(accentHex);
  const pulseRef = useRef(0);
  const targetSpinRef = useRef({ x: 0.25, y: 0.4 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    accentRef.current = accentHex;
    pulseRef.current = 1;
    const hash = activeId
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    targetSpinRef.current = {
      x: ((hash % 7) - 3) * 0.16,
      y: ((hash % 11) - 5) * 0.32,
    };
  }, [activeId, accentHex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setSize(container.clientWidth, Math.max(container.clientHeight, 1));
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04,
    ).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, 0.28, 6.2);

    // 3-point + dynamic core studio lighting
    const hemi = new THREE.HemisphereLight(0x38bdf8, 0x05070d, 0.85);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.45);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xa855f7, 1.2);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);
    const coreLight = new THREE.PointLight(
      new THREE.Color(accentRef.current),
      2.4,
      9,
    );
    scene.add(coreLight);

    const glowTex = createRadialGlowTexture(1);
    const initialAccent = new THREE.Color(accentRef.current);

    // Root interactive group
    const nexusGroup = new THREE.Group();
    scene.add(nexusGroup);

    // 1. Inner Quantum Crystal Core + Wireframe Cage
    const coreAssembly = new THREE.Group();
    nexusGroup.add(coreAssembly);

    const coreGeo = new THREE.IcosahedronGeometry(0.62, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: initialAccent.clone(),
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      emissive: initialAccent.clone(),
      emissiveIntensity: 0.55,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreAssembly.add(coreMesh);

    const innerCageGeo = new THREE.IcosahedronGeometry(0.9, 1);
    const innerCageEdges = new THREE.EdgesGeometry(innerCageGeo);
    const innerCageMat = new THREE.LineBasicMaterial({
      color: initialAccent.clone(),
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
    });
    const innerCage = new THREE.LineSegments(innerCageEdges, innerCageMat);
    coreAssembly.add(innerCage);

    // Soft additive bloom-like aura sprite at core center
    const coreHaloMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: initialAccent.clone(),
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreHalo = new THREE.Sprite(coreHaloMat);
    coreHalo.scale.set(3.4, 3.4, 1);
    nexusGroup.add(coreHalo);

    // 2. Fresnel Holographic Energy Shell (smooth volumetric rim glow)
    const fresnelGeo = new THREE.SphereGeometry(1.36, 48, 32);
    const fresnelMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: initialAccent.clone() },
        uTime: { value: 0 },
        uPulse: { value: 0 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vNormal = normalize(mat3(modelMatrix) * normal);
          vec4 worldPos = modelMatrix * vec4(position, 1.0);
          vWorldPos = worldPos.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uTime;
        uniform float uPulse;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        void main() {
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - clamp(abs(dot(viewDir, normalize(vNormal))), 0.0, 1.0), 2.4);
          float scan = 0.75 + 0.25 * sin(vLocalPos.y * 14.0 - uTime * 2.4);
          float alpha = fresnel * (0.42 + uPulse * 0.28) * scan;
          gl_FragColor = vec4(uColor * (1.2 + fresnel * 0.6), clamp(alpha, 0.0, 0.85));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fresnelSphere = new THREE.Mesh(fresnelGeo, fresnelMat);
    nexusGroup.add(fresnelSphere);

    // 3. Multi-layered Geodesic Wireframe Spheres
    const shellGroup = new THREE.Group();
    nexusGroup.add(shellGroup);

    const geoPrimary = new THREE.IcosahedronGeometry(1.62, 2);
    const edgesPrimary = new THREE.EdgesGeometry(geoPrimary, 1);
    const matPrimary = new THREE.LineBasicMaterial({
      color: initialAccent.clone(),
      transparent: true,
      opacity: 0.46,
      blending: THREE.AdditiveBlending,
    });
    const wireframePrimary = new THREE.LineSegments(edgesPrimary, matPrimary);
    shellGroup.add(wireframePrimary);

    const geoOuter = new THREE.IcosahedronGeometry(1.88, 1);
    const edgesOuter = new THREE.EdgesGeometry(geoOuter, 1);
    const matOuter = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });
    const wireframeOuter = new THREE.LineSegments(edgesOuter, matOuter);
    shellGroup.add(wireframeOuter);

    // 4. Glowing Vertex Nodes at Geodesic Intersections
    const uniqueVerts = deduplicateVertices(geoPrimary);
    const vertexCount = uniqueVerts.length / 3;
    const vertexPhases = new Float32Array(vertexCount);
    for (let i = 0; i < vertexCount; i++) {
      vertexPhases[i] = i * 0.618;
    }
    const vertexNodeGeo = new THREE.BufferGeometry();
    vertexNodeGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(uniqueVerts, 3),
    );
    vertexNodeGeo.setAttribute(
      'aPhase',
      new THREE.BufferAttribute(vertexPhases, 1),
    );

    const vertexNodeMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: initialAccent.clone() },
        uTime: { value: 0 },
        uPixelRatio: {
          value: isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
        },
      },
      vertexShader: `
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vGlow;
        void main() {
          float pulse = 0.65 + 0.35 * sin(uTime * 2.2 + aPhase);
          vGlow = pulse;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (18.0 * pulse * uPixelRatio) / -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vGlow;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float radial = exp(-d * d * 16.0);
          vec3 col = mix(uColor, vec3(1.0), radial * 0.55);
          gl_FragColor = vec4(col, radial * vGlow * 0.9);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const vertexNodes = new THREE.Points(vertexNodeGeo, vertexNodeMat);
    shellGroup.add(vertexNodes);

    // 5. Smooth Multi-Axis Orbital Rings & Telemetry Tick Halo
    const orbitGroup = new THREE.Group();
    nexusGroup.add(orbitGroup);

    const ring1Geo = new THREE.TorusGeometry(2.18, 0.016, 16, 128);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: initialAccent.clone(),
      metalness: 0.9,
      roughness: 0.2,
      emissive: initialAccent.clone(),
      emissiveIntensity: 0.65,
    });
    const ring1Mesh = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1Mesh.rotation.x = Math.PI * 0.4;
    orbitGroup.add(ring1Mesh);

    const ring1HaloGeo = new THREE.TorusGeometry(2.18, 0.055, 12, 128);
    const ring1HaloMat = new THREE.MeshBasicMaterial({
      color: initialAccent.clone(),
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring1Halo = new THREE.Mesh(ring1HaloGeo, ring1HaloMat);
    ring1Halo.rotation.copy(ring1Mesh.rotation);
    orbitGroup.add(ring1Halo);

    const ring2Geo = new THREE.TorusGeometry(2.42, 0.012, 16, 128);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      metalness: 0.88,
      roughness: 0.22,
      emissive: 0xa855f7,
      emissiveIntensity: 0.5,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = -Math.PI * 0.29;
    ring2Mesh.rotation.y = Math.PI * 0.24;
    orbitGroup.add(ring2Mesh);

    const ring3Geo = new THREE.TorusGeometry(2.58, 0.009, 12, 128);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const ring3Mesh = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3Mesh.rotation.x = Math.PI * 0.16;
    ring3Mesh.rotation.y = -Math.PI * 0.38;
    orbitGroup.add(ring3Mesh);

    // Segmented Telemetry Tick Ring
    const tickCount = 64;
    const tickPositions = new Float32Array(tickCount * 6);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const rIn = i % 4 === 0 ? 2.54 : 2.6;
      const rOut = 2.66;
      tickPositions[i * 6 + 0] = Math.cos(a) * rIn;
      tickPositions[i * 6 + 1] = 0;
      tickPositions[i * 6 + 2] = Math.sin(a) * rIn;
      tickPositions[i * 6 + 3] = Math.cos(a) * rOut;
      tickPositions[i * 6 + 4] = 0;
      tickPositions[i * 6 + 5] = Math.sin(a) * rOut;
    }
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.BufferAttribute(tickPositions, 3));
    const tickMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.38,
      blending: THREE.AdditiveBlending,
    });
    const tickRing = new THREE.LineSegments(tickGeo, tickMat);
    tickRing.rotation.x = Math.PI * 0.4;
    orbitGroup.add(tickRing);

    // 6. Six Orbiting Satellite Ecosystem Nodes with Halo Sprites & Tether Lines
    const nodeColors = [
      0x38bdf8, // IDAI Universe
      0xa855f7, // Olympiad Edge
      0x60a5fa, // Arithmo Edge
      0xf59e0b, // PrimeFactor.app
      0x10b981, // Plantipedia
      0x22d3ee, // Novice Guideline
    ];
    const satGeo = new THREE.SphereGeometry(0.075, 20, 20);
    const satMaterials: THREE.MeshStandardMaterial[] = [];
    const satSpriteMats: THREE.SpriteMaterial[] = [];
    const satGroups: THREE.Group[] = [];

    nodeColors.forEach((hex) => {
      const group = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.95,
        roughness: 0.15,
        metalness: 0.4,
      });
      const mesh = new THREE.Mesh(satGeo, mat);
      group.add(mesh);

      const sMat = new THREE.SpriteMaterial({
        map: glowTex,
        color: hex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(sMat);
      halo.scale.set(0.55, 0.55, 1);
      group.add(halo);

      satMaterials.push(mat);
      satSpriteMats.push(sMat);
      satGroups.push(group);
      nexusGroup.add(group);
    });

    const tetherPositions = new Float32Array(nodeColors.length * 6);
    const tetherGeo = new THREE.BufferGeometry();
    tetherGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(tetherPositions, 3),
    );
    const tetherMat = new THREE.LineBasicMaterial({
      color: initialAccent.clone(),
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
    });
    const tetherLines = new THREE.LineSegments(tetherGeo, tetherMat);
    nexusGroup.add(tetherLines);

    // 7. Ambient Orbital Dust Micro-Particles
    const dustCount = 160;
    const dustPositions = new Float32Array(dustCount * 3);
    const dustPhases = new Float32Array(dustCount);
    for (let i = 0; i < dustCount; i++) {
      const r = 1.9 + Math.random() * 1.65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3 + 0] = r * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = r * Math.cos(phi);
      dustPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      dustPhases[i] = Math.random() * Math.PI * 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    dustGeo.setAttribute('aPhase', new THREE.BufferAttribute(dustPhases, 1));
    const dustMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: initialAccent.clone() },
        uTime: { value: 0 },
        uPixelRatio: {
          value: isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
        },
      },
      vertexShader: `
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        void main() {
          vAlpha = 0.25 + 0.55 * (0.5 + 0.5 * sin(uTime * 1.8 + aPhase));
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (10.0 * uPixelRatio) / -mvPosition.z;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vAlpha;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float falloff = exp(-d * d * 14.0);
          gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.35), falloff * vAlpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    nexusGroup.add(dustField);

    // Pre-compile shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Responsive Mouse-Drag + Hover Parallax + Double-Click Reset
    const drag = {
      active: false,
      lastX: 0,
      lastY: 0,
      offsetX: 0,
      offsetY: 0,
      velX: 0,
      velY: 0,
      hoverX: 0,
      hoverY: 0,
    };

    const el = renderer.domElement;
    el.style.touchAction = 'none';

    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.velX = 0;
      drag.velY = 0;
      el.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        drag.hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.22;
        drag.hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
      }

      if (!drag.active) return;
      const dx = e.clientX - drag.lastX;
      const dy = e.clientY - drag.lastY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.velY = dx * 0.0085;
      drag.velX = dy * 0.0085;
      drag.offsetY += drag.velY;
      drag.offsetX = THREE.MathUtils.clamp(
        drag.offsetX + drag.velX,
        -1.05,
        1.05,
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      drag.active = false;
      el.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      drag.hoverX = 0;
      drag.hoverY = 0;
    };

    const onDoubleClick = () => {
      drag.offsetX = 0;
      drag.offsetY = 0;
      drag.velX = 0;
      drag.velY = 0;
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
    el.addEventListener('pointerleave', onPointerLeave);
    el.addEventListener('dblclick', onDoubleClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const pr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h);
      vertexNodeMat.uniforms.uPixelRatio.value = pr;
      dustMat.uniforms.uPixelRatio.value = pr;
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(handleResize)
        : null;
    resizeObserver?.observe(container);
    window.addEventListener('resize', handleResize);

    const targetColor = new THREE.Color();
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const updateSatellites = (elapsed: number) => {
      const tetherAttr = tetherGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < satGroups.length; i++) {
        const angle = (i / satGroups.length) * Math.PI * 2 + elapsed * 0.42;
        const radius = 2.18;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle * 2 + i) * 0.48;
        const z = Math.sin(angle) * radius;
        satGroups[i].position.set(x, y, z);

        tetherPositions[i * 6 + 0] = x * 0.25;
        tetherPositions[i * 6 + 1] = y * 0.25;
        tetherPositions[i * 6 + 2] = z * 0.25;
        tetherPositions[i * 6 + 3] = x;
        tetherPositions[i * 6 + 4] = y;
        tetherPositions[i * 6 + 5] = z;
      }
      tetherAttr.needsUpdate = true;
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!drag.active) {
        drag.offsetY += drag.velY;
        drag.offsetX = THREE.MathUtils.clamp(
          drag.offsetX + drag.velX,
          -1.05,
          1.05,
        );
        const friction = Math.exp(-5 * delta);
        drag.velX *= friction;
        drag.velY *= friction;
      }

      pulseRef.current = THREE.MathUtils.damp(pulseRef.current, 0, 3.2, delta);

      targetColor.set(accentRef.current);
      const colorStep = Math.min(delta * 5, 1);
      coreMat.color.lerp(targetColor, colorStep);
      coreMat.emissive.lerp(targetColor, colorStep);
      innerCageMat.color.lerp(targetColor, colorStep);
      coreHaloMat.color.lerp(targetColor, colorStep);
      coreLight.color.lerp(targetColor, colorStep);
      matPrimary.color.lerp(targetColor, colorStep);
      ring1Mat.color.lerp(targetColor, colorStep);
      ring1Mat.emissive.lerp(targetColor, colorStep);
      ring1HaloMat.color.lerp(targetColor, colorStep);
      tetherMat.color.lerp(targetColor, colorStep);
      fresnelMat.uniforms.uColor.value.lerp(targetColor, colorStep);
      vertexNodeMat.uniforms.uColor.value.lerp(targetColor, colorStep);
      dustMat.uniforms.uColor.value.lerp(targetColor, colorStep);

      fresnelMat.uniforms.uTime.value = elapsed;
      fresnelMat.uniforms.uPulse.value = pulseRef.current;
      vertexNodeMat.uniforms.uTime.value = elapsed;
      dustMat.uniforms.uTime.value = elapsed;

      const targetY =
        elapsed * 0.22 +
        targetSpinRef.current.y +
        drag.offsetY +
        drag.hoverX;
      const targetX =
        targetSpinRef.current.x + drag.offsetX + drag.hoverY;

      nexusGroup.rotation.y = THREE.MathUtils.damp(
        nexusGroup.rotation.y,
        targetY,
        5,
        delta,
      );
      nexusGroup.rotation.x = THREE.MathUtils.damp(
        nexusGroup.rotation.x,
        targetX,
        5,
        delta,
      );

      // Subtle breathing scale on pulse
      const coreScale = 1 + Math.sin(elapsed * 2.1) * 0.03 + pulseRef.current * 0.08;
      coreAssembly.scale.setScalar(coreScale);
      coreMesh.rotation.y -= delta * 0.85;
      coreMesh.rotation.z += delta * 0.55;
      innerCage.rotation.y += delta * 0.45;
      innerCage.rotation.x -= delta * 0.3;

      shellGroup.rotation.y += delta * 0.1;
      wireframeOuter.rotation.y -= delta * 0.18;

      ring1Mesh.rotation.z += delta * 0.35;
      ring1Halo.rotation.z = ring1Mesh.rotation.z;
      ring2Mesh.rotation.z -= delta * 0.26;
      ring3Mesh.rotation.z += delta * 0.18;
      tickRing.rotation.z -= delta * 0.14;

      dustField.rotation.y -= delta * 0.06;

      updateSatellites(elapsed);
      coreLight.intensity = 2.1 + Math.sin(elapsed * 2.5) * 0.35 + pulseRef.current * 0.9;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      updateSatellites(0.5);
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', onPointerUp);
      el.removeEventListener('pointercancel', onPointerUp);
      el.removeEventListener('pointerleave', onPointerLeave);
      el.removeEventListener('dblclick', onDoubleClick);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', handleResize);
      el.removeEventListener('webglcontextlost', handleContextLost);
      el.removeEventListener('webglcontextrestored', handleContextRestored);

      coreGeo.dispose();
      coreMat.dispose();
      innerCageGeo.dispose();
      innerCageEdges.dispose();
      innerCageMat.dispose();
      coreHaloMat.dispose();
      fresnelGeo.dispose();
      fresnelMat.dispose();
      geoPrimary.dispose();
      edgesPrimary.dispose();
      matPrimary.dispose();
      geoOuter.dispose();
      edgesOuter.dispose();
      matOuter.dispose();
      vertexNodeGeo.dispose();
      vertexNodeMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring1HaloGeo.dispose();
      ring1HaloMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      satGeo.dispose();
      satMaterials.forEach((m) => m.dispose());
      satSpriteMats.forEach((m) => m.dispose());
      tetherGeo.dispose();
      tetherMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      glowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      if (el.parentNode === container) {
        container.removeChild(el);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#0B0F19] rounded-xl border border-white/10">
        <span className="font-mono text-xs text-[#38BDF8]">
          Interactive 3D Geodesic Core
        </span>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Geodesic Ecosystem Core — drag to inspect, double-click to reset"
    />
  );
}
