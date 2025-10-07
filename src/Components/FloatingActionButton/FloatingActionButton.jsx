import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaTimes } from 'react-icons/fa';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    {
      icon: <FaGithub />,
      label: 'GitHub',
      href: 'https://github.com/PratikKumarSingh2503',
      color: 'bg-gray-800 hover:bg-gray-700'
    },
    {
      icon: <FaLinkedin />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/pratik-kumar-singh-aa6746221/',
      color: 'bg-blue-600 hover:bg-blue-500'
    },
    {
      icon: <FaEnvelope />,
      label: 'Email',
      href: 'mailto:pratikkumarsingh819@gmail.com',
      color: 'bg-red-500 hover:bg-red-400'
    },
    {
      icon: <FaDownload />,
      label: 'Resume',
      href: '/resume.pdf',
      color: 'bg-green-500 hover:bg-green-400'
    }
  ];

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Action Buttons */}
      <AnimatePresence>
        {isOpen && (
          <div className="absolute bottom-16 left-0 space-y-3">
            {actions.map((action, index) => (
              <motion.a
                key={action.label}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0, x: -20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0, x: -20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-12 h-12 ${action.color} text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 group relative`}
              >
                {action.icon}
                <span className="absolute right-14 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {action.label}
                </span>
              </motion.a>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Main Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300"
      >
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? <FaTimes /> : <FaPlus />}
        </motion.div>
      </motion.button>
    </div>
  );
};

export default FloatingActionButton; 