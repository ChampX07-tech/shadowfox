import { useEffect, useState } from "react";
import axios from "axios";

import dhoni from "./images/dhoni.jpg";
import samson from "./images/samson.jpg";
import dube from "./images/dube.jpg";
import ruturaj from "./images/ruturaj.jpg";
import mhatre from "./images/mhatre.jpg";
import brevis from "./images/brevis.jpg";
import overton from "./images/overton.jpg";
import hosein from "./images/hosein.jpg";
import kamboj from "./images/kamboj.jpg";
import henry from "./images/henry.jpg";
import khaleel from "./images/khaleel.jpg";
import noor from "./images/noor.jpg";

function Players() {
  const [players, setPlayers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("fav")) || []
  );

  useEffect(() => {
    axios.get("http://localhost:5000/players")
      .then(res => setPlayers(res.data));
  }, []);

  const toggleFav = (name) => {
    let updated;
    if (favorites.includes(name)) {
      updated = favorites.filter(f => f !== name);
    } else {
      updated = [...favorites, name];
    }
    setFavorites(updated);
    localStorage.setItem("fav", JSON.stringify(updated));
  };

  const getImage = (name) => {
    switch (name) {
      case "MS Dhoni": return dhoni;
      case "Sanju Samson": return samson;
      case "Shivam Dube": return dube;
      case "Ruturaj Gaikwad": return ruturaj;
      case "Ayush Mhatre": return mhatre;
      case "Dewald Brevis": return brevis;
      case "Jamie Overton": return overton;
      case "Akeal Hosein": return hosein;
      case "Anshul Kamboj": return kamboj;
      case "Matt Henry": return henry;
      case "Khaleel Ahmed": return khaleel;
      default: return noor;
    }
  };

  const filteredPlayers = players.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>CSK Players</h2>

      <input
        className="search"
        placeholder="Search player..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredPlayers.map(p => (
        <div className="card" key={p.id}>
          
          <button onClick={() => toggleFav(p.name)}>
            {favorites.includes(p.name) ? "❤️" : "🤍"}
          </button>

          <div onClick={() => setSelectedPlayer(p)}>
            <img src={getImage(p.name)} width="100" />
            <h3>{p.name}</h3>
            <p>{p.role}</p>
          </div>

        </div>
      ))}

      {selectedPlayer && (
        <div className="modal" onClick={() => setSelectedPlayer(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={getImage(selectedPlayer.name)} width="150" />
            <h2>{selectedPlayer.name}</h2>
            <p>{selectedPlayer.role}</p>
            <p>Matches: 100+</p>
            <p>Performance: ⭐⭐⭐⭐☆</p>
            <button onClick={() => setSelectedPlayer(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Players;