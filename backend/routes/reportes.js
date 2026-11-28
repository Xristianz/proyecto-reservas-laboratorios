import { Router } from 'express';
import db from '../db/database.js';
import { verificarToken, permitirRoles } from '../middleware/auth.js';

const router = Router();

// Reportes Administrador
router.get('/', verificarToken, permitirRoles('admin'), (req, res) => {
  const ocupacion = db.prepare(`
    SELECT l.nombre AS laboratorio,
           COUNT(r.id) AS total_reservas
    FROM laboratorios l
    LEFT JOIN reservas r
      ON l.id = r.laboratorio_id AND r.estado IN ('Aprobada', 'Finalizada')
    GROUP BY l.id
    ORDER BY total_reservas DESC
  `).all();


  const equiposIncidencias = db.prepare(`
    SELECT e.codigo, e.tipo, l.nombre AS laboratorio, e.estado,
           COUNT(i.id) AS total_incidencias
    FROM equipos e
    JOIN laboratorios l ON e.laboratorio_id = l.id
    LEFT JOIN incidencias i ON e.id = i.equipo_id
    GROUP BY e.id
    HAVING total_incidencias > 0
    ORDER BY total_incidencias DESC
  `).all();

  res.json({ ocupacion, equiposIncidencias });
});

export default router;