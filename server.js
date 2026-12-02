
const express = require('express');

const app = express();
const PORT = 3000;

// Lire les données envoyées par le formulaire
app.use(express.urlencoded({ extended: true }));

// Afficher le formulaire
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Recevoir les données
app.post('/submit', (req, res) => {
    const nom = req.body.nom;
    const email = req.body.email;

    res.send(`
        <h1>Inscription réussie !</h1>
        <p>Nom : ${nom}</p>
        <p>Email : ${email}</p>
    `);
});

// Démarrer le serveur
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
