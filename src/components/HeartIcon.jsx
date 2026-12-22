import React, { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Center, Resize } from "@react-three/drei";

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
      groupRef.current.rotation.y += delta * 0.75;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <Resize scale={2.2}>
          <primitive object={scene} />
        </Resize>
      </Center>
    </group>
  );
}

export default function HeartIcon() {
  return (
    <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 flex items-center justify-center ml-1 sm:ml-1.5 cursor-pointer">
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 4.5], fov: 45 }}
      >
        <ambientLight intensity={2.2} />
        <directionalLight position={[5, 8, 5]} intensity={2.5} />
        <directionalLight position={[-5, -4, -3]} intensity={1.2} />
        <Suspense fallback={null}>
          <HeartModel />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/Heart_65.glb");
