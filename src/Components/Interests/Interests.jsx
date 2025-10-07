import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FaBook, FaMusic, FaCamera, FaGamepad, FaCoffee, FaCode } from "react-icons/fa";
import { MdSportsEsports, MdPsychology } from "react-icons/md";

const Interests = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const interests = [
    {
      icon: <FaCode />,
      title: "Coding & Technology",
      description: "Exploring new technologies, building side projects, and contributing to open source. I love the creative problem-solving that comes with programming.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <FaBook />,
      title: "Reading",
      description: "From sci-fi novels to psychology books, I'm always diving into new worlds and perspectives. Currently reading about human behavior and AI.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <FaMusic />,
      title: "Music",
      description: "A huge fan of indie rock and electronic music. I find that music helps me focus while coding and brings creativity to my work.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <FaCamera />,
      title: "Photography",
      description: "Capturing moments and finding beauty in everyday life. I love street photography and documenting the vibrant culture of Kolkata.",
      color: "from-orange-500 to-red-500"
    },
    {
      icon: <MdSportsEsports />,
      title: "Gaming",
      description: "Strategic games and RPGs are my favorites. I enjoy the storytelling and problem-solving aspects that games offer.",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: <FaCoffee />,
      title: "Coffee Culture",
      description: "Exploring different coffee shops, trying new brewing methods, and enjoying the community that comes with coffee culture.",
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section id="interests" className="py-16 px-4 md:px-8 lg:px-16 bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-200 mb-4 transition-colors duration-300">
            What I Love
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto transition-colors duration-300">
            Beyond coding, here are the things that make me who I am
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {interests.map((interest, index) => (
            <motion.div
              key={interest.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-all duration-300 group"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${interest.color} rounded-lg flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {interest.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-200 mb-3">
                {interest.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {interest.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Personal Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-semibold text-gray-200 mb-4">
              My Philosophy
            </h3>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
              "I believe that the best way to grow is to stay curious, embrace challenges, and never stop learning. 
              Whether it's through code, books, music, or conversations, every experience shapes who we become. 
              I'm passionate about using technology to make meaningful connections and solve real problems."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Interests; 