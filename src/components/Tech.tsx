import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constant";
import useIsMobile from "../hooks/useIsMobile";

const Tech = () => {
  // One WebGL context per ball: phones cap the number of live contexts,
  // so render plain icons there instead.
  const isMobile = useIsMobile();

  return (
    <div className="flex flex-row flex-wrap justify-center sm:gap-10 gap-6">
      {technologies.map((tech) =>
        isMobile ? (
          <div
            key={tech.name}
            className="w-20 h-20 rounded-full bg-[#fff8eb] flex items-center justify-center shadow-card"
          >
            <img
              src={tech.icon}
              alt={tech.name}
              title={tech.name}
              loading="lazy"
              className="w-12 h-12 object-contain"
            />
          </div>
        ) : (
          <div key={tech.name} className="w-28 h-28">
            <BallCanvas icon={tech.icon} />
          </div>
        ),
      )}
    </div>
  );
};

const TechSection = SectionWrapper(Tech, "tech");
export default TechSection;
