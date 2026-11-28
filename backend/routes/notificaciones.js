import { Router } from 'express';
import db from '../db/database.js';
import { verificarToken } from '../middleware/auth.js';

const router = Router();

// Notificaciones
router.get('/', verificarToken, (req, res) => {
  const lista = db.prepare(`
    SELECT * FROM notificaciones
    WHERE usuario_id = ?
    ORDER BY fecha DESC
  `).all(req.usuario.id);
  res.json(lista);
});

// Marcar como leida
router.patch('/:id/leer', verificarToken, (req, res) => {
  db.prepare('UPDATE notificaciones SET leida = 1 WHERE id = ? AND usuario_id = ?')
    .run(req.params.id, req.usuario.id);
  res.json({ mensaje: 'Notificación marcada como leída' });
});

export default router;