import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import { FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_9jjpojd", // Replace with your EmailJS Service ID
        "template_7auwnt4", // Replace with your EmailJS Template ID
        form.current,
        "J9nrUYdT2SNV4_PWV" // Replace with your EmailJS Public Key
      )
      .then(
        () => {
          console.log("Message sent successfully!");
        },
        (error) => {
          console.error("Failed to send the message:", error.text);
        }
      );

    e.target.reset();
  };

  return (
    <section id="contact" className="py-16 px-4 md:px-8 lg:px-16 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-200 mb-12 transition-colors duration-300">
          CONTACT
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6 text-center lg:text-left">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 transition-colors duration-300">
              GET IN TOUCH
            </h3>
            <p className="text-gray-600 dark:text-gray-400 transition-colors duration-300">
              Fill in the form to start a conversation.
            </p>
            <div className="space-y-4">
              <p className="flex items-center justify-center lg:justify-start text-gray-600 dark:text-gray-400 transition-colors duration-300">
                <FaMapMarkerAlt className="mr-3 flex-shrink-0" />
                Kolkata, India
              </p>
              <p className="flex items-center justify-center lg:justify-start text-gray-600 dark:text-gray-400 transition-colors duration-300">
                <FaEnvelope className="mr-3 flex-shrink-0" />
                pratikkumarsingh819@gmail.com
              </p>
            </div>
          </div>
          
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors duration-300"
            />
            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors duration-300"
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors duration-300"
            />
            <textarea
              name="message"
              placeholder="Message"
              required
              rows="5"
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 resize-none transition-colors duration-300"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg transition-all duration-300 font-medium hover:shadow-lg hover:scale-105"
            >
              Send a message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact; 