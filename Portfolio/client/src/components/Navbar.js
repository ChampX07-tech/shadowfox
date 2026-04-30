import React from "react";

function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-black/30 backdrop-blur-md text-white p-4 flex justify-between z-50">
      
      <h2 className="font-bold text-lg">Champak</h2>

      <div>
        <a href="#home" className="mx-3 hover:text-blue-400">Home</a>
        <a href="#skills" className="mx-3 hover:text-blue-400">Skills</a>
        <a href="#projects" className="mx-3 hover:text-blue-400">Projects</a>
        <a href="#contact" className="mx-3 hover:text-blue-400">Contact</a>
      </div>

    </div>
  );
}

export default Navbar;