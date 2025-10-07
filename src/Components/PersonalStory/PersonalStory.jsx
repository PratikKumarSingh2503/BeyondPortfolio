import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const PersonalStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="story" className="py-16 px-4 md:px-8 lg:px-16 bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-200 mb-4 transition-colors duration-300">
            My Story
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto transition-colors duration-300">
            A glimpse into who I am beyond the code
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-200">
                Growing Up in Kolkata
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Born and raised in the vibrant city of Kolkata, I've always been fascinated by how technology connects people. 
                From the bustling streets to the quiet corners where I first discovered my love for coding, this city has shaped 
                who I am today.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-200">
                The Journey Begins
              </h3>
              <p className="text-gray-400 leading-relaxed">
                My first encounter with programming was both intimidating and exhilarating. I remember staying up late, 
                debugging my first "Hello World" program, and feeling that incredible rush when it finally worked. 
                That moment sparked something in me that's still burning bright today.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-200">
                Beyond the Screen
              </h3>
              <p className="text-gray-400 leading-relaxed">
                While I love diving deep into code, I'm equally passionate about understanding people. I believe the best 
                technology is built with empathy - by understanding the human experience behind every problem we're trying to solve.
              </p>
            </div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 border border-gray-700">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-gray-200 font-semibold">Curiosity</h4>
                    <p className="text-gray-400 text-sm">Always asking "why" and "how"</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-gray-200 font-semibold">Growth</h4>
                    <p className="text-gray-400 text-sm">Learning from every experience</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-gray-200 font-semibold">Connection</h4>
                    <p className="text-gray-400 text-sm">Building bridges through technology</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PersonalStory; 