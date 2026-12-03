
async function chargerTableauDeBord() {
 // Demander les données à notre route Express
 const reponse = await fetch("http://localhost:3000/api/tableau-de-bord");
 console.log("Réponse de l'API :", reponse);
 // Convertir la réponse JSON en objet JavaScript
 const donnees = await reponse.json();
 console.log("Données reçues :", donnees);
 // Afficher dans la page le nombre de souhaits retourné par MongoDB
 document.getElementById("total-souhaits").textContent = donnees.totalSouhaits;

 const reponseProduits = await fetch("http://localhost:3000/api/besoins/produits");
 const donneesProduits = await reponseProduits.json();
 console.log("Données des produits reçues :", donneesProduits);

 const reponseCategories = await fetch("http://localhost:3000/api/besoins/categories");
 const donneesCategories = await reponseCategories.json();
 console.log("Données des catégories reçues :", donneesCategories);

}
chargerTableauDeBord(); // Charger les données à l'ouverture de la page

async function addDon(donneur, produitNom, produitCategorie, quantite) {
    try {
        await fetch("http://localhost:3000/api/dons/add", {
            method: "POST",
            headers: {"content-type": "application/json"},
            body: JSON.stringify({
                donneur: donneur,
                produit: {
                    nom: produitNom,
                    catégorie: produitCategorie,
                },
                quantité: quantite,
            })
        });
        return true;
    }catch (error) {
        alert("Erreur lors de l'ajout du don. Veuillez réessayer.");
        console.error("Erreur lors de l'ajout du don :", error);
        return false;
    }

}

const donForm = document.getElementById("don-form");
donForm.addEventListener("submit",(e) => {
    e.preventDefault();
    let resultat = addDon(
        e.target.donneur.value,
        e.target.produit_nom.value,
        e.target.produit_categorie.value,
        parseInt(e.target.quantité.value)
    );
    e.target.reset();
    if (resultat) {
        document.getElementById("return_msg").textContent = "Don ajouté avec succès !";
        setTimeout(() => {
            document.getElementById("return_msg").textContent = "";
        }, 3000);
    }
});