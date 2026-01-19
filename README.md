# Chez Mandela - Système de Commandes

Système de commandes en ligne pour le bar Chez Mandela avec menu interactif, commandes via QR codes et tableau de bord staff.

---

## Structure du Projet

```
chez-mandela/
├── index.html            # Menu client (accessible via QR code)
├── admin.html            # Dashboard staff
├── qr-generator.html     # Générateur de QR codes pour les tables
├── css/
│   ├── shared.css        # Styles partagés (variables, reset, utilitaires)
│   ├── customer.css      # Styles du menu client
│   └── admin.css         # Styles du dashboard staff
├── js/
│   ├── firebase-config.js  # Configuration Firebase
│   ├── menu-data.js        # Données du menu (items, prix, images)
│   ├── customer.js         # Logique commandes client
│   └── admin.js            # Logique dashboard staff
├── images/
│   └── menu/             # Images des items du menu
└── README.md
```

---

## Fonctionnalités

### Côté Client
- Menu avec images (toggle avec/sans images)
- Catégories : Cocktails, Bières, Vins, Soft Drinks, Snacks
- Panier avec gestion des quantités
- Commande envoyée en temps réel
- Suivi de l'état de la commande (En attente → En préparation → Prête → Servie)
- Table pré-remplie via URL (?table=5)

### Côté Staff
- Tableau de bord avec vue d'ensemble des commandes
- Filtrage par statut (En attente, En préparation, Prêtes)
- Mise à jour du statut en un clic
- Notification sonore pour nouvelles commandes
- Statistiques du jour (commandes, chiffre d'affaires)
- Articles populaires

---

## Installation Locale

```bash
# Cloner le repo
git clone https://github.com/YOUR_USERNAME/chez-mandela.git
cd chez-mandela

# Démarrer un serveur local
python3 -m http.server 8889

# Ouvrir dans le navigateur
# Menu client : http://localhost:8889/?table=1
# Dashboard : http://localhost:8889/admin.html
```

---

## Déploiement sur Vercel

```bash
# Installer Vercel CLI
npm install -g vercel

# Se connecter
vercel login

# Déployer
vercel --prod
```

---

## Ajouter des Images au Menu

1. Placez vos images dans le dossier `images/menu/`
2. Format recommandé : 400x300px (ratio 4:3)
3. Formats supportés : JPG, PNG, WebP
4. Modifiez `js/menu-data.js` pour ajouter les chemins :

```javascript
{
    id: 'c1',
    name: 'Mandela Sunrise',
    desc: 'Rhum, jus d\'orange, grenadine, passion',
    price: 12,
    image: 'images/menu/mandela-sunrise.jpg',  // Chemin de l'image
    icon: '🍹'  // Fallback si pas d'image
}
```

Les utilisateurs peuvent basculer entre la vue "Avec images" et "Compact" directement sur le site.

---

## Configuration Firebase (Production)

Pour la synchronisation temps réel entre clients et staff :

### Étape 1 : Créer un projet Firebase

1. Allez sur [console.firebase.google.com](https://console.firebase.google.com)
2. Cliquez "Ajouter un projet"
3. Nommez-le "chez-mandela"
4. Cliquez "Créer le projet"

### Étape 2 : Activer Realtime Database

1. Dans le menu : **Build** → **Realtime Database**
2. Cliquez **Créer une base de données**
3. Choisissez un emplacement (ex: europe-west1)
4. Sélectionnez **Mode test**
5. Cliquez **Activer**

### Étape 3 : Configurer les règles de sécurité

Dans l'onglet **Règles**, collez :

```json
{
  "rules": {
    "orders": {
      ".read": true,
      ".write": true,
      ".indexOn": ["timestamp", "status"]
    }
  }
}
```

### Étape 4 : Obtenir les credentials

1. Cliquez sur ⚙️ → **Paramètres du projet**
2. Descendez à **Vos applications** → Cliquez sur **Web** (</>)
3. Nommez l'app "chez-mandela-web"
4. Copiez la configuration `firebaseConfig`

### Étape 5 : Mettre à jour `js/firebase-config.js`

```javascript
const firebaseConfig = {
    apiKey: "VOTRE_API_KEY",
    authDomain: "votre-projet.firebaseapp.com",
    databaseURL: "https://votre-projet-default-rtdb.firebaseio.com",
    projectId: "votre-projet",
    storageBucket: "votre-projet.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};
```

### Étape 6 : Redéployer

```bash
vercel --prod
```

---

## Génération des QR Codes

1. Accédez à `/qr-generator.html`
2. Entrez l'URL de votre site déployé
3. Choisissez le nombre de tables
4. Cliquez "Générer les QR Codes"
5. Imprimez et placez sur chaque table

---

## Personnalisation

### Modifier le menu

Éditez `js/menu-data.js` :

```javascript
const menuData = {
    cocktails: [
        { id: 'c1', name: 'Nom', desc: 'Description', price: 12, image: 'images/menu/photo.jpg' },
    ],
    beers: [...],
    wines: [...],
    soft: [...],
    snacks: [...]
};
```

### Modifier les couleurs

Éditez `css/shared.css` :

```css
:root {
    --burgundy: #722F37;    /* Couleur principale */
    --amber: #D4A373;       /* Accent chaud */
    --wood: #2C1810;        /* Fond sombre */
    --cream: #F5F0E6;       /* Texte clair */
    --gold: #C9A962;        /* Prix, highlights */
}
```

---

## URLs

| Page | URL | Usage |
|------|-----|-------|
| Menu client | `/` ou `/?table=N` | Scannée par les clients |
| Dashboard staff | `/admin.html` | Utilisé par le personnel |
| Générateur QR | `/qr-generator.html` | Pour créer les QR codes |

---

## Licence

MIT

---

*Créé avec soin pour Chez Mandela*
