import db from './database.js';

// Busca la mesa más pequeña que alcance para el grupo
// y que no esté ocupada en esa fecha y hora.
const consultaMesaLibre = db.prepare(`
  SELECT m.id, m.numero, m.capacidad
  FROM mesas m
  WHERE m.capacidad >= @personas
    AND m.id NOT IN (
      SELECT r.mesa_id FROM reservas r
      WHERE r.fecha = @fecha AND r.hora = @hora
    )
  ORDER BY m.capacidad ASC, m.numero ASC
  LIMIT 1
`);

const insertar = db.prepare(`
  INSERT INTO reservas (nombre, correo, telefono, fecha, hora, personas, mesa_id)
  VALUES (@nombre, @correo, @telefono, @fecha, @hora, @personas, @mesa_id)
`);

const asignarCodigo = db.prepare('UPDATE reservas SET codigo = ? WHERE id = ?');

// La búsqueda y el registro van juntos en una transacción:
// así dos clientes no pueden quedarse con la misma mesa al mismo tiempo.
export const registrarReserva = db.transaction((datos) => {
  const mesa = consultaMesaLibre.get(datos);
  if (!mesa) return null;

  const { lastInsertRowid } = insertar.run({ ...datos, mesa_id: mesa.id });
  const codigo = `RES-${String(lastInsertRowid).padStart(4, '0')}`;
  asignarCodigo.run(codigo, lastInsertRowid);

  return { codigo, mesa: mesa.numero, capacidadMesa: mesa.capacidad };
});

export function listarReservas() {
  return db.prepare(`
    SELECT r.codigo, r.nombre, r.fecha, r.hora, r.personas, m.numero AS mesa, r.creada_en
    FROM reservas r JOIN mesas m ON m.id = r.mesa_id
    ORDER BY r.id DESC
  `).all();
}
