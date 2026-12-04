import React, { useState } from "react";
import Head from "next/head";

import Avatar from "../../components/Avatar";
import Circles from "../../components/Circles";
import Icon from "../../components/Icon";
import { getContent } from "../../lib/content";
import { aboutSections, contentTypes } from "../../lib/contentTypes";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

const About = ({ aboutData }) => {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Animation variants for tabs
  const tabVariants = {
    inactive: { scale: 1 },
    active: { scale: 1.1, transition: { type: "spring", stiffness: 300 } }
  };

  // Animation variants for content items
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5
      }
    })
  };

  return (
    <>
    <Head>
        <title>Stories spark stunning designs</title>
        <meta
          name="description"
          content="I'm a passionate full-stack developer who turns real-world stories into stunning digital solutions. Learn more about my journey, skills, and projects."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
    </Head>
    <div className="bg-primary/30 min-h-screen py-32 text-center xl:text-left">
      <Circles />
      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        animate="show"
        exit="hidden"
        className="hidden xl:flex absolute bottom-0 -left-[350px]"
      >
        <Avatar />
      </motion.div>
      <div className="container mx-auto h-full flex flex-col items-center xl:flex-row gap-x-6">
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2
            variants={fadeIn("right", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2"
          >
            Stories spark <span className="text-yellow-400">stunning</span>{" "}
            designs.
          </motion.h2>
          <motion.p
            variants={fadeIn("right", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0"
          >
            {"3 years ago, I began my journey in tech as a developer. Since then, I've built full-stack apps, led university projects, and organized large-scale events that brought students together and boosted community engagement across campus."}
          </motion.p>
          <motion.div
            variants={fadeIn("right", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8"
          >
            <div className="flex flex-1 xl:gap-6">
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-yellow-400 mb-2">
                  <CountUp start={0} end={3} duration={5} /> +
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Years of experience
                </div>
              </div>
              <div className="relative flex-1 after:w-[1px] after:h-full after:bg-white/10 after:absolute after:top-0 after:right-0">
                <div className="text-2xl xl:text-4xl font-extrabold text-yellow-400 mb-2">
                  <CountUp start={0} end={10} duration={5} /> +
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Finished Projects
                </div>
              </div>
              <div className="relative flex-1">
                <div className="text-2xl xl:text-4xl font-extrabold text-yellow-400 mb-2">
                  <CountUp start={0} end={5} duration={5} /> +
                </div>
                <div className="text-xs uppercase tracking-[1px] leading-[1.4] max-w-[100px]">
                  Clients Reached
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        <motion.div
          variants={fadeIn("left", 0.4)}
          initial="hidden"
          animate="show"
          exit="hidden"
          className="flex flex-col w-full xl:max-w-[48%] h-[480px] mb-10"
        >
          {/* Stylized Navigation Tabs */}
          <div className="relative flex justify-center xl:justify-start mb-8 z-20">
            <div className=" sm:flex gap-x-2 p-1 bg-black/20 rounded-full backdrop-blur-sm">
              {aboutData.map((item, itemIndex) => (
                <motion.button
                  key={itemIndex}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    index === itemIndex
                      ? "bg-yellow-400 text-black"
                      : "text-white/70 hover:text-white"
                  }`}
                  onClick={() => setIndex(itemIndex)}
                  variants={tabVariants}
                  animate={index === itemIndex ? "active" : "inactive"}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.title}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Content Card with Scroll */}
          <motion.div
            className="bg-black/20 rounded-2xl p-6 h-[400px] backdrop-blur-sm border border-white/10 relative overflow-hidden text-left"
            whileHover={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            animate={{ 
              boxShadow: isHovered 
                ? "0 0 25px rgba(255, 209, 67, 0.3)" 
                : "0 0 0px rgba(255, 209, 67, 0)"
            }}
            transition={{ duration: 0.3 }}
          >
            {/* Yellow highlight line */}
            <div className="absolute left-0 top-0 w-1 h-full bg-yellow-400"></div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold mb-6 text-yellow-400 tracking-wider">
              {aboutData[index].title.toUpperCase()}
            </h3>
            
            {/* Scrollable content */}
            <div className="overflow-y-auto h-[320px] pr-4 custom-scrollbar pb-10">
              <motion.div
                initial="hidden"
                animate="visible"
                className="space-y-6"
              >
                {aboutData[index].info.map((item, itemIndex) => (
                  <motion.div
                    key={itemIndex}
                    className="relative"
                    variants={itemVariants}
                    custom={itemIndex}
                  >
                    <div className="flex flex-col bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all duration-300 border-l-2 border-yellow-400/70">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-md text-white">
                          {item.title}
                        </h4>
                        {item.stage && (
                          <span className="text-xs bg-yellow-400/20 text-yellow-400 px-2 py-1 rounded-full">
                            {item.stage}
                          </span>
                        )}
                      </div>
                      
                      {/* Icons display */}
                      {item.icons?.length > 0 && (
                        <div className="flex flex-wrap gap-3 mt-2">
                          {item.icons.map((icon) => (
                            <motion.div
                              key={icon}
                              className="text-2xl text-white bg-black/30 p-2 rounded-full"
                              whileHover={{ 
                                scale: 1.2, 
                                color: "#FFD143",
                                rotate: 10,
                              }}
                              transition={{ type: "spring", stiffness: 400 }}
                            >
                              <Icon name={icon} />
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
    </>
  );
};

// Content comes from the database. Saving in the admin panel refreshes the page;
// `revalidate` is the fallback.
export async function getStaticProps() {
  const aboutData = await Promise.all(
    aboutSections.map(async (section) => ({
      title: contentTypes[section].label.toLowerCase(),
      info: await getContent(section),
    }))
  );
  return { props: { aboutData }, revalidate: 60 };
}

export default About;