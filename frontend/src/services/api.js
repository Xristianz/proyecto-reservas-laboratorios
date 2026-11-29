const API_URL = 'http://localhost:3000/api';

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error en la petición');
  return data;
}

export const authService = {
  login: (email, password) =>
    apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};
export const usuarioService = {
  listar: () => apiFetch('/usuarios'),
  crear: (u) => apiFetch('/usuarios', { method: 'POST', body: JSON.stringify(u) }),
  editar: (id, u) => apiFetch(`/usuarios/${id}`, { method: 'PUT', body: JSON.stringify(u) }),
  eliminar: (id) => apiFetch(`/usuarios/${id}`, { method: 'DELETE' }),
};

export const labService = {
  listar: () => apiFetch('/laboratorios'),
  crear: (lab) => apiFetch('/laboratorios', { method: 'POST', body: JSON.stringify(lab) }),
  editar: (id, lab) => apiFetch(`/laboratorios/${id}`, { method: 'PUT', body: JSON.stringify(lab) }),
  eliminar: (id) => apiFetch(`/laboratorios/${id}`, { method: 'DELETE' }),
};

export const equipoService = {
  listar: () => apiFetch('/equipos'),
  crear: (eq) => apiFetch('/equipos', { method: 'POST', body: JSON.stringify(eq) }),
  editar: (id, eq) => apiFetch(`/equipos/${id}`, { method: 'PUT', body: JSON.stringify(eq) }),
  eliminar: (id) => apiFetch(`/equipos/${id}`, { method: 'DELETE' }),
};

export const horarioService = {
  obtenerPorLab: (labId, inicio, fin) =>
    apiFetch(`/horarios/${labId}?inicio=${inicio}&fin=${fin}`),
  crear: (h) => apiFetch('/horarios', { method: 'POST', body: JSON.stringify(h) }),
  eliminar: (id) => apiFetch(`/horarios/${id}, { method: 'DELETE' }`),
};

export const incidenciaService = {
  listar: () => apiFetch('/incidencias'),
  crear: (inc) => apiFetch('/incidencias', { method: 'POST', body: JSON.stringify(inc) }),
  actualizar: (id, datos) =>
    apiFetch(`/incidencias/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
};

export const reservaService = {
  listar: () => apiFetch('/reservas'),
  crear: (r) => apiFetch('/reservas', { method: 'POST', body: JSON.stringify(r) }),
  resolver: (id, estado, mensaje_admin) =>
    apiFetch(`/reservas/${id}/resolver`, {
      method: 'PATCH',
      body: JSON.stringify({ estado, mensaje_admin }),
    }),
  cancelar: (id) => apiFetch(`/reservas/${id}/cancelar`, { method: 'PATCH' }),
};

export const notificacionService = {
  listar: () => apiFetch('/notificaciones'),
  marcarLeida: (id) => apiFetch(`/notificaciones/${id}/leer`, { method: 'PATCH' }),
};

export const reporteService = {
  obtener: () => apiFetch('/reportes'),
};