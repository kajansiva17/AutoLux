import {
  ContactShadows,
  Environment,
  OrbitControls,
  PerspectiveCamera,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Group } from "three";

function Wheel({
  position,
  style,
}: {
  position: [number, number, number];
  style: string;
}) {
  const rim =
    style === "Black performance"
      ? "#101114"
      : style === "Silver premium"
        ? "#d8dadb"
        : "#92979a";
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.48, 0.48, 0.32, 32]} />
        <meshStandardMaterial color="#111214" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry
          args={[0.29, 0.29, 0.02, style === "Sport alloy" ? 10 : 6]}
        />
        <meshStandardMaterial color={rim} metalness={0.85} roughness={0.24} />
      </mesh>
    </group>
  );
}

function ProceduralCar({
  color,
  wheel,
  interior,
  variant,
}: {
  color: string;
  wheel: string;
  interior: string;
  variant: number;
}) {
  const group = useRef<Group>(null);
  const suv = variant === 1;
  const sporty = variant === 2;
  return (
    <group ref={group} rotation={[0, -0.35, 0]} position={[0, -0.15, 0]}>
      <mesh
        castShadow
        position={[0, 0.72, 0]}
        scale={[sporty ? 2.25 : 2.1, 0.47, suv ? 1.02 : 0.9]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.72}
          roughness={0.25}
          clearcoat={1}
        />
      </mesh>
      <mesh
        castShadow
        position={[-0.12, suv ? 1.28 : 1.2, 0]}
        scale={[suv ? 1.45 : 1.32, suv ? 0.62 : 0.5, 0.79]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color={color}
          metalness={0.65}
          roughness={0.24}
          clearcoat={1}
        />
      </mesh>
      <mesh
        position={[-0.1, suv ? 1.31 : 1.23, 0]}
        scale={[1.2, suv ? 0.48 : 0.39, 0.805]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color="#17252d"
          transmission={0.28}
          opacity={0.86}
          transparent
          roughness={0.1}
        />
      </mesh>
      <mesh position={[-0.18, 1.11, 0]} scale={[0.9, 0.24, 0.74]}>
        <boxGeometry />
        <meshStandardMaterial color={interior} roughness={0.75} />
      </mesh>
      <mesh position={[2.12, 0.77, 0]} scale={[0.05, 0.19, 0.66]}>
        <boxGeometry />
        <meshStandardMaterial
          color="#f5ead1"
          emissive="#e8c36e"
          emissiveIntensity={1.2}
        />
      </mesh>
      <mesh position={[-2.12, 0.75, 0]} scale={[0.05, 0.15, 0.63]}>
        <boxGeometry />
        <meshStandardMaterial
          color="#ae1727"
          emissive="#65101b"
          emissiveIntensity={1}
        />
      </mesh>
      <mesh position={[0, 0.47, 0]} scale={[2.17, 0.12, 0.92]}>
        <boxGeometry />
        <meshStandardMaterial color="#14171b" roughness={0.55} />
      </mesh>
      <Wheel position={[-1.35, 0.39, 0.88]} style={wheel} />
      <Wheel position={[1.35, 0.39, 0.88]} style={wheel} />
      <Wheel position={[-1.35, 0.39, -0.88]} style={wheel} />
      <Wheel position={[1.35, 0.39, -0.88]} style={wheel} />
    </group>
  );
}

export function CarScene({
  color,
  wheel,
  interior,
  variant,
  autoRotate,
}: {
  color: string;
  wheel: string;
  interior: string;
  variant: number;
  autoRotate: boolean;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.7]}
      aria-label="Interactive representative 3D vehicle preview"
    >
      <color attach="background" args={["#0d1015"]} />
      <fog attach="fog" args={["#0d1015", 8, 16]} />
      <PerspectiveCamera makeDefault position={[5, 2.8, 5]} fov={38} />
      <ambientLight intensity={1.1} />
      <spotLight
        castShadow
        position={[3, 7, 4]}
        angle={0.5}
        penumbra={1}
        intensity={80}
      />
      <pointLight position={[-4, 2, -2]} intensity={18} color="#809ab8" />
      <Suspense fallback={null}>
        <ProceduralCar
          color={color}
          wheel={wheel}
          interior={interior}
          variant={variant}
        />
        <Environment files={`${import.meta.env.BASE_URL}potsdamer_platz_1k.hdr`} />
        <ContactShadows
          position={[0, 0.02, 0]}
          opacity={0.65}
          scale={10}
          blur={2.5}
        />
      </Suspense>
      <OrbitControls
        makeDefault
        autoRotate={autoRotate}
        autoRotateSpeed={0.8}
        minDistance={4}
        maxDistance={10}
        maxPolarAngle={Math.PI / 2.05}
        target={[0, 0.8, 0]}
      />
    </Canvas>
  );
}
