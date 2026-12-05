import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import type { Group } from "three";

import CanvasLoader from "../Loader";

// Matches OrbitControls' default autoRotate speed (one turn every 30 s).
const SPIN_SPEED = (2 * Math.PI) / 30;

const Earth = ({ spin }: { spin: boolean }) => {
  const earth = useGLTF("./planet/scene.gltf");
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    if (spin && ref.current) ref.current.rotation.y -= SPIN_SPEED * delta;
  });

  return (
    <group ref={ref}>
      <primitive
        object={earth.scene}
        scale={1.5}
        position-y={0}
        rotation-y={0}
      />
    </group>
  );
};

// On phones the globe spins by itself but has no OrbitControls, which would
// capture touches and stop a swipe over the globe from scrolling the page.
const EarthCanvas = ({ isMobile = false }: { isMobile?: boolean }) => {
  return (
    <Canvas
      shadows
      frameloop={isMobile ? "always" : "demand"}
      dpr={[1, 2]}
      camera={{ position: [-4, 3, 6], fov: 45, near: 0.1, far: 200 }}
      gl={{ preserveDrawingBuffer: true }}
    >
      {!isMobile && (
        <OrbitControls
          autoRotate
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      )}
      {/* <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} /> */}
      <Suspense fallback={<CanvasLoader />}>
        <Earth spin={isMobile} />
      </Suspense>
      <Preload all />
    </Canvas>
  );
};

export default EarthCanvas;
