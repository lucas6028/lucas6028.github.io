import { Suspense, useState } from "react";
import {
  Decal,
  Float,
  OrbitControls,
  PerspectiveCamera,
  useTexture,
  View,
} from "@react-three/drei";
import CanvasLoader from "../Loader";

// Define the props for the Ball component
interface BallProps {
  imgUrl: string;
}

// Ball component that renders a 3D ball with a decal texture
const Ball = (props: BallProps) => {
  // Load the texture from the provided image URL
  const [decal] = useTexture([props.imgUrl]);

  return (
    // Float component to add floating animation to the ball
    <Float speed={1.75} rotationIntensity={1} floatIntensity={2}>
      <ambientLight intensity={0.25} />{" "}
      {/* Ambient light for general illumination */}
      <directionalLight position={[0, 0, 0.05]} />{" "}
      {/* Directional light for shading */}
      <mesh receiveShadow castShadow scale={2.75}>
        {" "}
        {/* Mesh for the ball */}
        <icosahedronGeometry args={[1, 1]} /> {/* Geometry of the ball */}
        <meshStandardMaterial
          color={"#fff8eb"}
          polygonOffset
          polygonOffsetFactor={-5}
          flatShading
        />{" "}
        {/* Material of the ball */}
        <Decal
          position={[0, 0, 1]}
          rotation={[2 * Math.PI, 0, 6.25]}
          map={decal}
        />{" "}
        {/* Decal texture on the ball */}
      </mesh>
    </Float>
  );
};

interface BallViewProps {
  icon: string;
  interactive: boolean;
  className: string;
}

// One ball drawn into the shared tech canvas (see Tech.tsx). All balls share
// a single WebGL context, so phones can show every ball in 3D.
const BallView = ({ icon, interactive, className }: BallViewProps) => {
  const [el, setEl] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setEl} className={className}>
      <View className="w-full h-full">
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={75} />
        <Suspense fallback={<CanvasLoader />}>
          {/* Drag to rotate on desktop only; on phones a swipe scrolls. */}
          {interactive && el && (
            <OrbitControls enableZoom={false} domElement={el} />
          )}
          <Ball imgUrl={icon} />
        </Suspense>
      </View>
    </div>
  );
};

export default BallView;
