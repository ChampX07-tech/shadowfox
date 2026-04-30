import React, { useEffect } from "react";
import { tsParticles } from "tsparticles-engine";
import { loadSlim } from "tsparticles-slim";

function ParticlesBg() {

  useEffect(() => {
    loadSlim(tsParticles);

    tsParticles.load("tsparticles", {
      background: {
        color: "#0f172a"
      },
      particles: {
  number: { value: 100 },
  color: { value: "#38bdf8" },

  move: {
    enable: true,
    speed: 2,
    direction: "none",
    random: true,
    outModes: { default: "out" }
  },

  size: { value: { min: 1, max: 4 } },

  opacity: {
    value: 0.5,
    random: true
  },

  links: {
    enable: true,
    distance: 150,
    color: "#38bdf8",
    opacity: 0.3,
    width: 1
  }
},
      interactivity: {
  events: {
    onHover: { enable: false },
    onClick: { enable: false }
  }
}
    });
  }, []);

  return <div id="tsparticles"></div>;
}

export default ParticlesBg;