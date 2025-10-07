import React from "react";

const Footer = () => {
  return (
    <div className="bg-gray-900 text-white py-8 px-4 transition-colors duration-300">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex justify-center gap-6 mb-6">
          <a 
            href="https://github.com/PratikKumarSingh2503" 
            className="text-gray-300 hover:text-white transition-all duration-300 text-2xl hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-github"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/pratik-kumar-singh-aa6746221/"
            className="text-gray-300 hover:text-white transition-all duration-300 text-2xl hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a 
            href="https://twitter.com/PratikSingh819" 
            className="text-gray-300 hover:text-white transition-all duration-300 text-2xl hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-twitter"></i>
          </a>
          <a 
            href="https://twitter.com/PratikSingh819" 
            className="text-gray-300 hover:text-white transition-all duration-300 text-2xl hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a 
            href="https://twitter.com/PratikSingh819" 
            className="text-gray-300 hover:text-white transition-all duration-300 text-2xl hover:scale-110"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-dev"></i>
          </a>
          <a 
            href="mailto:pratikkumarsingh819@gmail.com" 
            className="text-gray-300 hover:text-white transition-all duration-300 text-2xl hover:scale-110"
          >
            <i className="fa-solid fa-envelope"></i>
          </a>
        </div>
        
        <div className="text-gray-400 text-sm">
          <p>&copy; 2024 Pratik Kumar Singh. All rights reserved.</p>
          <p className="mt-2">Built with ❤️ using React & Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
};

export default Footer; 