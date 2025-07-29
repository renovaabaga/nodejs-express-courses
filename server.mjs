// server.mjs
import express from "express";
import VehicleService from "./services/vehicle-service.mjs";
import LocationService from "./services/location-service.mjs";


const app = express();
app.use(express.json());
const port = 3000;

// Middleware pour parser le JSON dans les requêtes
app.post("/vehicles", (req, res) => {
  const vehicle = req.body;
  if (!vehicle.marque || !vehicle.modele) {
    return res.status(400).json({ error: "Marque et modèle requis" });
  }

  const newVehicle = VehicleService.add(vehicle);
  res.status(201).json(newVehicle);
});

app.get("/vehicles", (req, res) => {
  const vehicles = VehicleService.getAll();
  res.json(vehicles);
});

app.get("/vehicles/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const vehicle = VehicleService.getById(id);

  if (!vehicle) {
    return res.status(404).json({ error: "Véhicule non trouvé" });
  }

  res.json(vehicle);
});

app.put("/vehicles/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updated = VehicleService.update(id, req.body);

  if (!updated) {
    return res.status(404).json({ error: "Véhicule non trouvé" });
  }

  res.json(updated);
});

app.delete("/vehicles/:id", (req, res) => {
  const id = parseInt(req.params.id);
  VehicleService.delete(id);
  res.status(204).send(); // No content
});

app.post("/locations", (req, res) => {
  const { vehicleId, client, startDate, endDate } = req.body;

  if (!vehicleId || !client || !startDate || !endDate) {
    return res.status(400).json({ error: "Champs obligatoires manquants" });
  }

  const location = LocationService.add({ vehicleId, client, startDate, endDate });

  if (!location) {
    return res.status(404).json({ error: "Véhicule non trouvé" });
  }

  res.status(201).json(location);
});

app.put("/locations/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { vehicleId, client, startDate, endDate } = req.body;

  if (!vehicleId || !client || !startDate || !endDate) {
    return res.status(400).json({ error: "Champs obligatoires manquants" });
  }

  const updatedLocation = LocationService.update(id, { vehicleId, client, startDate, endDate });

  if (!updatedLocation) {
    return res.status(404).json({ error: "Location non trouvée" });
  }

  res.json(updatedLocation);
});


app.get("/locations", (req, res) => {
  const locations = LocationService.getAll();
  res.json(locations);
});

app.get("/locations/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const location = LocationService.getById(id);

  if (!location) {
    return res.status(404).json({ error: "Location non trouvée" });
  }

  res.json(location);
});

app.delete("/locations/:id", (req, res) => {
  const id = parseInt(req.params.id);
  LocationService.delete(id);
  res.status(204).send();
});


// Point de test
app.get('/', (req, res) => {
  res.send('Bienvenue sur la plateforme de location de véhicules !');
});

app.delete("/locations/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = LocationService.delete(id);

  if (!deleted) {
    return res.status(404).json({ error: "Location non trouvée" });
  }

  res.json({ message: "Location supprimée avec succès" });
});


// Lancement du serveur
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
