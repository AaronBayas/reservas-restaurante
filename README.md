# reservas-restaurante

Sistema de reservas de mesa del restaurante **La Casona**. Implementa la acción del usuario
**"hacer una reserva"**: el cliente llena un formulario, el servidor valida los datos, busca una
mesa libre en la base de datos y responde con un código de reserva.

Proyecto académico · Desarrollo Web · Datos de ejemplo.

## Tecnologías

| Capa | Tecnología |
|---|---|
| Frontend | React 19 + Vite 7 (puerto 5173) |
| Backend | Node.js + Express 5 (puerto 3001) |
| Base de datos | SQLite con better-sqlite3 (`backend/data/reservas.db`) |
