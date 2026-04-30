import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendData = async () => {
    await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    alert("Message sent");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-full max-w-md text-white">
        
        <h1 className="text-3xl font-bold mb-6 text-center">
          Contact Me
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black/50 outline-none"
        />

        <input
          type="email"
          placeholder="Your Email"
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black/50 outline-none"
        />

        <textarea
          placeholder="Your Message"
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-black/50 outline-none"
          rows="4"
        />

        <button
          onClick={sendData}
          className="w-full bg-blue-600 p-3 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>

      </div>

    </div>
  );
}

export default Contact;