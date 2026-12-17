import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function SkillsSpace3DBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [, setWebglActive] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      const isSoftwareGl = detectSoftwareWebGL();
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
      );

      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height);

      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 120);
      camera.position.set(0, 0, 12.5);

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTexture;
      pmremGenerator.dispose();

      // Three-point lighting matching the orbital space backdrop
      const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.85);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0x60a5fa, 2.2);
      keyLight.position.set(8, 6, 10);
      scene.add(keyLight);

      const violetRim = new THREE.DirectionalLight(0xa855f7, 1.9);
      violetRim.position.set(-8, -5, 6);
      scene.add(violetRim);

      // Subtle 3D Depth Field (stars + tiny floating motes only)

      // Instanced Floating 3D Geometric Nodes
      const nodeCount = 28;
      const nodeGeo = new THREE.OctahedronGeometry(0.11, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        metalness: 0.7,
        roughness: 0.25,
        emissive: new THREE.Color(0x3b82f6),
        emissiveIntensity: 0.45,
      });
      const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
      nodeInstances.frustumCulled = false;
      scene.add(nodeInstances);

      const nodeSeeds = Array.from({ length: nodeCount }, (_, idx) => ({
        x: ((idx * 37) % 24) - 12,
        y: ((idx * 23) % 12) - 6,
        z: -2.5 - (idx % 9) * 1.15,
        speed: 0.45 + (idx % 5) * 0.14,
        phase: idx * 0.72,
        scale: 0.65 + (idx % 4) * 0.28,
      }));

      // Ambient 3D Star Dust
      const dustCount = 300;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        dustPos[i * 3] = (Math.random() - 0.5) * 34;
        dustPos[i * 3 + 1] = (Math.random() - 0.5) * 18;
        dustPos[i * 3 + 2] = -2 - Math.random() * 18;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      const dustMat = new THREE.PointsMaterial({
        color: 0xbfdbfe,
        size: 0.065,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      });
      const dustPoints = new THREE.Points(dustGeo, dustMat);
      scene.add(dustPoints);

      // Reusable GC-free math helpers
      const dummyObj = new THREE.Object3D();
      const pointerTarget = { x: 0, y: 0 };
      const camPos = { x: 0, y: 0 };

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
        pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const handleContextLost = (event: Event) => {
        event.preventDefault();
        setWebglActive(false);
      };
      const handleContextRestored = () => {
        setWebglActive(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(Math.round(entry.contentRect.width), 1);
          const h = Math.max(Math.round(entry.contentRect.height), 1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      });
      resizeObserver.observe(container);

      const clock = new THREE.Clock();
      let frameId = 0;
      let disposed = false;

      const updateScene = (delta: number, elapsed: number) => {
        // Floating geometric nodes
        for (let i = 0; i < nodeCount; i++) {
          const s = nodeSeeds[i];
          dummyObj.position.set(
            s.x + Math.cos(elapsed * s.speed * 0.6 + s.phase) * 0.35,
            s.y + Math.sin(elapsed * s.speed + s.phase) * 0.45,
            s.z
          );
          dummyObj.rotation.set(
            elapsed * s.speed + s.phase,
            elapsed * s.speed * 0.8,
            0
          );
          dummyObj.scale.setScalar(s.scale);
          dummyObj.updateMatrix();
          nodeInstances.setMatrixAt(i, dummyObj.matrix);
        }
        nodeInstances.instanceMatrix.needsUpdate = true;

        dustPoints.rotation.y = elapsed * 0.014;

        // Damped camera parallax
        camPos.x = THREE.MathUtils.damp(camPos.x, pointerTarget.x * 0.75, 3.4, delta);
        camPos.y = THREE.MathUtils.damp(camPos.y, -pointerTarget.y * 0.45, 3.4, delta);
        camera.position.x = camPos.x;
        camera.position.y = camPos.y;
        camera.lookAt(0, 0, -6);
      };

      const afterDraw = (cb: () => void) => {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        if (!gl || typeof gl.fenceSync !== 'function') {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      };

      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.1);
        const elapsed = clock.getElapsedTime();
        updateScene(delta, elapsed);
        renderer.render(scene, camera);

        if (!prefersReducedMotion) {
          if (isSoftwareGl) {
            afterDraw(tick);
          } else {
            frameId = requestAnimationFrame(tick);
          }
        }
      };

      updateScene(0.016, 0);
      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      }

      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('pointermove', handlePointerMove);
        resizeObserver.disconnect();
        renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
        renderer.domElement.removeEventListener(
          'webglcontextrestored',
          handleContextRestored
        );

        nodeGeo.dispose();
        nodeMat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        envTexture.dispose();
        renderer.dispose();
      };
    } catch {
      setWebglActive(false);
    }
  }, []);

  return (
    <div
      className="hidden dark:block absolute inset-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Orbital Space Background Image */}
      <img
        src="/assets/aistudio/image_639900f6.png"
        alt=""
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center select-none"
      />
      {/* Transparent 3D WebGL Layer */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />
      {/* Measured Contrast Scrim for Crisp Typography */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060B18]/75 via-[#060B18]/55 to-[#060B18]/80" />
    </div>
  );
}
