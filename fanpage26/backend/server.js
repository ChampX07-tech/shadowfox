const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

/* ------------------ MONGODB ------------------ */
mongoose.connect("mongodb://127.0.0.1:27017/cskDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

/* ------------------ MODELS ------------------ */
const Message = mongoose.model("Message", {
  user: String,
  text: String,
  time: String   
});

const User = mongoose.model("User", {
  username: String,
  password: String
});

/* ------------------ PLAYER DATA ------------------ */
const players = [
  { id: 1, name: "MS Dhoni", role: "Wicketkeeper" },
  { id: 2, name: "Sanju Samson", role: "Wicketkeeper-Batsman" },
  { id: 3, name: "Shivam Dube", role: "All-rounder" },
  { id: 4, name: "Ruturaj Gaikwad", role: "Batsman" },
  { id: 5, name: "Ayush Mhatre", role: "Batsman" },
  { id: 6, name: "Dewald Brevis", role: "Batsman" },
  { id: 7, name: "Jamie Overton", role: "All-rounder" },
  { id: 8, name: "Akeal Hosein", role: "All-rounder" },
  { id: 9, name: "Anshul Kamboj", role: "Bowler" },
  { id: 10, name: "Matt Henry", role: "Bowler" },
  { id: 11, name: "Khaleel Ahmed", role: "Bowler" },
  { id: 12, name: "Noor Ahmad", role: "Bowler" }
];

const matches = [
  { id: 1, opponent: "MI", date: "May 1" },
  { id: 2, opponent: "RCB", date: "May 5" }
];

/* ------------------ ROUTES ------------------ */
app.get("/", (req, res) => {
  res.send("Server is working");
});

app.get("/players", (req, res) => {
  res.json(players);
});

app.get("/matches", (req, res) => {
  res.json(matches);
});

/* ------------------ AUTH ------------------ */

// SIGNUP
app.post("/signup", async (req, res) => {
  const { username, password } = req.body;

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(400).send("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = new User({
    username,
    password: hashedPassword
  });

  await user.save();

  res.send("Signup successful");
});

// LOGIN
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    return res.status(400).send("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).send("Wrong password");
  }

  res.send({ username: user.username });
});

/* ------------------ SOCKET ------------------ */
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", async (socket) => {
  console.log("User connected");

  try {
    // ✅ sorted messages
    const oldMessages = await Message.find().sort({ _id: 1 });
    socket.emit("loadMessages", oldMessages);
  } catch (err) {
    console.log("Error loading messages:", err);
  }

  socket.on("sendMessage", async (msg) => {
    try {
      const message = new Message(msg);
      await message.save();

      io.emit("receiveMessage", msg);
    } catch (err) {
      console.log("Error saving message:", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

/* ------------------ START ------------------ */
server.listen(5000, () => {
  console.log("Server running on port 5000");
});