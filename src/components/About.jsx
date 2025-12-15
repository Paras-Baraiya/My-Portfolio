import React from "react";

const About = () => {
  return (
    <section id="about" className="min-h-screen w-full grid grid:justify-center bg-gradient-to-l from-cyan-900 to-gray-900 text-white ">
      <h2 className="text-4xl  font-bold underline flex justify-center items-center text-center ">About Me</h2>

      <div className="grid md:grid-cols-[40%_60%] gap-6 max-w-6xl mx-auto  justify-center">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src="src\paras photo.jpeg"
            alt="photo"
            className="w-60 h-60 rounded-3xl border-2 border-gray-400"
          />
        </div>

        {/* Info */}
        <div className=" ml-2 mr-2">
          <div className="p-5 border-2 border-gray-700 rounded-2xl shadow-lg mb-6 hover:scale-105 transition">
            <h1 className="text-center text-5xl font-bold">Education</h1>
            <p className="text-gray-300 text-center mt-2">
              BE in Computer at L.D. College of Engineering, Ahmedabad
            </p>
          </div>

          <p className="text-lg text-gray-300 leading-relaxed">
            I’m a final-year Computer Science student at LD College of
            Engineering with a passion for web development and the MERN stack
            (MongoDB, Express.js, React, Node.js). I enjoy building dynamic,
            responsive web applications and am dedicated to learning the latest
            technologies to create impactful, user-friendly, and scalable
            solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
