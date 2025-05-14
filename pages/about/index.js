import React, { useState } from "react";

// icons
import { RiTeamFill } from "react-icons/ri";
import {
  FaReact,
  FaWordpress,
  FaFigma,
  FaPython,
  FaNode,
  FaProjectDiagram,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiSpringboot,
  SiCanva,
  SiAdobephotoshop,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";


import Avatar from "../../components/Avatar";
import Circles from "../../components/Circles";
import CountUp from "react-countup";

//  data
const aboutData = [
  {
    title: "skills",
    info: [
      {
        title: "Web Development",
        icons: [
          <FaReact />,
          <SiNextdotjs />,
          <SiTypescript />,
          <FaNode />,
          <FaPython />,
          <SiSpringboot />,
          <FaWordpress />,
          <SiTailwindcss />,
        
        ],
      },
      {
        title: "UI/UX Design",
        icons: [<FaFigma />, <SiCanva />, <SiAdobephotoshop />],
      },
      {
        title: "Project Management & Team Work",
        icons: [<FaProjectDiagram />, <RiTeamFill />],
      },
    ],
  },
  {
    title: "awards",
    info: [
      {
        title: "SpiritX Coding Challenge - Top 10",
        stage: "2025",
      },
      {
        title: "MoraExtreame by IEEE - Top 40",
        stage: "2024",
      },
      {
        title: "Best Pillar Member - MoraSpirit",
        stage: "2023 - 2024",
      },
      {
        title: "Mind Chanllenge'24 - Participant",
        stage: "2024",
      },
    ],
  },
  {
    title: "experience",
    info: [
      {
        title: "Computer Science & Engineering University of Moratuwa",
        stage: "Present",
      },
      {
        title: "Software Engineer - WIWIS AI",
        stage: "2025 - Present",
      },
      {
        title: "Head of Special Projects Pillar - MoraSpirit",
        stage: "2025 - Present",
      },
      {
        title: "Member of Special Projects Pillar - MoraSpirit",
        stage: "2023 - 2025",
      },
      {
        title: "Co-Chairperson Cricket Fiesta - MoraSpirit",
        stage: "2024",
      },
      {
        title: "Co-Chairperson Food Carnival - MoraSpirit",
        stage: "2024",
      },
      {
        title: "OC Member Spitzer 2.0 - MoraSpirit",
        stage: "2023",
      },
      {
        title: "Logistics Team Leader Epilogue'23 - MoraSpirit",
        stage: "2023",
      },
      {
        title: "OC Member SLIOT Challenge - SLIOT",
        stage: "2025",
      },
    ],
  },
  {
    title: "credentials",
    info: [
      {
        title: "Advanced React - Meta",
        stage: "2025",
      },
      {
        title: "React Basics - Meta",
        stage: "2024",
      },
      {
        title: "Python Programming - UOM",
        stage: "2023",
      },
      {
        title: "Web Design for Beginners - UOM",
        stage: "2023",
      },
      {
        title: "Freelance Master Course - Udemy",
        stage: "2023",
      },
      {
        title: "NFT Crypto Master Course - Udemy",
        stage: "2023",
      },
      {
        title: "Social Media Marketing Master Course - Udemy",
        stage: "2023",
      },
      {
        title: "Youtube Master Course - Udemy",
        stage: "2022",
      },
      {
        title: "Python for Beginners - UOM",
        stage: "2022",
      },

    ],
  },
  
];

import { motion } from "framer-motion";
import { fadeIn } from "../../variants";

const About = () => {
  const [index, setIndex] = useState(0);
  return (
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
           className="h2">
            Stories spark <span className="text-yellow-400">stunning</span>{" "}
            designs.
          </motion.h2>
          <motion.p 
           variants={fadeIn("right", 0.4)}
           initial="hidden"
           animate="show"
           exit="hidden"
           className="max-w-[500px] mx-auto xl:mx-0 mb-6 xl:mb-12 px-2 xl:px-0">
            3 years ago, I began my journey in tech as a developer. Since then,
            I’ve built full-stack apps, led university projects, and organized
            large-scale events that brought students together and boosted
            community engagement across campus.
          </motion.p>
          <motion.div 
           variants={fadeIn("right", 0.6)}
           initial="hidden"
           animate="show"
           exit="hidden"
           className="flex md:max-w-xl xl:max-w-none mx-auto xl:mx-0 mb-8 ">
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
              <div className="relative flex-1 ">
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
         className="flex flex-col w-full xl:max-w-[48%] h-[480px] ">
          <div className="flex gap-x-4 xl:gap-x-8 mx-auto xl:mx-0 mb-4 relative z-20">
            {aboutData.map((item, itemIndex) => {
              return (
                <div
                  key={itemIndex}
                  className={`${
                    index === itemIndex &&
                    "text-yellow-400 after:w-[100%] after:bg-yellow-400 after:transition-all after:duration-300"
                  } cursor-pointer capitalize xl:text-lg relative after:w-8 after:h-[2px] after:bg-white after:absolute after:-bottom-1 after:left-0`}
                  onClick={() => setIndex(itemIndex)}
                >
                  {item.title}
                </div>
              );
            })}
          </div>
          <div className="py-2 xl:py-6 flex flex-col gap-y-2 xl:gap-y-4 items-center xl:items-start pb-52">
            {aboutData[index].info.map((item, itemIndex) => {
              return (
                <div
                  key={itemIndex}
                  className="flex-1 flex flex-col md:flex-row max-w-max gap-x-2 items-center text-white/60 "
                >
                  <div className="font-light mb-2 md:mb-0">{item.title}</div>
                  <div className="hidden md:flex">-</div>
                  <div>{item.stage}</div>
                  <div className="flex gap-4">
                    {item.icons?.map((icon, itemIndex) => {
                      return <div className="text-2xl text-white">{icon}</div>;
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
