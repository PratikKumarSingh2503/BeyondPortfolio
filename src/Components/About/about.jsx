import React from "react";
import { motion } from "framer-motion";
import profileImage from "../../assets/profilePic.jpeg";
import {
  MdOutlineWorkHistory,
  MdOutlineLocationOn,
  MdOutlinePsychology,
} from "react-icons/md";
import { FaHeart, FaLightbulb } from "react-icons/fa";

const About = () => {

   const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section
      id="about"
      className="pt-24 pb-16 px-4 md:px-8 lg:px-16 bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-shrink-0">
            {/* <img 
              src={profileImage} 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover shadow-lg border-4 border-gray-700 transition-colors duration-300" 
              alt="Profile" 
            /> */}
            <motion.div variants={itemVariants} className="mb-8">
              <motion.div
                variants={floatingVariants}
                animate="animate"
                className="relative inline-block"
              >
                <div className="relative">
                  <img
                    src={profileImage}
                    alt="Pratik Kumar Singh"
                    className="mt-20 w-48 h-48 md:mt-10 md:w-64 md:h-64 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
                  />
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-75 blur"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <div>
              <h6 className="text-2xl md:text-3xl font-bold text-gray-200 transition-colors duration-300 mb-4">
                Who I Am
              </h6>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed transition-colors duration-300">
                I'm a 21-year-old developer from Kolkata, India, who believes
                that technology should bring people together. When I'm not
                coding, you'll find me lost in a good book, exploring new music,
                or wandering around my city with a camera in hand. I'm
                passionate about learning, creating, and making meaningful
                connections.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-center lg:justify-start text-gray-300 transition-colors duration-300">
                <MdOutlineLocationOn className="mr-4 text-xl text-blue-400" />
                <span>Kolkata, India</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start text-gray-300 transition-colors duration-300">
                <MdOutlineWorkHistory className="mr-4 text-xl text-blue-400" />
                <span>Computer Science Student</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start text-gray-300 transition-colors duration-300">
                <FaHeart className="mr-4 text-xl text-red-400" />
                <span>Passionate about Technology</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start text-gray-300 transition-colors duration-300">
                <FaLightbulb className="mr-4 text-xl text-yellow-400" />
                <span>Always Learning</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-200">
                What Drives Me
              </h3>
              <p className="text-gray-400 leading-relaxed">
                I'm motivated by the endless possibilities that technology
                offers to solve real-world problems. Whether it's building a
                website that helps someone, contributing to open source
                projects, or learning a new programming language, I find joy in
                the process of creation and discovery.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-200">
                My Approach
              </h3>
              <p className="text-gray-400 leading-relaxed">
                I believe in writing clean, maintainable code and always putting
                the user experience first. I'm a firm believer in continuous
                learning and collaboration. Every project is an opportunity to
                grow, and every challenge is a chance to improve.
              </p>
            </div>

            <div className="pt-4">
              <p className="text-gray-400 italic">
                "The best code is not just functional—it's readable,
                maintainable, and makes someone's life easier."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
