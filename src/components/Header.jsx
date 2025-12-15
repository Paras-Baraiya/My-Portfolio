
import React, { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="text-white bg-gradient-to-l from-cyan-900 to-gray-900  w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold">Paras Baraiya</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400">About</a></li>
          <li><a href="#skills" className="hover:text-blue-400">Skills</a></li>
          <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
        </ul>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden text-white bg-gradient-to-l from-cyan-900 to-gray-900 flex flex-col items-center py-4">
          <li><a href="#home" className="block py-2">Home</a></li>
          <li><a href="#about" className="block py-2">About</a></li>
          <li><a href="#skills" className="block py-2">Skills</a></li>
          <li><a href="#projects" className="block py-2">Projects</a></li>
          <li><a href="#contact" className="block py-2">Contact</a></li>
        </ul>
      )}
    </nav>
  );
}

