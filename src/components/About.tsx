import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../style";
import { services } from "../constant";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";
import portrait from "../assets/portrait.webp";

interface ServiceCardProps {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ index, title, icon }) => {
  // console.log(title + " " + icon)
  return (
    <Tilt
      className="xs:w-[250px] w-full"
      options={{ max: 45, scale: 1, speed: 450 }}
    >
      <motion.div
        variants={fadeIn("right", "spring", 0.5 * index, 0.75)}
        className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card"
      >
        <div
          className="bg-tertiary rounded-[20px] xs:py-5 xs:px-12 py-4 px-3
          xs:min-h-[280px] min-h-[150px] flex justify-center items-center flex-col"
        >
          <img
            src={icon}
            alt={title}
            className="xs:w-16 xs:h-16 w-12 h-12 object-contain"
          />
          <h3 className="text-white xs:text-[20px] text-[16px] font-bold text-center">
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  return (
    <>
      <div className="flex flex-col-reverse md:flex-row md:items-center gap-10">
        <div className="flex-1">
          <motion.div variants={textVariant()}>
            <p className={styles.sectionSubText}>Introduction</p>
            <h2 className={styles.sectionHeadText}>Overview.</h2>
          </motion.div>
          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="mt-4 text-secondary text-[17px]
            max-w-3xl leading-[30px]"
          >
            I'm Hao-Ping Chen, a senior computer science student at the
            University of Taipei, heading to National Tsing Hua University for
            my master's in fall 2027. I'm most interested in computer vision. My
            project X-Coach analyzes exercise form from video and became my
            first paper, at TANET 2026. I also intern at Genibuilder, working on
            an AI customer-service product, and I lead a student team building
            my department's classroom booking system.
          </motion.p>
        </div>
        <motion.div
          variants={fadeIn("left", "spring", 0.2, 0.75)}
          className="shrink-0 self-center"
        >
          <div className="green-pink-gradient p-[3px] rounded-full shadow-card">
            <img
              src={portrait}
              alt="Portrait of Hao-Ping"
              width={240}
              height={240}
              loading="lazy"
              className="sm:w-[240px] sm:h-[240px] w-[180px] h-[180px] rounded-full object-cover"
            />
          </div>
        </motion.div>
      </div>
      <div className="mt-20 grid grid-cols-2 gap-4 xs:flex xs:flex-wrap xs:gap-10">
        {services.map((service, index) => (
          <ServiceCard
            title={service.title}
            index={index}
            icon={service.icon}
          />
        ))}
      </div>
    </>
  );
};

const WrappedAbout = SectionWrapper(About, "about");
export default WrappedAbout;
