import { LocalStorage } from 'node-localstorage';

if (typeof localStorage === 'undefined' || localStorage === null) {
  global.localStorage = new LocalStorage('./vehicle-db');
}

export default class VehicleService {
  static key = 'vehicles';

  static get table() {
    return JSON.parse(localStorage.getItem(this.key) || '[]');
  }

  static save(table) {
    localStorage.setItem(this.key, JSON.stringify(table));
  }

  static getAll() {
    return this.table;
  }

  static getById(id) {
    return this.table.find(v => v.id === id);
  }

  static add(vehicle) {
    const table = this.table;
    vehicle.id = table.length + 1;
    table.push(vehicle);
    this.save(table);
    return vehicle;
  }

  static update(id, updatedVehicle) {
    const table = this.table.map(v => (v.id === id ? { ...v, ...updatedVehicle } : v));
    this.save(table);
    return this.getById(id);
  }

  static delete(id) {
    const table = this.table.filter(v => v.id !== id);
    this.save(table);
  }
}
