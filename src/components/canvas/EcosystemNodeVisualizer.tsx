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

export function EcosystemNodeVisualizer({
  activeId,
  accentHex,
}: EcosystemNodeVisualizerProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const accentRef = useRef(accentHex);
  const targetSpinRef = useRef({ x: 0.35, y: 0.4 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    accentRef.current = accentHex;
    // Nudge target orientation slightly when user selects a different ecosystem node
    const hash = activeId
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    targetSpinRef.current = {
      x: ((hash % 7) - 3) * 0.22,
      y: ((hash % 11) - 5) * 0.35,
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
    renderer.toneMappingExposure = 1.1;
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
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50,
    );
    camera.position.set(0, 0.4, 6.4);

    const hemi = new THREE.HemisphereLight(0x38bdf8, 0x05070d, 0.8);
    scene.add(hemi);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xa855f7, 1.1);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    // Composite multi-part 3D ecosystem core group
    const nexusGroup = new THREE.Group();
    scene.add(nexusGroup);

    // 1. Outer geodesic icosahedron wireframe
    const outerGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const outerEdgesGeo = new THREE.EdgesGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: new THREE.Color(accentRef.current),
      transparent: true,
      opacity: 0.72,
    });
    const outerWireframe = new THREE.LineSegments(outerEdgesGeo, outerMat);
    nexusGroup.add(outerWireframe);

    // 2. Inner brushed-metallic octahedron core
    const coreGeo = new THREE.OctahedronGeometry(0.78, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentRef.current),
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      emissive: new THREE.Color(accentRef.current),
      emissiveIntensity: 0.25,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    nexusGroup.add(coreMesh);

    // 3. Equatorial orbital torus ring
    const ringGeo = new THREE.TorusGeometry(2.25, 0.025, 12, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      metalness: 0.9,
      roughness: 0.25,
      emissive: 0xa855f7,
      emissiveIntensity: 0.3,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.38;
    nexusGroup.add(ringMesh);

    // 4. Secondary inclined telemetry ring
    const ring2Geo = new THREE.TorusGeometry(2.5, 0.015, 10, 72);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      metalness: 0.85,
      roughness: 0.3,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = -Math.PI * 0.28;
    ring2Mesh.rotation.y = Math.PI * 0.22;
    nexusGroup.add(ring2Mesh);

    // 5. Six satellite ecosystem nodes orbiting outer shell
    const nodeColors = [
      0x38bdf8, // IDAI Universe
      0xa855f7, // Olympiad Edge
      0x60a5fa, // Arithmo Edge
      0xf59e0b, // PrimeFactor.app
      0x10b981, // Plantipedia
      0x22d3ee, // Novice Guideline
    ];
    const nodeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    const nodeMaterials: THREE.MeshStandardMaterial[] = [];
    const nodeMeshes: THREE.Mesh[] = [];

    nodeColors.forEach((hex, i) => {
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.65,
        roughness: 0.2,
        metalness: 0.5,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      const angle = (i / nodeColors.length) * Math.PI * 2;
      mesh.position.set(
        Math.cos(angle) * 2.25,
        Math.sin(angle * 2) * 0.55,
        Math.sin(angle) * 2.25,
      );
      nodeMaterials.push(mat);
      nodeMeshes.push(mesh);
      nexusGroup.add(mesh);
    });

    // Interactive pointer rotation on the canvas container
    const drag = { active: false, lastX: 0, lastY: 0, offsetX: 0, offsetY: 0 };
    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag.active) return;
      const dx = e.clientX - drag.lastX;
      const dy = e.clientY - drag.lastY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.offsetY += dx * 0.008;
      drag.offsetX = THREE.MathUtils.clamp(
        drag.offsetX + dy * 0.008,
        -0.9,
        0.9,
      );
    };
    const onPointerUp = () => {
      drag.active = false;
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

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

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      targetColor.set(accentRef.current);
      outerMat.color.lerp(targetColor, Math.min(delta * 5, 1));
      coreMat.color.lerp(targetColor, Math.min(delta * 5, 1));
      coreMat.emissive.lerp(targetColor, Math.min(delta * 5, 1));

      nexusGroup.rotation.y = THREE.MathUtils.damp(
        nexusGroup.rotation.y,
        elapsed * 0.25 + targetSpinRef.current.y + drag.offsetY,
        4,
        delta,
      );
      nexusGroup.rotation.x = THREE.MathUtils.damp(
        nexusGroup.rotation.x,
        targetSpinRef.current.x + drag.offsetX,
        4,
        delta,
      );

      coreMesh.rotation.y -= delta * 0.7;
      coreMesh.rotation.z += delta * 0.45;
      ringMesh.rotation.z += delta * 0.3;
      ring2Mesh.rotation.z -= delta * 0.22;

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
      el.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', handleResize);
      el.removeEventListener('webglcontextlost', handleContextLost);
      el.removeEventListener('webglcontextrestored', handleContextRestored);
      outerGeo.dispose();
      outerEdgesGeo.dispose();
      outerMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodeMaterials.forEach((m) => m.dispose());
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
          Interactive 3D Node Topology
        </span>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Ecosystem Node Visualizer — drag to rotate"
    />
  );
}
