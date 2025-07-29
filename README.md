# 🚗 API de Location de Véhicules

## 📌 Description
Ce projet est une API REST développée avec **Node.js**, **Express** et **SQLite** permettant la gestion :
- des véhicules
- des locations de véhicules

Il fait partie de l’**examen final Node.js 2025**.

---

## 📂 Fonctionnalités

### 🔹 Gestion des véhicules
- **POST** `/vehicles` : Ajouter un véhicule
- **GET** `/vehicles` : Lister tous les véhicules
- **GET** `/vehicles/:id` : Afficher un véhicule par ID
- **PUT** `/vehicles/:id` : Modifier un véhicule
- **DELETE** `/vehicles/:id` : Supprimer un véhicule

### 🔹 Gestion des locations
- **POST** `/locations` : Créer une location
- **GET** `/locations` : Lister toutes les locations
- **GET** `/locations/:id` : Afficher une location par ID
- **PUT** `/locations/:id` : Modifier une location
- **DELETE** `/locations/:id` : Supprimer une location

---

## ⚙️ Installation

1. **Cloner le dépôt**
```bash
git clone https://github.com/<ton-utilisateur-github>/location-vehicules.git
cd location-vehicules
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Lancer le serveur**
```bash
node server.mjs
```

4. **Par défaut**, le serveur écoute sur :
```
http://localhost:3000
```

---

## 📦 Technologies utilisées
- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [SQLite](https://www.sqlite.org/)
- [Postman](https://www.postman.com/) pour les tests

---

## 🧪 Exemple d’utilisation avec Postman

### ➡️ Ajouter un véhicule
**POST** `http://localhost:3000/vehicles`
```json
{
  "marque": "Toyota",
  "modele": "Corolla",
  "immatriculation": "1234ABCD"
}
```

### ➡️ Créer une location
**POST** `http://localhost:3000/locations`
```json
{
  "vehicleId": 1,
  "client": "Maria Angela",
  "startDate": "2025-07-23",
  "endDate": "2025-07-27"
}
```

---

## 👨‍💻 Auteur
Projet réalisé par **Maria Angela ABAGA NVE OYANA** dans le cadre de l’Examen Final Node.js - Master 2 Génie Logiciel.
