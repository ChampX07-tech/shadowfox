const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// CONNECT DATABASE
mongoose.connect("mongodb://127.0.0.1:27017/portfolio")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// CREATE SCHEMA
const MessageSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
});

// CREATE MODEL
const Message = mongoose.model("Message", MessageSchema);

// ROUTES
app.get("/", (req, res) => {
  res.send("Server working");
});

app.post("/contact", async (req, res) => {
  const newMessage = new Message(req.body);
  await newMessage.save();
  res.send("Message saved to database");
});

app.listen(5000, () => {
  console.log("Server started on port 5000");
});