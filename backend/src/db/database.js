import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// La base de datos es un archivo: backend/data/reservas.db
const carpetaActual = dirname(fileURLToPath(import.meta.url));
const rutaBD = join(carpetaActual, '..', '..', 'data', 'reservas.db');
mkdirSync(dirname(rutaBD), { recursive: true });

const db = new Database(rutaBD);
db.pragma('journal_mode = WAL');

// Tablas: mesas del local y reservas hechas por los clientes
db.exec(`
  CREATE TABLE IF NOT EXISTS mesas (
    id        INTEGER PRIMARY KEY,
    numero    INTEGER NOT NULL UNIQUE,
    capacidad INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS reservas (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    codigo     TEXT UNIQUE,
    nombre     TEXT NOT NULL,
    correo     TEXT NOT NULL,
    telefono   TEXT NOT NULL,
    fecha      TEXT NOT NULL,
    hora       TEXT NOT NULL,
    personas   INTEGER NOT NULL,
    mesa_id    INTEGER NOT NULL REFERENCES mesas(id),
    creada_en  TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

// Si no hay mesas registradas, se cargan las seis mesas del local
const totalMesas = db.prepare('SELECT COUNT(*) AS total FROM mesas').get().total;
if (totalMesas === 0) {
  const insertarMesa = db.prepare('INSERT INTO mesas (numero, capacidad) VALUES (?, ?)');
  [[1, 2], [2, 2], [3, 4], [4, 4], [5, 6], [6, 8]].forEach(([numero, capacidad]) =>
    insertarMesa.run(numero, capacidad)
  );
}

export default db;
