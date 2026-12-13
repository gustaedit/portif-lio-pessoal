import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type PortfolioMode = 'dev' | 'cyber';

interface Scene3DProps {
  mode: PortfolioMode;
}

interface ModePalette {
  particle: number;
  line: number;
  wireframePrimary: number;
  wireframeSecondary: number;
  fog: number;
}

const MODE_PALETTES: Record<PortfolioMode, ModePalette> = {
  dev: {
    particle: 0x38bdf8,
    line: 0x0ea5e9,
    wireframePrimary: 0x7dd3fc,
    wireframeSecondary: 0x0284c7,
    fog: 0x050b18,
  },
  cyber: {
    particle: 0xe4e4e7,
    line: 0x71717a,
    wireframePrimary: 0xd4d4d8,
    wireframeSecondary: 0x52525b,
    fog: 0x050505,
  },
};

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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

function createCircularParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
    gradient.addColorStop(0.35, 'rgba(255, 255, 255, 0.85)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function Scene3D({ mode }: Scene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<PortfolioMode>(mode);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initialPalette = MODE_PALETTES[modeRef.current];
    const sceneFog = new THREE.FogExp2(initialPalette.fog, 0.013);
    scene.fog = sceneFog;

    const camera = new THREE.PerspectiveCamera(
      58,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    camera.position.set(0, 0, 32);

    // 1. Particle Network Mesh
    const particleCount = window.innerWidth < 768 ? 85 : 155;
    const positions = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount * 3);

    const boundsX = 34;
    const boundsY = 23;
    const boundsZ = 16;

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * boundsX * 2;
      positions[i * 3 + 1] = (Math.random() - 0.5) * boundsY * 2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * boundsZ * 2;

      velocities[i * 3] = (Math.random() - 0.5) * 1.45;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 1.25;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.85;
    }

    const particleGeometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    particleGeometry.setAttribute('position', posAttr);

    const particleTexture = createCircularParticleTexture();
    const particleMaterial = new THREE.PointsMaterial({
      color: initialPalette.particle,
      size: 0.62,
      map: particleTexture,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 2. Pre-allocated Dynamic Connecting Lines (Zero GC per frame)
    const maxSegments = 2200;
    const lineArray = new Float32Array(maxSegments * 6);
    const lineGeometry = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(lineArray, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeometry.setAttribute('position', linePosAttr);
    lineGeometry.setDrawRange(0, 0);

    const lineMaterial = new THREE.LineBasicMaterial({
      color: initialPalette.line,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });

    const lineMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    lineMesh.frustumCulled = false;
    scene.add(lineMesh);

    // 3. Composite Multi-Part Central Wireframe Core (THREE.Group)
    const coreAnchor = new THREE.Group();
    coreAnchor.position.set(window.innerWidth < 1024 ? 0 : 12.5, 0.5, -7);
    scene.add(coreAnchor);

    // Developer Core Group (3 distinct parts)
    const devGroup = new THREE.Group();
    const devTorusKnotGeo = new THREE.TorusKnotGeometry(6.6, 1.5, 84, 14);
    const devTorusMat = new THREE.MeshBasicMaterial({
      color: MODE_PALETTES.dev.wireframePrimary,
      wireframe: true,
      transparent: true,
      opacity: modeRef.current === 'dev' ? 0.16 : 0,
    });
    const devTorusKnot = new THREE.Mesh(devTorusKnotGeo, devTorusMat);

    const devRingGeo = new THREE.TorusGeometry(11.2, 0.08, 12, 72);
    const devRingMat = new THREE.MeshBasicMaterial({
      color: MODE_PALETTES.dev.wireframeSecondary,
      wireframe: true,
      transparent: true,
      opacity: modeRef.current === 'dev' ? 0.22 : 0,
    });
    const devOrbitRing = new THREE.Mesh(devRingGeo, devRingMat);
    devOrbitRing.rotation.x = Math.PI / 3;

    const devCoreGeo = new THREE.OctahedronGeometry(3.1, 1);
    const devCoreMat = new THREE.MeshBasicMaterial({
      color: MODE_PALETTES.dev.wireframePrimary,
      wireframe: true,
      transparent: true,
      opacity: modeRef.current === 'dev' ? 0.2 : 0,
    });
    const devInnerCore = new THREE.Mesh(devCoreGeo, devCoreMat);

    devGroup.add(devTorusKnot, devOrbitRing, devInnerCore);
    coreAnchor.add(devGroup);

    // Cybersecurity Core Group (3 distinct parts)
    const cyberGroup = new THREE.Group();
    const cyberShieldGeo = new THREE.IcosahedronGeometry(9.0, 1);
    const cyberShieldMat = new THREE.MeshBasicMaterial({
      color: MODE_PALETTES.cyber.wireframePrimary,
      wireframe: true,
      transparent: true,
      opacity: modeRef.current === 'cyber' ? 0.17 : 0,
    });
    const cyberShield = new THREE.Mesh(cyberShieldGeo, cyberShieldMat);

    const cyberLatticeBase = new THREE.DodecahedronGeometry(6.1, 0);
    const cyberLatticeEdges = new THREE.EdgesGeometry(cyberLatticeBase);
    cyberLatticeBase.dispose();
    const cyberLatticeMat = new THREE.LineBasicMaterial({
      color: MODE_PALETTES.cyber.wireframeSecondary,
      transparent: true,
      opacity: modeRef.current === 'cyber' ? 0.34 : 0,
    });
    const cyberLattice = new THREE.LineSegments(cyberLatticeEdges, cyberLatticeMat);

    const cyberCoreGeo = new THREE.OctahedronGeometry(3.3, 0);
    const cyberCoreMat = new THREE.MeshBasicMaterial({
      color: MODE_PALETTES.cyber.wireframePrimary,
      wireframe: true,
      transparent: true,
      opacity: modeRef.current === 'cyber' ? 0.24 : 0,
    });
    const cyberInnerPrism = new THREE.Mesh(cyberCoreGeo, cyberCoreMat);

    cyberGroup.add(cyberShield, cyberLattice, cyberInnerPrism);
    coreAnchor.add(cyberGroup);

    // Pre-allocated color & pointer tracking helpers
    const targetParticleColor = new THREE.Color(initialPalette.particle);
    const targetLineColor = new THREE.Color(initialPalette.line);
    const targetFogColor = new THREE.Color(initialPalette.fog);
    const lookTarget = new THREE.Vector3(0, 0, 0);

    let mouseX = 0;
    let mouseY = 0;
    let scrollY = window.scrollY;
    let contextLost = false;
    let frameId = 0;
    let devBlend = modeRef.current === 'dev' ? 1 : 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      coreAnchor.position.x = width < 1024 ? 0 : 12.5;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };

    const handleContextRestored = () => {
      contextLost = false;
      tick();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(delta: number) {
      const activeMode = modeRef.current;
      const palette = MODE_PALETTES[activeMode];

      // Smoothly damp colors
      targetParticleColor.setHex(palette.particle);
      targetLineColor.setHex(palette.line);
      targetFogColor.setHex(palette.fog);

      const colorDamp = 1 - Math.exp(-5 * delta);
      particleMaterial.color.lerp(targetParticleColor, colorDamp);
      lineMaterial.color.lerp(targetLineColor, colorDamp);
      sceneFog.color.lerp(targetFogColor, colorDamp);

      // Smoothly crossfade geometric core between Dev and Cyber
      const targetDevBlend = activeMode === 'dev' ? 1 : 0;
      devBlend = THREE.MathUtils.damp(devBlend, targetDevBlend, 6, delta);
      const cyberBlend = 1 - devBlend;

      devGroup.visible = devBlend > 0.01;
      devGroup.scale.setScalar(0.84 + 0.16 * devBlend);
      devTorusMat.opacity = 0.16 * devBlend;
      devRingMat.opacity = 0.22 * devBlend;
      devCoreMat.opacity = 0.2 * devBlend;

      cyberGroup.visible = cyberBlend > 0.01;
      cyberGroup.scale.setScalar(0.84 + 0.16 * cyberBlend);
      cyberShieldMat.opacity = 0.17 * cyberBlend;
      cyberLatticeMat.opacity = 0.34 * cyberBlend;
      cyberCoreMat.opacity = 0.24 * cyberBlend;

      // Update particle positions (paused if reduced motion)
      if (!prefersReducedMotion) {
        for (let i = 0; i < particleCount; i++) {
          const ix = i * 3;
          const iy = ix + 1;
          const iz = ix + 2;

          positions[ix] += velocities[ix] * delta;
          positions[iy] += velocities[iy] * delta;
          positions[iz] += velocities[iz] * delta;

          if (positions[ix] > boundsX || positions[ix] < -boundsX) {
            velocities[ix] *= -1;
            positions[ix] = THREE.MathUtils.clamp(positions[ix], -boundsX, boundsX);
          }
          if (positions[iy] > boundsY || positions[iy] < -boundsY) {
            velocities[iy] *= -1;
            positions[iy] = THREE.MathUtils.clamp(positions[iy], -boundsY, boundsY);
          }
          if (positions[iz] > boundsZ || positions[iz] < -boundsZ) {
            velocities[iz] *= -1;
            positions[iz] = THREE.MathUtils.clamp(positions[iz], -boundsZ, boundsZ);
          }
        }
        posAttr.needsUpdate = true;
      }

      // Compute dynamic connection lines in pre-allocated buffer
      let segCount = 0;
      const distThresholdSq = 66;
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3;
        const ax = positions[ix];
        const ay = positions[ix + 1];
        const az = positions[ix + 2];

        for (let j = i + 1; j < particleCount; j++) {
          if (segCount >= maxSegments) break;
          const jx = j * 3;
          const dx = ax - positions[jx];
          const dy = ay - positions[jx + 1];
          const dz = az - positions[jx + 2];
          const distSq = dx * dx + dy * dy + dz * dz;

          if (distSq < distThresholdSq) {
            const offset = segCount * 6;
            lineArray[offset] = ax;
            lineArray[offset + 1] = ay;
            lineArray[offset + 2] = az;
            lineArray[offset + 3] = positions[jx];
            lineArray[offset + 4] = positions[jx + 1];
            lineArray[offset + 5] = positions[jx + 2];
            segCount++;
          }
        }
        if (segCount >= maxSegments) break;
      }
      linePosAttr.needsUpdate = true;
      lineGeometry.setDrawRange(0, segCount * 2);

      // Rotate multi-part wireframe cores
      if (!prefersReducedMotion) {
        devTorusKnot.rotation.x += delta * 0.14;
        devTorusKnot.rotation.y += delta * 0.2;
        devOrbitRing.rotation.z += delta * 0.18;
        devInnerCore.rotation.y -= delta * 0.32;

        cyberShield.rotation.y += delta * 0.16;
        cyberShield.rotation.x += delta * 0.08;
        cyberLattice.rotation.y -= delta * 0.22;
        cyberLattice.rotation.z += delta * 0.11;
        cyberInnerPrism.rotation.x -= delta * 0.3;
      }

      // Smooth camera parallax from pointer & scroll
      const scrollOffset = Math.min(scrollY * 0.0042, 12);
      const targetCamX = prefersReducedMotion ? 0 : mouseX * 3.1;
      const targetCamY = (prefersReducedMotion ? 0 : -mouseY * 2.1) - scrollOffset;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 4.5, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, delta);
      coreAnchor.rotation.z = THREE.MathUtils.damp(
        coreAnchor.rotation.z,
        prefersReducedMotion ? 0 : -mouseX * 0.14,
        4,
        delta
      );

      lookTarget.set(0, -scrollOffset * 0.85, 0);
      camera.lookAt(lookTarget);
    }

    function tick() {
      if (contextLost) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      updateScene(delta);
      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        // Render once on reduced motion unless mode changes; keep lightweight check
        frameId = window.setTimeout(tick, 250);
      } else if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      particleGeometry.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();

      devTorusKnotGeo.dispose();
      devTorusMat.dispose();
      devRingGeo.dispose();
      devRingMat.dispose();
      devCoreGeo.dispose();
      devCoreMat.dispose();

      cyberShieldGeo.dispose();
      cyberShieldMat.dispose();
      cyberLatticeEdges.dispose();
      cyberLatticeMat.dispose();
      cyberCoreGeo.dispose();
      cyberCoreMat.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      aria-hidden="true"
      style={
        webglFailed
          ? {
              background:
                mode === 'dev'
                  ? 'radial-gradient(circle at 75% 25%, rgba(56, 189, 248, 0.14), transparent 55%)'
                  : 'radial-gradient(circle at 75% 25%, rgba(228, 228, 231, 0.09), transparent 55%)',
            }
          : undefined
      }
    />
  );
}
