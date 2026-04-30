import { useEffect, useState } from "react";

function Matches() {
  const matchDate = new Date("2026-05-01T19:30:00");
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const diff = matchDate - new Date();

      if (diff <= 0) {
        setTimeLeft("Match Started!");
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);

      setTimeLeft(`${h}h ${m}m ${s}s`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      <h2>Next Match ⏳</h2>
      <div className="card">
        <h3>CSK vs MI</h3>
        <p>{timeLeft}</p>
      </div>
    </div>
  );
}

export default Matches;