# Démarrage Rapide - MapStage

## Installation en 5 étapes

### 1. Installer la base de données

```bash
# Ouvrir MySQL
mysql -u root -p

# Exécuter les scripts
source database/schema.sql
source database/sample-data.sql

# Quitter MySQL
exit
```

### 2. Démarrer le backend

```bash
cd backend
npm run start:dev
```

**Le backend démarre sur http://localhost:3000/api**

### 3. Démarrer le frontend (dans un nouveau terminal)

```bash
cd frontend
npm run dev
```

**Le frontend démarre sur http://localhost:5173**

### 4. Ouvrir l'application

Ouvrir votre navigateur sur : **http://localhost:5173**

### 5. Se connecter

Cliquer sur "Connexion" et utiliser :
- **Username :** admin
- **Password :** admin123

## Vérifications

Si ça ne fonctionne pas, vérifier :

### Backend
```bash
# Le backend doit afficher :
# 🚀 Backend MapStage démarré sur http://localhost:3000/api
# 📝 Database: mapstage
```

### Frontend
```bash
# Le frontend doit afficher :
# VITE v5.x.x  ready in xxx ms
# ➜  Local:   http://localhost:5173/
```

### Base de données
```bash
mysql -u root -p

USE mapstage;
SHOW TABLES;
# Doit afficher : entreprises, filieres, stages, users

SELECT COUNT(*) FROM entreprises;
# Doit afficher : 12
```

## Que faire ensuite ?

1. **Explorer la carte** - Cliquez sur les pins verts et rouges
2. **Tester les filtres** - Filtrez par filière (CIEL/MELEK)
3. **Recherche par rayon** - Tapez "Bordeaux" et testez
4. **Réserver un stage** - Cliquez sur un pin vert, connectez-vous, et réservez
5. **Voir les détails** - Cliquez sur une entreprise pour voir toutes les infos

## Raccourcis utiles

### Backend
- `npm run start:dev` - Mode développement avec hot reload
- `npm run build` - Compiler pour production
- `npm run start:prod` - Démarrer en production

### Frontend
- `npm run dev` - Mode développement
- `npm run build` - Compiler pour production
- `npm run preview` - Prévisualiser le build de production

## Problèmes courants

### "Port 3000 already in use"
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### "Cannot connect to MySQL"
- Vérifier que MySQL est démarré
- Vérifier les credentials dans `backend/.env`
- Vérifier que la base `mapstage` existe

### "Module not found"
```bash
cd backend
npm install

cd ../frontend
npm install
```

## Structure des données

### Entreprises disponibles (exemples)
- **CIEL** : 6 entreprises (TechnoSoft, InfoSec, DataNetwork, etc.)
- **MELEK** : 6 entreprises (ElecPlus, SmartElec, EnergieConnect, etc.)

### Stages occupés (exemples)
- 4 stages déjà réservés pour tester l'affichage en rouge

## API Test

Tester l'API avec curl :

```bash
# Obtenir toutes les entreprises
curl http://localhost:3000/api/entreprises

# Obtenir les filières
curl http://localhost:3000/api/filieres

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## Prochaines étapes

Voir le fichier `README.md` pour :
- Documentation complète de l'API
- Guide de développement
- Instructions de déploiement
- Améliorations futures

Bon développement ! 🚀
