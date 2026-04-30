import React from "react";
import { motion } from "framer-motion";

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "C", "SQL"];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      
      <h1 className="text-3xl mb-8">My Skills</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg hover:shadow-[0_0_20px_#3b82f6] transition"
          >
            {skill}
          </motion.div>
        ))}
      </div>

    </div>
  );
}

export default Skills;