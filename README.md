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

## Estructura

```text
reservas-restaurante/
├── backend/                 API REST
│   └── src/
│       ├── server.js                       arranque, CORS, JSON y rutas
│       ├── middlewares/registroSolicitudes.js
│       ├── routes/reservas.routes.js       POST /api/reservas
│       ├── controllers/reservas.controller.js
│       ├── validators/reserva.validator.js
│       ├── db/database.js                  tablas mesas y reservas
│       ├── db/reservas.repository.js       mesa libre + transacción
│       └── scripts/verReservas.js, verLog.js
└── frontend/                Interfaz de usuario
    └── src/
        ├── App.jsx                         formulario o confirmación
        ├── services/reservasApi.js         enviarReserva (fetch POST)
        └── components/FormularioReserva.jsx, ConfirmacionReserva.jsx
```

## Requisitos

- Node.js 22 o superior y npm 10 o superior

## Instalación

```bash
npm install --prefix backend
npm install --prefix frontend
```

## Ejecución

En dos terminales distintas:

```bash
npm --prefix backend run dev     # http://localhost:3001
npm --prefix frontend run dev    # http://localhost:5173
```

Abre http://localhost:5173, llena el formulario y pulsa **Confirmar reserva**.

## API

| Método | Ruta | Respuesta |
|---|---|---|
| GET | `/api/salud` | `{"estado":"ok","servicio":"reservas-backend"}` |
| POST | `/api/reservas` | **201** reserva creada · **400** datos inválidos · **409** sin mesa libre |

Ejemplo de cuerpo para `POST /api/reservas`:

```json
{
  "nombre": "María Pérez",
  "correo": "maria.perez@correo.com",
  "telefono": "0991234567",
  "fecha": "2026-12-03",
  "hora": "19:30",
  "personas": 4
}
```

Reglas que valida el servidor: nombre de al menos 3 letras, correo válido, teléfono de 10 dígitos
que empieza con 09, fecha de hoy en adelante, hora entre 12:00 y 21:00 y de 1 a 8 personas.

## Scripts útiles

```bash
npm --prefix backend run ver-reservas   # muestra la tabla de reservas
npm --prefix backend run ver-log        # muestra el registro de solicitudes
```

## Equipo

| Integrante | Rama | Aporte |
|---|---|---|
| [AaronBayas](https://github.com/AaronBayas) | `aaron-bayas` | Estructura del proyecto y lógica del backend |
| [jostin49](https://github.com/jostin49) | `jostin49` | Servidor, scripts y configuración del frontend |
| [Piloso-Mayerly](https://github.com/Piloso-Mayerly) | `piloso-mayerly` | Interfaz de reserva |
| [Ing-Jeff-Zambrano](https://github.com/Ing-Jeff-Zambrano) | `ing-jeff-zambrano` | Documentación del proyecto |
