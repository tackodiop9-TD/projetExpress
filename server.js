

const express = require("express");
const app = express();
const PORT = 5000;
const Path = require("path");

const checkWorkingTime = (req, res, next) => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour <= 17) {
    next();
  } else {
    res.send("Le site est disponible du lundi au vendredi de 9h à 17h");
  }
};

app.use(checkWorkingTime);
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(Path.join(__dirname, "views/acceuil.html"));
});

app.get("/services", (req, res) => {
   res.sendFile(Path.join(__dirname, "views/services.html"));
});

app.get("/contact", (req, res) => {
   res.sendFile(Path.join(__dirname, "views/contact.html"));
});

app.listen(PORT, () => {
  console.log("Serveur lancé sur http://localhost:5000");
});
