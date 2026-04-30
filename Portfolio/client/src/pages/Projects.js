import React from "react";
import { motion } from "framer-motion";

function Projects() {
  return (
    <motion.div
  className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
      <h1 className="text-3xl mb-10">My Projects</h1>

      <div className="grid md:grid-cols-2 gap-8 px-6">

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-[0_0_25px_blue] hover:scale-105 transition duration-300"
        >
          <h2 className="text-xl font-bold">Line Follower Robot</h2>
          <p className="mt-2 text-gray-300">
            A robot that follows a path using sensors and embedded logic.
          </p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-[0_0_25px_blue] hover:scale-105 transition duration-300"
        >
          <h2 className="text-xl font-bold">Netflix Dummy Website</h2>
          <p className="mt-2 text-gray-300">
            A front-end clone of Netflix UI using HTML, CSS, and JavaScript.
          </p>
        </motion.div>

      </div>

    </motion.div>
  );
}

export default Projects;