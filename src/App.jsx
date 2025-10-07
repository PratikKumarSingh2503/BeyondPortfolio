import React, { useState, useEffect } from "react";
import Hero from "./Components/Hero/Hero";
import Navbar from "./Components/Navbar/navbar";
import About from "./Components/About/about";
import PersonalStory from "./Components/PersonalStory/PersonalStory";
import Interests from "./Components/Interests/Interests";
import Journey from "./Components/Journey/Journey";
import Timeline from "./Components/Timeline/Timeline";
import Projects from "./Components/Projects/projects";
import Stats from "./Components/Stats/Stats";
import Contact from "./Components/Contact/contact";
import Footer from "./Components/Footer/footer";
import CustomCursor from "./Components/CustomCursor/CustomCursor";
import ParticleBackground from "./Components/ParticleBackground/ParticleBackground";
import FloatingActionButton from "./Components/FloatingActionButton/FloatingActionButton";

import LoadingAnimation from "./Components/LoadingAnimation/LoadingAnimation";
import ProjectModal from "./Components/ProjectModal/ProjectModal";

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Show or hide the button based on scroll position
  const toggleVisibility = () => {
    if (window.scrollY > 200) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to the top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    // Set dark theme on app load
    document.documentElement.classList.add("dark");

    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Reduced loading time

    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
      clearTimeout(timer);
    };
  }, []);

  if (isLoading) {
    return <LoadingAnimation />;
  }

  return (
    <div className="App min-h-screen bg-gray-900 transition-colors duration-300">
      <CustomCursor />
      <ParticleBackground />
      <FloatingActionButton />

      {isVisible && (
        <button
          className="fixed bottom-5 right-5 bg-blue-500 hover:bg-blue-600 text-white border-none rounded-full p-3 text-lg cursor-pointer shadow-lg z-50 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}

      <Navbar />
      <About />
      <PersonalStory />
      <Interests />
      <Journey />
      <Projects />
      <ProjectModal />
      <Stats />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
