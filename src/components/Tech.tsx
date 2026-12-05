import { useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { View } from "@react-three/drei";

import { BallView } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constant";
import useIsMobile from "../hooks/useIsMobile";

const Tech = () => {
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLDivElement>(null!);

  return (
    <div ref={containerRef} className="relative">
      <div className="flex flex-row flex-wrap justify-center sm:gap-10 gap-6">
        {technologies.map((tech) => (
          <BallView
            key={tech.name}
            icon={tech.icon}
            interactive={!isMobile}
            className={isMobile ? "w-20 h-20" : "w-28 h-28"}
          />
        ))}
      </div>
      {/* One canvas behind all the balls: a single WebGL context instead of
          one per ball, which phones (especially iPhone Safari) cannot afford. */}
      <Canvas
        frameloop="demand"
        eventSource={containerRef}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <View.Port />
      </Canvas>
    </div>
  );
};

const TechSection = SectionWrapper(Tech, "tech");
export default TechSection;
