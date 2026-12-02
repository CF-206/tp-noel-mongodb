
async function chargerTableauDeBord() {
 // Demander les données à notre route Express
 const reponse = await fetch("http://localhost:3000/api/tableau-de-bord");
 console.log("Réponse de l'API :", reponse);
 // Convertir la réponse JSON en objet JavaScript
 const donnees = await reponse.json();
 console.log("Données reçues :", donnees);
 // Afficher dans la page le nombre de souhaits retourné par MongoDB
 document.getElementById("total-souhaits").textContent = donnees.totalSouhaits;
}
chargerTableauDeBord(); // Charger les données à l'ouverture de la page