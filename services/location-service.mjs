import VehicleService from "./vehicle-service.mjs";

let locations = [];

class LocationService {
  static add(location) {
    const vehicle = VehicleService.getById(location.vehicleId);
    if (!vehicle) return null;

    const newLocation = {
      id: locations.length + 1,
      ...location,
    };
    locations.push(newLocation);
    return newLocation;
  }

  static delete(id) {
  const index = locations.findIndex(loc => loc.id === id);
  if (index === -1) return false;

  locations.splice(index, 1);
  return true;
}


  static update(id, updatedData) {
    const index = locations.findIndex((l) => l.id === parseInt(id));
    if (index === -1) return null;

    const vehicle = VehicleService.getById(updatedData.vehicleId);
    if (!vehicle) return null;

    locations[index] = { ...locations[index], ...updatedData };
    return locations[index];
  }

  static getAll() {
    return locations;
  }

  static getById(id) {
    return locations.find((l) => l.id === parseInt(id));
  }

  static delete(id) {
    const index = locations.findIndex((l) => l.id === parseInt(id));
    if (index === -1) return false;
    locations.splice(index, 1);
    return true;
  }
}

export default LocationService;
