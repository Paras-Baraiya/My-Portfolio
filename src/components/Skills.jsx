import React from "react";

const Skills = () => {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "Tailwind CSS"];
  const other = ["Github/Git", "Problem Solving", "Quick Learner", "Communication", "Teamwork"];

  return (
    <section
      id="skills"
      className="w-full bg-gradient-to-l from-cyan-900 to-gray-900 text-white py-20 px-6"
    >
      {/* Section Title */}
      <h2 className="text-3xl md:text-4xl font-bold underline text-center mb-12">
        Skills
      </h2>

      {/* Skills Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Web/App Development */}
        <div className="p-6 border-2 border-gray-700 rounded-2xl shadow-md hover:scale-105 transition">
          <h1 className="text-2xl md:text-4xl font-bold text-center mb-4">
            Web/App Development
          </h1>
          {skills.map((skill, i) => (
            <p key={i} className="text-lg md:text-xl flex items-center gap-2 mb-2">
              <img src="src\checkmark.png" alt="chechmark" className="w-8 h-8 rounded-full "/> {skill}
            </p>
          ))}
        </div>

        {/* Other Skills */}
        <div className="p-6 border-2 border-gray-700 rounded-2xl shadow-md hover:scale-105 transition">
          <h1 className="text-2xl md:text-4xl font-bold text-center mb-4">
            Other Skills
          </h1>
          {other.map((s, j) => (
            <p key={j} className="text-lg md:text-xl flex items-center gap-2 mb-2">
              <img src="src\checkmark.png" alt="chechmark" className="w-8 h-8 rounded-full "/> {s}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
