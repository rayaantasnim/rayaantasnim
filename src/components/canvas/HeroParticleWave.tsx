import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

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

export function HeroParticleWave() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isMobile = window.innerWidth < 768;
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
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
    );
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener(
      'webglcontextrestored',
      handleContextRestored,
    );

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070d, 0.032);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      120,
    );
    camera.position.set(0, 7.5, 22);
    camera.lookAt(0, -1, 0);

    // Responsive particle wave grid optimized for mobile 60 FPS
    const cols = isMobile ? 34 : 62;
    const rows = isMobile ? 20 : 34;
    const count = cols * rows;
    const spacingX = isMobile ? 0.95 : 0.78;
    const spacingZ = isMobile ? 0.95 : 0.78;

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const basePositions = new Float32Array(count * 2);

    const cyan = new THREE.Color('#38BDF8');
    const purple = new THREE.Color('#A855F7');
    const emerald = new THREE.Color('#10B981');
    const tempColor = new THREE.Color();

    let idx = 0;
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        const x = (ix - cols / 2) * spacingX;
        const z = (iz - rows / 2) * spacingZ;
        basePositions[idx * 2] = x;
        basePositions[idx * 2 + 1] = z;

        positions[idx * 3] = x;
        positions[idx * 3 + 1] =
          Math.sin(x * 0.28) * 1.15 + Math.cos(z * 0.34) * 0.9;
        positions[idx * 3 + 2] = z;

        const t = ix / Math.max(cols - 1, 1);
        if (t < 0.5) {
          tempColor.copy(cyan).lerp(purple, t * 2);
        } else {
          tempColor.copy(purple).lerp(emerald, (t - 0.5) * 2);
        }
        colors[idx * 3] = tempColor.r;
        colors[idx * 3 + 1] = tempColor.g;
        colors[idx * 3 + 2] = tempColor.b;
        idx++;
      }
    }

    const waveGeometry = new THREE.BufferGeometry();
    waveGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3),
    );
    waveGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const waveMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.125,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(waveGeometry, waveMaterial);
    wavePoints.position.y = -2.2;
    scene.add(wavePoints);

    // Subtle neural lattice lines connecting wave rows
    const lineSegmentsCount = cols * (rows - 1);
    const linePositions = new Float32Array(lineSegmentsCount * 2 * 3);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(linePositions, 3),
    );
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
    });
    const neuralMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    neuralMesh.position.y = -2.2;
    scene.add(neuralMesh);

    // Cursor & scroll damping state (no per-frame allocations)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollDepth = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const heroH = Math.max(window.innerHeight, 1);
      scrollDepth = Math.min(window.scrollY / heroH, 1.5);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
      );
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const updateWaveGeometry = (elapsed: number) => {
      const posAttr = waveGeometry.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;
      const lineAttr = lineGeometry.attributes
        .position as THREE.BufferAttribute;
      const lineArr = lineAttr.array as Float32Array;

      for (let i = 0; i < count; i++) {
        const bx = basePositions[i * 2];
        const bz = basePositions[i * 2 + 1];
        const waveY =
          Math.sin(bx * 0.28 + elapsed * 1.15) * 1.1 +
          Math.cos(bz * 0.34 + elapsed * 0.9) * 0.85 +
          Math.sin((bx + bz) * 0.18 - elapsed * 0.7) * 0.45;
        posArr[i * 3 + 1] = waveY;
      }
      posAttr.needsUpdate = true;

      let lIdx = 0;
      for (let ix = 0; ix < cols; ix++) {
        for (let iz = 0; iz < rows - 1; iz++) {
          const a = ix * rows + iz;
          const b = ix * rows + (iz + 1);
          lineArr[lIdx++] = posArr[a * 3];
          lineArr[lIdx++] = posArr[a * 3 + 1];
          lineArr[lIdx++] = posArr[a * 3 + 2];
          lineArr[lIdx++] = posArr[b * 3];
          lineArr[lIdx++] = posArr[b * 3 + 1];
          lineArr[lIdx++] = posArr[b * 3 + 2];
        }
      }
      lineAttr.needsUpdate = true;
    };

    updateWaveGeometry(0);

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

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      pointer.x = THREE.MathUtils.damp(pointer.x, pointer.targetX, 4, delta);
      pointer.y = THREE.MathUtils.damp(pointer.y, pointer.targetY, 4, delta);

      updateWaveGeometry(elapsed);

      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        pointer.x * 2.4,
        3.5,
        delta,
      );
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        7.5 + pointer.y * 1.1 - scrollDepth * 2.5,
        3.5,
        delta,
      );
      camera.position.z = THREE.MathUtils.damp(
        camera.position.z,
        22 - scrollDepth * 4.5,
        3.5,
        delta,
      );
      camera.lookAt(0, -1.2, 0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener(
        'webglcontextlost',
        handleContextLost,
      );
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleContextRestored,
      );
      waveGeometry.dispose();
      waveMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (contextLost) {
    return (
      <div
        className="absolute inset-0 bg-architectural-grid opacity-50 pointer-events-none"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
