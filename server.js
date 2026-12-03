const { MongoClient } = require("mongodb");
const express = require("express");
const path = require("path");

const client = new MongoClient("mongodb://localhost:27017");
const app = express();

const db = client.db("noel_solidaire");
const lettres = db.collection("lettres");
const dons = db.collection("dons");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());


app.get("/api/tableau-de-bord", async (req, res) => {
    const result = await lettres.aggregate([
        { $unwind: "$souhaits" },
        { $project: { _id: 0, prenom: 1, "souhaits.produit": 1 } }
    ]).toArray();
    const quantiteCollectee = await dons.aggregate([
        { $group: { _id: null, totalQuantite: { $sum: "$quantité" } } },
        { $project: { _id: 0, totalQuantite: 1 } }
    ]).toArray();
    res.json({ totalSouhaits: result.length , totalQuantite: quantiteCollectee[0]?.totalQuantite || 0 });
});

app.get("/api/besoins/produits", async (req, res) => {
    const requsete = await lettres.aggregate([
        { $unwind: "$souhaits" },
        { $group: { _id: "$souhaits.produit", total: { $sum: 1 } } },
        { $sort: { total: -1 } },
        { $limit: 10 },
        { $project: { _id: 0, produit: "$_id", total: 1 } }
    ]).toArray();
    res.json(requsete);
});

app.get("/api/besoins/categories", async (req, res) => {
    const requsete = await lettres.aggregate([
        { $unwind: "$souhaits" },
        { $group: { _id: "$souhaits.categorie", total: { $sum: 1 } } },
        { $sort: { total: -1 } },
        { $limit: 5 },
        { $project: { _id: 0, categorie: "$_id", total: 1 } },
    ]).toArray();
    res.json(requsete);
});

app.post("/api/dons/add", async (req, res) => {
    const { donneur, produit, quantité} = req.body;
    const result = await dons.insertOne({ donneur, produit, quantité, réception: new Date()});
    res.json({ message: "Dons enregistré avec succès", id: result.insertedId });
});

app.get("/api/dons", async (req, res) => {
    const requeste = await dons.aggregate([
        { $project: { _id: 0, donneur: 1, produit: 1, quantité: 1, réception: 1 } },
        { $sort: { réception: -1 } }
    ]).toArray();
    res.json(requeste);
});

app.get("/api/dons/:donneur", async (req, res) => {
    const donneur = req.params.donneur;
    const requeste = await dons.aggregate([ 
        { $match: { donneur: donneur } },
        { $project: { _id: 0, donneur: 1, produit: 1, quantité: 1, réception: 1 } },
        { $sort: { réception: -1 } }
    ]).toArray();
    res.json(requeste);
});

app.patch("/api/dons/:id", async (req, res) => {
    const id = req.params.id;
    const { donneur, produit, quantité } = req.body;
    await dons.updateOne({ _id: id }, { $set: { donneur, produit, quantité } });
    res.json({ message: "Dons mis à jour avec succès", id });
});

app.delete("/api/dons/:id", async (req, res) => {
    const id = req.params.id;
    await dons.deleteOne({ _id: id });
    res.json({ message: "Dons supprimé avec succès", id });
});

async function demarrer() {
    await client.connect();
    console.log("MongoDB connecté");

    app.listen(3000, () => {
        console.log("Serveur : http://localhost:3000/");
    });
}

demarrer().catch(console.error);