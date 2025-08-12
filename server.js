const express = require("express");
const multer = require("multer");
const { exec } = require("child_process");
const path = require("path");

const app = express();
const upload = multer({ dest: "uploads/" });

// Serve the upload page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Deploy uploaded bot
app.post("/deploy", upload.single("botFile"), (req, res) => {
  const botPath = path.join(__dirname, req.file.path);
  exec(`node ${botPath}`, (err, stdout, stderr) => {
    if (err) return res.send("Error starting bot: " + stderr);
    res.send("Bot deployed successfully and running!");
  });
});

// Keep-alive endpoint
app.get("/ping", (req, res) => res.send("I'm alive!"));

app.listen(3000, () => console.log("Server running on port 3000"));