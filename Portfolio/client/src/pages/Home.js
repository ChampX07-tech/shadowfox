import React from "react";
import { motion } from "framer-motion";

function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center text-white text-center px-4">
      
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-bold"
      >
        Hi, I'm{" "}
        <span className="text-blue-500 drop-shadow-[0_0_20px_#3b82f6]">
          Champak Mukherjee
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-gray-300"
      >
        MERN Stack Developer | Tech Enthusiast
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.1 }}
        className="mt-8 px-6 py-3 bg-blue-600 rounded-xl shadow-[0_0_20px_#3b82f6]"
      >
        Explore My Work
      </motion.button>

    </div>
  );
}

export default Home;