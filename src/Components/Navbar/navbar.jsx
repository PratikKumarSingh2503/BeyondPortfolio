import React, { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { FaRegUser, FaHeart, FaBook, FaBars, FaTimes } from "react-icons/fa";
import { MdOutlinePsychology } from "react-icons/md";
import { BiWorld } from "react-icons/bi";
import { GoProject } from "react-icons/go";
import { GrContact } from "react-icons/gr";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const navItems = [
    { to: "about", icon: <FaRegUser />, text: "ABOUT ME" },
    { to: "story", icon: <FaBook />, text: "MY STORY" },
    { to: "interests", icon: <FaHeart />, text: "INTERESTS" },
    { to: "journey", icon: <BiWorld />, text: "JOURNEY" },
    { to: "projects", icon: <GoProject />, text: "PROJECTS" },
    { to: "contact", icon: <GrContact />, text: "CONNECT" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 shadow-xl bg-gray-900/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-xl font-semibold">Pratik Kumar Singh</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <ScrollLink
                key={item.to}
                activeClass="text-blue-400 border-b-2 border-blue-400"
                to={item.to}
                spy={true}
                smooth={true}
                offset={-64}
                duration={500}
                className="flex items-center space-x-2 cursor-pointer transition-all duration-300 hover:text-blue-500 pb-1"
              >
                <span className="text-sm">{item.icon}</span>
                <span className="text-sm font-small">{item.text}</span>
              </ScrollLink>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg transition-all duration-300 hover:bg-gray-700 text-gray-300"
              aria-label="Toggle menu"
            >
              {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-700 bg-gray-800/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <ScrollLink
                  key={item.to}
                  activeClass="text-blue-400 bg-blue-900/20"
                  to={item.to}
                  spy={true}
                  smooth={true}
                  offset={-64}
                  duration={500}
                  onClick={closeMenu}
                  className="flex items-center space-x-3 px-3 py-2 rounded-md text-base text-right font-medium transition-all duration-300 hover:text-blue-400 hover:bg-gray-700 text-gray-300"
                >
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </ScrollLink>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
