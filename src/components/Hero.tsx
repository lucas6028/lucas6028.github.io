import { motion } from "framer-motion";

import { styles } from "../style";
import { ComputersCanvas } from "./canvas";
import useIsMobile from "../hooks/useIsMobile";
import desktopPc from "../assets/desktop_pc.webp";

const Hero = () => {
  const isMobile = useIsMobile();

  return (
    <section className="relative w-full h-screen mx-auto">
      <div
        className={`${styles.paddingX} absolute 
      inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]" />
          <div className="w-1 sm:h-80 h-40 violet-gradient" />
        </div>
        <div>
          <h1 className={`${styles.heroHeadText} text-white`}>
            Hi, I'm <span className="text-[#acfffc]">Hao-Ping</span>
          </h1>
          <p className={`${styles.heroSubText} mt-2 text-white-100`}>
            I'm a CS student at the University of Taipei,{" "}
            <br className="hidden sm:block" />
            heading to NTHU
          </p>
        </div>
      </div>
      {isMobile ? (
        <img
          src={desktopPc}
          alt=""
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-[340px] w-[88%] max-w-[480px] pointer-events-none select-none"
        />
      ) : (
        <ComputersCanvas />
      )}
      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div
            className="w-[35px] h-[64px] rounded-3xl border-4 
          border-secondary flex justify-center items-start p-2"
          >
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                repeat: Infinity,
                repeatType: "loop",
                duration: 1.5,
              }}
              className="w-3 h-3 bg-secondary rounded-full mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
