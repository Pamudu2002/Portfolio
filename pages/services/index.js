import React from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../../variants";
import Head from "next/head";

// Icons
import { MdOutlineDesignServices, MdDeveloperMode, MdOutlineManageAccounts } from "react-icons/md";
import { FaCode, FaLaptopCode, FaServer, FaMobileAlt } from "react-icons/fa";
import { SiWebflow, SiAdobexd } from "react-icons/si";
import { BsArrowRight } from "react-icons/bs";
import  Link  from "next/link";

// Import Circles component (if used in your About page)
import Circles from "../../components/Circles";

// Service data
const services = [
  {
    icon: <FaLaptopCode />,
    title: "Web Development",
    description: "Creating responsive, modern websites and web applications using React, Next.js, and Node.js.",
  },
  {
    icon: <FaServer />,
    title: "Backend Development",
    description: "Building robust server-side applications with Node.js, Python, and Spring Boot.",
  },
  {
    icon: <MdOutlineDesignServices />,
    title: "UI/UX Design",
    description: "Designing user-centered interfaces that are both beautiful and functional using Figma and Adobe tools.",
  },
  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    description: "Creating websites that work flawlessly across all devices and screen sizes.",
  },
  {
    icon: <SiWebflow />,
    title: "CMS Development",
    description: "Building custom WordPress solutions that are easy to manage and update.",
  },
  {
    icon: <MdOutlineManageAccounts />,
    title: "Project Management",
    description: "Leading projects from concept to completion with effective communication and planning.",
  },
];

const Services = () => {
  return (
    <>
     <Head>
        <title>My Services</title>
        <meta
          name="description"
          content="Welcome to my portfolio website, where creativity meets technology. Explore my projects and discover how I can help you bring your ideas to life."
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </Head>
    <div className="bg-primary/30 h-screen relative overflow-hidden">
      {/* Background elements */}
      <Circles />
      
      <div className="container mx-auto h-full flex flex-col">
        {/* Fixed Header */}
        <div className="pt-32 pb-8">
          <motion.h2
            variants={fadeIn("down", 0.2)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="h2 text-center mb-6"
          >
            My <span className="text-yellow-400">Services</span>
          </motion.h2>
          <motion.p
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="max-w-[600px] text-center mx-auto"
          >
            I offer a range of services to help bring your digital vision to life with modern
            technology and creative solutions.
          </motion.p>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar pb-8 px-4">
          {/* Services Grid */}
          <motion.div
            variants={fadeIn("up", 0.4)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {services.map((service, index) => (
              <motion.div
                variants={fadeIn("up", 0.1 * (index + 1))}
                initial="hidden"
                animate="show"
                exit="hidden"
                key={index}
                className="border border-white/20 rounded-xl p-6 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-4xl text-yellow-400 mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-white/70">{service.description}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Stay Updated Section */}
          <motion.div
            variants={fadeIn("up", 0.6)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-8 md:p-12 flex flex-col items-center text-center mb-16"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-yellow-400/20 rounded-full mb-6">
              <FaCode className="text-3xl text-yellow-400" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Stay Updated!</h3>
            <p className="text-white/80 max-w-[700px] mb-8">
              {"I'm not currently accepting outside projects, but I will be soon."}
              Stay informed about my availability and upcoming services.
            </p>
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn-lg p-4 rounded-full bg-yellow-400 hover:bg-yellow-500 text-black flex items-center gap-2 group"
              >
                Get in Touch
                <BsArrowRight className="text-lg transition-transform duration-300 group-hover:translate-x-2" />
              </motion.button>
            </Link>
          </motion.div>

          {/* Why Choose Me Section */}
          <motion.div
            variants={fadeIn("up", 0.7)}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="pb-36"
          >
            <h3 className="text-2xl font-bold text-center mb-10">
              Why Choose <span className="text-yellow-400">My Services</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <MdDeveloperMode className="text-3xl text-yellow-400" />
                </div>
                <h4 className="text-xl font-semibold mb-2">Modern Tech Stack</h4>
                <p className="text-white/70">
                  Using the latest technologies to build fast, secure, and scalable applications.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <SiAdobexd className="text-3xl text-yellow-400" />
                </div>
                <h4 className="text-xl font-semibold mb-2">User-Centered Design</h4>
                <p className="text-white/70">
                  Creating experiences that delight users while meeting business objectives.
                </p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
                  <MdOutlineManageAccounts className="text-3xl text-yellow-400" />
                </div>
                <h4 className="text-xl font-semibold mb-2">End-to-End Solutions</h4>
                <p className="text-white/70">
                  Handling everything from initial concept to deployment and maintenance.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }
      `}</style>
    </div>
    </>
  );
};

export default Services;