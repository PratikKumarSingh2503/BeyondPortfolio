import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaTimes,
  FaStar,
  FaCodeBranch,
} from "react-icons/fa";

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  const projects = [
    {
      title: "StockSync - Inventory Management System",
      description:
        "A comprehensive full-stack inventory management system with real-time updates, role-based access control, and responsive design. Features include stock tracking, user management, and detailed analytics dashboard.",
      image: "https://via.placeholder.com/400x250/3B82F6/FFFFFF?text=StockSync",
      tags: ["React", "Node.js", "MongoDB", "Express", "Figma"],
      githubUrl: "https://github.com/PratikKumarSingh2503/StockSync",
      liveUrl: "https://stocksync-demo.vercel.app",
      stars: 25,
      forks: 8,
      features: [
        "Real-time inventory tracking",
        "Role-based access control",
        "Responsive dashboard design",
        "Analytics and reporting",
        "User management system",
      ],
    },
    {
      title: "TaskMaster - Team Collaboration Platform",
      description:
        "A MERN stack-based task management application designed for team collaboration. Features real-time updates, project tracking, and comprehensive admin dashboard for efficient team management.",
      image:
        "https://via.placeholder.com/400x250/10B981/FFFFFF?text=TaskMaster",
      tags: ["React", "Node.js", "MongoDB", "Express", "Socket.io"],
      githubUrl: "https://github.com/PratikKumarSingh2503/TaskMaster",
      liveUrl: "https://taskmaster-demo.vercel.app",
      stars: 18,
      forks: 5,
      features: [
        "Real-time task updates",
        "Team collaboration tools",
        "Project progress tracking",
        "Admin dashboard",
        "Notification system",
      ],
    },
    {
      title: "Portfolio Website",
      description:
        "A modern, responsive portfolio website built with React and Tailwind CSS. Features dark mode, smooth animations, and comprehensive project showcase with interactive elements.",
      image: "https://via.placeholder.com/400x250/8B5CF6/FFFFFF?text=Portfolio",
      tags: ["React", "Tailwind CSS", "Framer Motion", "JavaScript"],
      githubUrl: "https://github.com/PratikKumarSingh2503/portfolio",
      liveUrl: "https://pratik-portfolio.vercel.app",
      stars: 12,
      forks: 3,
      features: [
        "Dark/Light mode toggle",
        "Smooth animations",
        "Responsive design",
        "Interactive elements",
        "Contact form integration",
      ],
    },
    {
      title: "E-Commerce Platform",
      description:
        "A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration. Built with modern web technologies for optimal performance.",
      image:
        "https://via.placeholder.com/400x250/EF4444/FFFFFF?text=E-Commerce",
      tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      githubUrl: "https://github.com/PratikKumarSingh2503/ecommerce",
      liveUrl: "https://ecommerce-demo.vercel.app",
      stars: 30,
      forks: 12,
      features: [
        "User authentication",
        "Product catalog",
        "Shopping cart",
        "Payment integration",
        "Order management",
      ],
    },
    {
      title: "Weather Dashboard",
      description:
        "A weather application that provides real-time weather information with beautiful UI design. Features location-based weather data, forecasts, and interactive weather maps.",
      image: "https://via.placeholder.com/400x250/F59E0B/FFFFFF?text=Weather",
      tags: ["React", "OpenWeather API", "CSS3", "JavaScript"],
      githubUrl: "https://github.com/PratikKumarSingh2503/weather-app",
      liveUrl: "https://weather-dashboard.vercel.app",
      stars: 15,
      forks: 4,
      features: [
        "Real-time weather data",
        "Location-based forecasts",
        "Interactive weather maps",
        "Beautiful UI design",
        "Responsive layout",
      ],
    },
    {
      title: "Blog Platform",
      description:
        "A modern blog platform with content management system, user authentication, and rich text editing capabilities. Features include comment system and social sharing.",
      image: "https://via.placeholder.com/400x250/06B6D4/FFFFFF?text=Blog",
      tags: ["React", "Node.js", "MongoDB", "Express", "Quill"],
      githubUrl: "https://github.com/PratikKumarSingh2503/blog-platform",
      liveUrl: "https://blog-platform.vercel.app",
      stars: 22,
      forks: 7,
      features: [
        "Content management system",
        "Rich text editor",
        "User authentication",
        "Comment system",
        "Social sharing",
      ],
    },
  ];

  const categories = [
    "All",
    "React",
    "Node.js",
    "MongoDB",
    "Full Stack",
    "Frontend",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative p-6 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <FaTimes className="text-gray-500 dark:text-gray-400" />
              </button>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 pr-12">
                {project.title}
              </h2>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Project Image */}
              {project.image && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                </motion.div>
              )}

              {/* Project Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-6 mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center gap-2">
                  <FaStar className="text-yellow-500" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {project.stars} stars
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <FaCodeBranch className="text-blue-500" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {project.forks} forks
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    Active
                  </span>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6"
              >
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                  Description
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </motion.div>

              {/* Technologies */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-6"
              >
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <motion.span
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              {project.features && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mb-6"
                >
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-3">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                      >
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex gap-4"
              >
                <motion.a
                  href={project.githubUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-800 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-700 dark:hover:bg-gray-600 transition-colors duration-300 font-medium"
                >
                  <FaGithub />
                  View Code
                </motion.a>
                {project.liveUrl && (
                  <motion.a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 font-medium"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </motion.a>
                )}
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
