import React from "react";

const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen w-full flex justify-center items-center bg-gradient-to-l from-cyan-900 to-gray-900 px-6 text-white"
    >
      <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl">
        
        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src="src\passport_size_photo.jpg"
            alt="Profile"
            className="w-60 h-60 md:w-80 md:h-80 rounded-2xl object-cover border-2 border-gray-400 shadow-lg"
          />
        </div>

        {/* Info Section */}
        <div className="text-center md:text-left">
          <h4 className="text-xl font-bold">Hello, I'm</h4>
          <h1 className="text-4xl md:text-6xl font-bold">Paras Baraiya</h1>
          <p className="text-lg md:text-2xl text-gray-300 mt-4">
            Software Engineer
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="src\LDCE_COMPUTER_PARAS_BARAIYA_RESUME.pdf"
              download
              className="px-6 py-2 font-bold text-black border-2 border-black rounded-full hover:bg-gray-900 hover:text-white transition"
            >
              Resume
            </a>
            <a
              href="#contact"
              className="px-6 py-2 bg-gray-900 font-bold text-white border-2 border-black rounded-full hover:bg-white hover:text-black transition"
            >
              Contact Info
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center  md:justify-start gap-4 mt-6">
            <a href="https://www.linkedin.com/in/paras-baraiya-65188931b/">
              <img src="src\Linkedin_circle_black-512.png" alt="Linkedin" className="h-8 w-8" />
            </a>
            <a href="https://github.com/Paras-Baraiya">
              <img src="src\github-circle-1.png" alt="Github" className="h-8 w-8" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
