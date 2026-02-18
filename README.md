# Voyages Évasion

Voyages Évasion est une agence de voyage fictive proposant des expériences de voyage inoubliables à travers le monde. Ce site web a été développé avec Node.js et Express pour présenter les services de l'agence et permettre aux clients de planifier leurs prochaines vacances.

## Fonctionnalités

- Présentation des destinations populaires avec des images et descriptions détaillées
- Affichage des différents services de voyage (séjours balnéaires, aventures en montagne, circuits culturels, etc.)
- Formulaire de contact interactif pour les demandes de renseignements
- Informations complètes sur l'agence (horaires, coordonnées, plan d'accès)
- Middleware de contrôle d'accès basé sur les heures d'ouverture (lundi-samedi, 9h-18h)
- Design moderne et responsive adapté à tous les appareils

## Technologies utilisées

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3 (avec animations et transitions)
- **Polices**: Google Fonts (Poppins)
- **Images**: Unsplash (via des URL directes)

## Structure du projet

```
monapp-express/
├── index.js              # Point d'entrée de l'application Express
├── middleware/
│   └── timeAccess.js     # Middleware de contrôle d'accès horaire
├── public/
│   └── css/
│       └── style.css     # Feuille de style principale
├── views/
│   ├── index.html        # Page d'accueil
│   ├── services.html     # Page des services
│   └── contact.html      # Page de contact
└── package.json          # Dépendances et scripts du projet
```

## Installation et utilisation

1. Clonez ce dépôt sur votre machine locale :
   ```bash
   git clone https://github.com/votre-utilisateur/monapp-express.git
   cd monapp-express/monapp-express
   ```

2. Installez les dépendances nécessaires :
   ```bash
   npm install
   ```

3. Démarrez le serveur :
   ```bash
   npm start
   ```

4. Accédez à l'application dans votre navigateur à l'adresse :
   ```
   http://localhost:5000
   ```

## Pages de l'application

- **Accueil** (`/`): Présentation de l'agence avec les destinations populaires et les arguments de vente
- **Services** (`/services`): Détail des offres de voyage et des destinations phares
- **Contact** (`/contact`): Formulaire de contact, informations de l'agence et plan d'accès

## Middleware de contrôle d'accès

Le site utilise un middleware qui limite l'accès aux heures d'ouverture de l'agence (lundi-samedi, 9h-18h). En dehors de ces heures, une page d'information s'affiche indiquant que l'agence est fermée.

## Auteur

Ce projet a été développé dans le cadre d'un exercice de développement web avec Express.js.

## Licence

Ce projet est sous licence ISC.
