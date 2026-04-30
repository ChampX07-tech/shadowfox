import logo from "./images/logo.png";

function Home() {
  return (
    <div>
      <h1>Chennai Super Kings 💛</h1>

      <img className="logo" src={logo} width="200" />

      <p>Welcome to CSK Fan Website 🦁🔥</p>

      <div className="card">
        <h2>Team Information</h2>
        <p><b>Owner:</b> Chennai Super Kings Cricket Ltd.</p>
        <p><b>Captain:</b> MS Dhoni</p>
        <p><b>Home Ground:</b> M. A. Chidambaram Stadium (Chepauk)</p>
      </div>

      <div className="card">
        <h2>IPL Titles 🏆</h2>
        <p>CSK has won IPL <b>5 times</b>:</p>
        <ul style={{ textAlign: "left" }}>
          <li>2010</li>
          <li>2011</li>
          <li>2018</li>
          <li>2021</li>
          <li>2023</li>
        </ul>
      </div>

      <div className="card">
        <h2>Fun Facts 🔥</h2>
        <p>✔ One of the most consistent IPL teams</p>
        <p>✔ Known for "Whistle Podu" fans</p>
        <p>✔ Led by MS Dhoni for most seasons</p>
      </div>
    </div>
  );
}

export default Home;