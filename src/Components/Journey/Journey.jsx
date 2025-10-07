import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaLaptopCode, FaUsers, FaHeart } from "react-icons/fa";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Journey = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const milestones = [
    {
      type: "experience",
      year: "2025",
      title: "MERN Stack Developer",
      company: "Infosys | Springboard",
      location: "Remote",
      description: [
        "Building StockSync, a full-stack inventory management system",
        "Designed responsive UI with Figma and implemented role-based access",
        "Integrated real-time inventory updates and attended daily mentor sessions",
        "Final project showcased through live demo for certification assessment",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express", "Figma"],
      icon: <FaBriefcase />,
    },
    {
      type: "experience",
      year: "2025",
      title: "MERN Stack Developer",
      company: "EY GDS & AICTE",
      location: "Remote",
      description: [
        "Developed MERN stack-based application for task management",
        "Implemented team collaboration and real-time updates",
        "Created admin dashboard for project and task management",
        "Built team progress monitoring and accountability features",
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express", "Socket.io"],
      icon: <FaBriefcase />,
    },
    {
      type: "education",
      year: "2021 - 2025",
      title: "Bachelor of Technology",
      company: "Meghnad Saha Institute Of Technology",
      location: "Kolkata, India",
      description: [
        "Computer Science and Engineering",
        "CGPA: 8.05 out of 10.00",
        "Specialized in web development and software engineering",
        "Active participation in technical events and hackathons",
      ],
      technologies: [
        "Java",
        "Data Structures",
        "Algorithms",
        "Database Systems",
      ],
      icon: <FaGraduationCap />,
    },
    {
      type: "education",
      year: "2019 - 2021",
      title: "Higher Secondary Certificate",
      company: "Amrita Vidyalayam, Kolkata",
      location: "Kolkata, India",
      description: [
        "Science Group with Mathematics",
        "Result: 91%",
        "Strong foundation in Physics, Chemistry, and Mathematics",
        "Participated in science exhibitions and competitions",
      ],
      technologies: ["Physics", "Chemistry", "Mathematics", "Computer Science"],
      icon: <FaGraduationCap />,
    },
    // {
    //   year: "2021-2025",
    //   title: "College Journey",
    //   description: "Pursuing Computer Science at MSIT. Learning data structures, algorithms, and diving deep into web development. Building my first real projects.",
    //   icon: <FaLaptopCode />,
    //   color: "bg-purple-500"
    // },
    // {
    //   year: "2024-2025",
    //   title: "Professional Growth",
    //   description: "Working on real-world projects, contributing to open source, and developing a deeper understanding of software engineering principles.",
    //   icon: <FaUsers />,
    //   color: "bg-green-500"
    // },
    // {
    //   year: "Future",
    //   title: "What's Next",
    //   description: "Continuing to learn, grow, and make meaningful contributions to the tech community. Excited about the possibilities ahead!",
    //   icon: <FaHeart />,
    //   color: "bg-red-500"
    // }
  ];

  return (
    <section
      id="journey"
      className="py-16 px-4 md:px-8 lg:px-16 bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-200 mb-4 transition-colors duration-300">
            My Journey
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto transition-colors duration-300">
            A timeline of my personal and professional growth
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={
                  isInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }
                }
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-gray-800 border-4 border-blue-500 rounded-full flex items-center justify-center ">
                  <div
                    className={`text-white text-sm ${milestone.color} rounded-full p-1`}
                  >
                    {milestone.icon}
                  </div>
                </div>

                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                    index % 2 === 0
                      ? "md:mr-auto md:pr-8"
                      : "md:ml-auto md:pl-8"
                  }`}
                >
                  <div className="bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-600">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-10 h-10 ${milestone.color} rounded-lg flex items-center justify-center text-white`}
                      >
                        {milestone.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-200">
                          {milestone.title}
                        </h3>
                        <p className="text-sm text-blue-400 font-medium">
                          {milestone.year}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-400 leading-relaxed">
                      {milestone.company}
                    </p>
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                      <div className="flex items-center gap-1">
                        <FaCalendarAlt />
                        <span>{milestone.year}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <FaMapMarkerAlt />
                        <span>{milestone.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-4">
                      {milestone.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="text-sm text-gray-600 dark:text-gray-400 flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                          {desc}
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {milestone.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Personal Reflection */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-semibold text-gray-200 mb-4">
              Looking Back & Forward
            </h3>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              "Every step of this journey has taught me something valuable. From
              the excitement of my first successful program to the satisfaction
              of helping others through open source contributions, each
              experience has shaped my perspective. I'm grateful for the
              mentors, friends, and challenges that have pushed me to grow. The
              future is full of possibilities, and I'm excited to continue
              learning, building, and making a positive impact through
              technology."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Journey;
