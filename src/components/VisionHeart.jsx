import React, { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Center, Resize, Float, OrbitControls } from "@react-three/drei";

function HeartModel() {
  const { scene, animations } = useGLTF("/Heart_65.glb");
  const groupRef = useRef(null);
  const { actions, names } = useAnimations(animations, groupRef);

  useEffect(() => {
    if (names.length > 0 && actions[names[0]]) {
      actions[names[0]].reset().play();
    }
  }, [actions, names]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <Resize scale={2.8}>
          <primitive object={scene} />
        </Resize>
      </Center>
    </group>
  );
}

export default function VisionHeart({ className = "" }) {
  return (
    <div
      className={`relative w-64 h-64 sm:w-84 sm:h-84 md:w-96 md:h-96 lg:w-115 lg:h-115 flex items-center justify-center ${className}`}
    >
      {/* Ambient glowing halos and futuristic focal rings */}
      <div className="absolute inset-0 rounded-full bg-[#80ced7]/20 blur-3xl animate-pulse pointer-events-none" />
      <div
        className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-76 md:h-76 rounded-full border border-[#80ced7]/30 animate-ping opacity-25 pointer-events-none"
        style={{ animationDuration: "3.5s" }}
      />
      <div className="absolute w-56 h-56 sm:w-76 sm:h-76 md:w-88 md:h-88 rounded-full border border-[#63C7B2]/25 pointer-events-none" />
      <div className="absolute w-40 h-40 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full border border-[#1A365D]/10 pointer-events-none" />

      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        className="cursor-grab active:cursor-grabbing"
      >
        <ambientLight intensity={2.6} />
        <directionalLight position={[5, 8, 5]} intensity={3.2} />
        <directionalLight position={[-5, -4, -3]} intensity={1.6} />
        <pointLight position={[0, 0, 3]} intensity={2.2} color="#80ced7" />
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.25} floatIntensity={0.35}>
            <HeartModel />
          </Float>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 1.5}
            minPolarAngle={Math.PI / 3}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/Heart_65.glb");
