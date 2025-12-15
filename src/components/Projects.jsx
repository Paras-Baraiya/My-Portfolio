import React from "react";

const Projects = () => {
  const projects = [
    { title: "Portfolio Website", desc: "My personal portfolio using React.", link: "#" },
    { title: "EduFix", desc: " The platform is built using the MERN stack (MongoDB, Express.js, React.js, Node.js) and incorporates real-time communication features. ", link: "https://github.com/Paras-Baraiya" },
    { title: "Expense Tracker ", desc: "Built an expense tracking web app using ASP.NET Core MVC and EF Core. ", link: "#" },
  ];

  return (
    <section
      id="projects"
      className="w-full bg-gradient-to-l from-cyan-900 to-gray-900 text-white py-20 px-6"
    >
      {/* Section Title */}
      <h2 className="text-3xl md:text-4xl font-bold underline text-center mb-12">
        Projects
      </h2>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {projects.map((proj, i) => (
          <div
            key={i}
            className="p-6 border-2 border-gray-700 rounded-2xl shadow-md hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold mb-2">{proj.title}</h3>
            <p className="text-gray-300 mb-2">{proj.desc}</p>
            <a
              href={proj.link}
              className="text-blue-400 hover:underline mt-2 block"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
