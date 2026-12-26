import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function createTeardropGeometry(): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 40;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = bottom pole, 1 = top tip
    // Classic smooth teardrop parametric profile
    const y = (t - 0.36) * 2.55;
    const radius = Math.sin(t * Math.PI) * Math.pow(1 - t * 0.72, 0.55) * 1.18;
    points.push(new THREE.Vector2(Math.max(0.0001, radius), y));
  }
  const geo = new THREE.LatheGeometry(points, 48);
  geo.computeVertexNormals();
  return geo;
}

function createBiconcaveCellGeometry(): THREE.LatheGeometry {
  const points: THREE.Vector2[] = [];
  const steps = 28;
  // Biconcave erythrocyte cross-section (Evans & Fung approximation)
  for (let i = 0; i <= steps; i++) {
    const theta = (i / steps) * Math.PI;
    const r = Math.sin(theta) * 0.28;
    const normR = r / 0.28;
    const halfThick =
      0.085 *
      Math.sqrt(Math.max(0, 1 - normR * normR * 0.96)) *
      (0.28 + 1.35 * normR * normR);
    const y = Math.cos(theta) >= 0 ? halfThick : -halfThick;
    points.push(new THREE.Vector2(Math.max(0.0001, r), y));
  }
  const geo = new THREE.LatheGeometry(points, 32);
  geo.computeVertexNormals();
  return geo;
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = new RoomEnvironment();
    const renderTarget = pmrem.fromScene(env, 0.04);
    scene.environment = renderTarget.texture;
    env.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      renderTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

const RBC_CONFIG = [
  { orbitR: 1.85, speed: 0.42, yOffset: 0.75, phase: 0.2, scale: 1.0 },
  { orbitR: 2.15, speed: -0.34, yOffset: -0.65, phase: 1.4, scale: 0.85 },
  { orbitR: 1.7, speed: 0.52, yOffset: -0.15, phase: 2.7, scale: 0.78 },
  { orbitR: 2.35, speed: 0.28, yOffset: 0.42, phase: 3.9, scale: 0.92 },
  { orbitR: 1.95, speed: -0.45, yOffset: 0.95, phase: 4.8, scale: 0.72 },
  { orbitR: 2.05, speed: 0.36, yOffset: -0.9, phase: 5.6, scale: 0.88 },
  { orbitR: 1.55, speed: -0.38, yOffset: 0.12, phase: 0.95, scale: 0.68 },
];

function BloodDropRig() {
  const groupRef = useRef<THREE.Group>(null);
  const dropGroupRef = useRef<THREE.Group>(null);
  const rbcRefs = useRef<(THREE.Mesh | null)[]>([]);

  const dropGeo = useMemo(() => createTeardropGeometry(), []);
  const coreGeo = useMemo(() => new THREE.SphereGeometry(0.42, 24, 24), []);
  const ringGeo = useMemo(() => new THREE.TorusGeometry(1.42, 0.014, 12, 64), []);
  const rbcGeo = useMemo(() => createBiconcaveCellGeometry(), []);

  const dropMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d1113b'),
        emissive: new THREE.Color('#3b0311'),
        emissiveIntensity: 0.28,
        roughness: 0.12,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        ior: 1.46,
        reflectivity: 0.9,
        sheen: 0.35,
        sheenColor: new THREE.Color('#fb7185'),
      }),
    []
  );

  const coreMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#fb7185'),
        emissive: new THREE.Color('#e11d48'),
        emissiveIntensity: 0.65,
        roughness: 0.4,
        metalness: 0.1,
      }),
    []
  );

  const ringMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#fda4af'),
        roughness: 0.28,
        metalness: 0.65,
        transparent: true,
        opacity: 0.45,
      }),
    []
  );

  const rbcMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#be123c'),
        emissive: new THREE.Color('#4c0519'),
        emissiveIntensity: 0.2,
        roughness: 0.26,
        metalness: 0.02,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18,
      }),
    []
  );

  useEffect(() => {
    return () => {
      dropGeo.dispose();
      coreGeo.dispose();
      ringGeo.dispose();
      rbcGeo.dispose();
      dropMat.dispose();
      coreMat.dispose();
      ringMat.dispose();
      rbcMat.dispose();
    };
  }, [dropGeo, coreGeo, ringGeo, rbcGeo, dropMat, coreMat, ringMat, rbcMat]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    // Double-beat "lub-dub" cardiac pulse (72 BPM = 1.2 Hz)
    const beatCycle = (t * 1.15) % 1;
    const lub = Math.exp(-Math.pow((beatCycle - 0.14) / 0.055, 2));
    const dub = Math.exp(-Math.pow((beatCycle - 0.3) / 0.048, 2)) * 0.72;
    const pulse = 1 + (lub + dub) * 0.085;

    if (dropGroupRef.current) {
      dropGroupRef.current.scale.setScalar(pulse);
      dropGroupRef.current.rotation.y += dt * 0.55;
      dropGroupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
    }

    // Smooth mouse follow with exponential damping
    if (groupRef.current) {
      const targetRotX = -state.pointer.y * 0.28;
      const targetRotY = state.pointer.x * 0.42;
      groupRef.current.rotation.x = THREE.MathUtils.damp(
        groupRef.current.rotation.x,
        targetRotX,
        5.5,
        dt
      );
      groupRef.current.rotation.y = THREE.MathUtils.damp(
        groupRef.current.rotation.y,
        targetRotY,
        5.5,
        dt
      );
    }

    // Floating red blood cell orbital drift
    RBC_CONFIG.forEach((cfg, idx) => {
      const mesh = rbcRefs.current[idx];
      if (!mesh) return;
      const angle = t * cfg.speed + cfg.phase;
      mesh.position.x = Math.cos(angle) * cfg.orbitR;
      mesh.position.z = Math.sin(angle) * (cfg.orbitR * 0.72);
      mesh.position.y = cfg.yOffset + Math.sin(t * 1.1 + cfg.phase) * 0.16;
      mesh.rotation.x = t * 0.6 + cfg.phase;
      mesh.rotation.z = t * 0.45 + cfg.phase * 0.5;
    });
  });

  return (
    <group ref={groupRef}>
      {/* Primary Hero Blood Drop (Composite Group) */}
      <group ref={dropGroupRef}>
        <mesh geometry={dropGeo} material={dropMat} castShadow />
        <mesh geometry={coreGeo} material={coreMat} position={[0, -0.2, 0]} />
      </group>

      {/* Subtle orbital calibration ring */}
      <mesh
        geometry={ringGeo}
        material={ringMat}
        rotation={[Math.PI * 0.36, 0.2, 0]}
      />

      {/* Floating biconcave red blood cells */}
      {RBC_CONFIG.map((cfg, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            rbcRefs.current[idx] = el;
          }}
          geometry={rbcGeo}
          material={rbcMat}
          scale={cfg.scale}
        />
      ))}
    </group>
  );
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticBloodFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 180 220" className="h-56 w-48 drop-shadow-xl">
        <defs>
          <radialGradient id="dropFallback" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="45%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </radialGradient>
        </defs>
        <path
          d="M90 12 C90 12, 24 94, 24 142 C24 180, 53 208, 90 208 C127 208, 156 180, 156 142 C156 94, 90 12, 90 12 Z"
          fill="url(#dropFallback)"
        />
        <path
          d="M60 112 C52 132, 54 156, 68 172"
          fill="none"
          stroke="white"
          strokeOpacity="0.45"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function HeroBloodScene() {
  const [isSoftwareGl] = useState(() => detectSoftwareWebGL());
  const [heartbeatLabel, setHeartbeatLabel] = useState('72 BPM');

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeartbeatLabel((prev) => (prev === '72 BPM' ? '74 BPM' : '72 BPM'));
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative h-[340px] w-full sm:h-[400px] lg:h-[440px]">
      <CanvasErrorBoundary fallback={<StaticBloodFallback />}>
        <Canvas
          dpr={isSoftwareGl ? 1 : [1, 2]}
          camera={{ position: [0, 0.1, 5.1], fov: 40 }}
          gl={{
            antialias: !isSoftwareGl,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.1,
          }}
        >
          <StudioEnvironment />
          <hemisphereLight args={['#fff1f2', '#334155', 0.7]} />
          <directionalLight position={[4, 6, 5]} intensity={1.7} color="#fff5f5" />
          <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#fda4af" />
          <BloodDropRig />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Move cursor to tilt · Heartbeat pulse ({heartbeatLabel})</span>
        <span className="font-mono-num">Mysuru 570xxx–571xxx</span>
      </div>
    </div>
  );
}
