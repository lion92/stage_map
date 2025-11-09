# MapStage - Gestion des Stages Nouvelle-Aquitaine

Application web complète pour la gestion et la visualisation des entreprises accueillant des stagiaires Bac Pro CIEL et MELEK en région Nouvelle-Aquitaine.

## 📋 Description

MapStage est une plateforme interactive permettant aux établissements scolaires de :
- Visualiser sur une carte les entreprises de la région Nouvelle-Aquitaine
- Gérer les places de stage disponibles et occupées
- Filtrer les entreprises par filière (CIEL, MELEK)
- Effectuer des recherches géographiques par rayon
- Gérer les réservations de stages
- Consulter des statistiques détaillées

## 🚀 Technologies Utilisées

### Backend
- **NestJS** - Framework Node.js TypeScript
- **TypeORM** - ORM pour la gestion de base de données
- **SQLite** - Base de données embarquée
- **JWT & Passport** - Authentification et sécurité
- **bcrypt** - Hashage des mots de passe

### Frontend
- **React 18** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Vite** - Build tool et dev server
- **React Router** - Routing côté client
- **Leaflet & React-Leaflet** - Cartographie interactive
- **Axios** - Client HTTP

## 📦 Installation

### Prérequis
- Node.js >= 20.10.0
- npm ou yarn

### Installation du Backend

```bash
cd backend
npm install
```

### Installation du Frontend

```bash
cd frontend
npm install
```

## 🔧 Configuration

### Backend

Le backend utilise SQLite, aucune configuration de base de données externe n'est nécessaire.

### Initialisation de la base de données

```bash
cd backend
node seed.js
```

Ceci créera :
- 2 filières (CIEL et MELEK)
- 12 entreprises de test
- 4 stages occupés
- 1 utilisateur admin (admin / admin123)

## 🏃 Lancement de l'Application

### Démarrer le Backend

```bash
cd backend
npm run start:dev
```

Le backend sera accessible sur `http://localhost:3000/api`

### Démarrer le Frontend

```bash
cd frontend
npm run dev
```

Le frontend sera accessible sur `http://localhost:5173`

## 👤 Comptes de Test

### Administrateur
- **Username** : `admin`
- **Password** : `admin123`

## 🗺️ Fonctionnalités

### 1. Carte Interactive
- Visualisation des entreprises sur une carte Leaflet
- Pins verts = places disponibles
- Pins rouges = places occupées
- Clic sur un pin pour afficher les détails

### 2. Filtres de Recherche
- **Par filière** : CIEL ou MELEK
- **Par disponibilité** : Disponibles/Occupées
- **Par rayon** : Recherche géographique autour d'une ville

### 3. Gestion des Entreprises (Authentifié)
- **Ajouter** une nouvelle entreprise
- **Modifier** les informations d'une entreprise
- **Supprimer** une entreprise

### 4. Gestion des Stages (Authentifié)
- Réserver un stage pour un stagiaire
- Libérer une entreprise
- Voir les informations du stagiaire

### 5. Système d'Authentification
- Inscription de nouveaux utilisateurs
- Connexion sécurisée avec JWT
- Gestion des rôles (admin / chef_travaux)

### 6. Statistiques Avancées
- Vue d'ensemble (total, disponibles, occupés, taux d'occupation)
- Statistiques par filière avec graphiques
- Top 5 des villes avec le plus d'entreprises
- Liste détaillée des stages en cours

## 🔐 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/profile` - Profil utilisateur
- `GET /api/auth/check` - Vérifier le token

### Entreprises
- `GET /api/entreprises` - Liste des entreprises
- `GET /api/entreprises/:id` - Détails d'une entreprise
- `POST /api/entreprises` - Créer une entreprise
- `PUT /api/entreprises/:id` - Modifier une entreprise
- `DELETE /api/entreprises/:id` - Supprimer une entreprise

### Filières
- `GET /api/filieres` - Liste des filières

### Stages
- `GET /api/stages` - Liste des stages
- `POST /api/stages` - Créer/Modifier un stage
- `DELETE /api/stages/:id` - Supprimer un stage

## 🎨 Améliorations Implémentées

### ✅ Système d'Inscription
- Inscription publique accessible à tous
- Validation des champs
- Connexion automatique après inscription

### ✅ Page de Statistiques
- Dashboard avec cartes statistiques animées
- Graphiques par filière avec barres de progression
- Top 5 des villes
- Liste des stages actifs

### ✅ Animations et Transitions
- Animations fluides sur tous les composants
- Transitions au chargement des pages
- Effets hover améliorés

### ✅ Gestion CRUD Complète
- Interface d'ajout d'entreprise
- Modification en place
- Suppression avec confirmation

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte aux différentes tailles d'écran.

## 🐛 Dépannage

### Le backend ne démarre pas
```bash
# Vérifier que le port 3000 n'est pas occupé
netstat -ano | findstr :3000
```

## 📄 Licence

MIT

---

**MapStage** - Votre solution de gestion des stages en Nouvelle-Aquitaine
