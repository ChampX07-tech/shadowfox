import React from "react";
import ParticlesBg from "./components/ParticlesBg";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

function App() {
  return (
    <div>
      <ParticlesBg/>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="fixed w-40 h-40 bg-blue-500 opacity-20 blur-3xl rounded-full pointer-events-none"></div>

        <Navbar />
        <div id="home"><Home /></div>
        <div id="skills"><Skills /></div>
        <div id="projects"><Projects /></div>
        <div id="contact"><Contact /></div>
      </div>

    </div>
  );
}
export default App;