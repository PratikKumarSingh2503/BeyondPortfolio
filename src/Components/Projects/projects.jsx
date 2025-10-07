import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import ProjectModal from "../ProjectModal/ProjectModal";
import EnigmaVault from "../../assets/EnigmaVault.png";
import StockSync from "../../assets/StockSync2.png";
import CampusClock from "../../assets/CampusClock.png";
import TaskNexus from "../../assets/TaskNexus.png";

const projects = [
  {
    title: "StockSync - Inventory Management System",
    description:
      "A comprehensive full-stack inventory management system with real-time updates, role-based access control, and responsive design. Features include stock tracking, user management, and detailed analytics dashboard.",
    image: StockSync,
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
    image: TaskNexus,
    tags: ["React", "Node.js", "MongoDB", "Express", "Socket.io"],
    githubUrl:
      "https://github.com/PratikKumarSingh2503/EY-GDS-NextGen-internship",
    liveUrl: "https://tasknexus-three.vercel.app",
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
    title: "CampusClock - Take Attendance in 2 minutes",
    description:
      "A modern, responsive portfolio website built with React and Tailwind CSS. Features dark mode, smooth animations, and comprehensive project showcase with interactive elements.",
    image: CampusClock,
    tags: ["React", "Tailwind CSS", "Framer Motion", "JavaScript"],
    githubUrl: "https://github.com/PratikKumarSingh2503/CampusClock-frontend",
    liveUrl: "https://campusclock-ams.vercel.app",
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
    title: "EnigmaVault - Your Fandom, Your Passion!",
    description:
      "A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment integration. Built with modern web technologies for optimal performance.",
    image: EnigmaVault,
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
    githubUrl:
      "https://github.com/PratikKumarSingh2503/fanverse-ecommerce-mern-website",
    liveUrl: "https://fanverse-ecommerce-mern-website.vercel.app/",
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

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects = projects.filter(
    (project) =>
      selectedCategory === "All" || project.tags.includes(selectedCategory)
  );

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <section
      id="projects"
      className="py-16 px-4 md:px-8 lg:px-16 bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-200 mb-4">PROJECTS</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and
            experience
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-blue-500 text-white shadow-lg"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-gray-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-600 group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                  <motion.button
                    onClick={() => openModal(project)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="opacity-0 group-hover:opacity-100 bg-white text-gray-800 px-4 py-2 rounded-lg border font-medium transition-all duration-300"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-200 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Project Stats */}
                {/* <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <span>⭐ {loading ? project.stars : stars}</span>
                    <span>🔄 {loading ? project.forks : forks}</span>
                  </div> */}

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-300 text-sm font-medium"
                  >
                    <FaGithub />
                    Code
                  </motion.a>
                  {project.liveUrl && (
                    <motion.a
                      href={
                        project.liveUrl.startsWith("http")
                          ? project.liveUrl
                          : `https://${project.liveUrl}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-300 text-sm font-medium"
                    >
                      <FaExternalLinkAlt />
                      Live
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      </div>
    </section>
  );
};

export default Projects;
