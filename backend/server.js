const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();


const app = express();


// Autoriser la communication avec le frontend
app.use(cors());


// Permettre la lecture des données JSON
app.use(express.json());

const userRoutes = require("./routes/userRoutes");

app.use("/api/users", userRoutes);
app.get("/test", (req, res) => {
    res.send("Test route fonctionne");
});
// Test du serveur
app.get("/", (req, res) => {

    res.send("NOUVEAU SERVEUR TEST");

});



// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)

.then(() => {

    console.log("MongoDB connecté");

})

.catch((error) => {

    console.log("Erreur MongoDB :", error);

});




// Port du serveur

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {

    console.log(`Serveur lancé sur le port ${PORT}`);

});