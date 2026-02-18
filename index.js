const express = require('express');// Importation du module Express
const path = require('path');// Importation du module Path pour gérer les chemins de fichiers

const app = express();// Création de l'application Express
const PORT = 5000;// Définition du port d'écoute (3000 par défaut)
// Intégration du middleware de contrôle horaire (placer avant les fichiers statiques et les routes) 
const timeAccess = require('./middleware/timeAccess'); 
app.use(timeAccess);

// Servir les fichiers statiques depuis le dossier "public"
app.use(express.static(path.join(__dirname, 'public')));

// Routes qui envoient les fichiers HTML depuis le dossier "views"
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});// Route pour la page d'accueil

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'services.html'));
});// Route pour la page "services"

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});// Route pour la page "contact"


// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});

