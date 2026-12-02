// const { MongoClient } = require("mongodb");
// const client = new MongoClient("mongodb://localhost:27017");


// const express = require("express");
// const app = express();
// const db = client.db("noel_solidaire");
// const lettres = db.collection("lettres");
// const dons = db.collection("dons");

// // app.listen(3000, () => {
// //  console.log("Serveur : http://localhost:3000");
// // });

// async function demarrer() {
//     await client.connect();
//     console.log("MongoDB connecté");
//     app.get("/api/test", (req, res) => {
//         res.json({ message: "dons" });
//     });
// }
// demarrer().catch(console.error);



const { MongoClient } = require("mongodb");
const express = require("express");
const path = require("path");

const client = new MongoClient("mongodb://localhost:27017");
const app = express();

const db = client.db("noel_solidaire");
const lettres = db.collection("lettres");
const dons = db.collection("dons");

app.use(express.static(path.join(__dirname, "public")));


app.get("/api/tableau-de-bord", async (req, res) => {
    const result = await lettres.aggregate([
        { $unwind: "$souhaits" },
        { $project: { _id: 0, prenom: 1, "souhaits.produit": 1 } }
    ]).toArray();
    res.json({ totalSouhaits: result.length });
});

async function demarrer() {
    await client.connect();
    console.log("MongoDB connecté");

    app.listen(3000, () => {
        console.log("Serveur : http://localhost:3000/");
    });
}

demarrer().catch(console.error);