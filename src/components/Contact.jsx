import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full bg-gradient-to-l from-cyan-900 to-gray-900 text-white py-20 px-6"
    >
      {/* Section Title */}
      <h2 className="text-3xl md:text-4xl font-bold underline text-center mb-12">
        Contact Me
      </h2>

      {/* Contact Card Container */}
      <div className="border-2 border-gray-700 rounded-2xl shadow-2xl p-8 md:p-10 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">
          Get in Touch
        </h2>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center">
          {/* Email */}
          <div className="p-6 rounded-xl shadow-lg hover:scale-105 transition border-2 border-gray-700">
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <a
              href="mailto:parasbaraiya243@gmail.com"
              className="text-gray-300"
            >
              parasbaraiya243@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="p-6 rounded-xl shadow-lg hover:scale-105 transition border-2 border-gray-700">
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <a href="tel:+918780708746" className="text-gray-300 block">
              +91 8780708746
            </a>
          </div>

          {/* Location */}
          <div className="p-6 rounded-xl shadow-lg hover:scale-105 transition border-2 border-gray-700">
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-300">Ahmedabad, India</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 mt-10">
          <a
            href="https://github.com/Paras-Baraiya"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xl hover:text-blue-400 transition"
          >
            <img
              src="src\github-circle-1.png"
              alt="Github"
              className="h-8 w-8"
            />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/paras-baraiya-65188931b"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xl hover:text-blue-400 transition"
          >
            <img
              src="src\Linkedin_circle_black-512.png"
              alt="LinkedIn"
              className="h-8 w-8"
            />
            LinkedIn
          </a>
          <a
            href="https://twitter.com/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xl hover:text-blue-400 transition"
          >
            <img
              src="src\Twitter-logo.jpg"
              alt="Twitter"
              className="h-7 w-7 rounded-full"
            />
            Twitter
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
