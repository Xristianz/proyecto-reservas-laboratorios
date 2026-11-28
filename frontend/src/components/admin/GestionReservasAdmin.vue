<template>
  <section>
    <h2>Solicitudes y Reservas</h2>
    <p v-if="error" class="error-msg">{{ error }}</p>
    <table>
      <thead>
        <tr>
          <th>Usuario</th>
          <th>Rol</th>
          <th>Laboratorio / Equipo</th>
          <th>Fecha y Hora</th>
          <th>Asignatura / Motivo</th>
          <th>Estado</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reservas" :key="r.id">
          <td>{{ r.usuario_nombre }}</td>
          <td>{{ r.usuario_rol }}</td>
          <td>{{ r.laboratorio_nombre }} ({{ r.equipo_codigo || 'Completo' }})</td>
          <td>{{ r.fecha }} | {{ r.hora_inicio }} - {{ r.hora_fin }}</td>
          <td>{{ r.asignatura || '-' }} / {{ r.motivo || '-' }}</td>
          <td><strong>{{ r.estado }}</strong></td>
          <td>
            <div v-if="r.estado === 'Pendiente'">
              <input v-model="mensajes[r.id]" placeholder="Mensaje opcional" />
              <button @click="resolver(r.id, 'Aprobada')">Aprobar</button>
              <button @click="resolver(r.id, 'Rechazada')">Rechazar</button>
            </div>
            <span v-else>{{ r.mensaje_admin || '-' }}</span>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { reservaService } from '@/services/api';

const reservas = ref([]);
const mensajes = ref({});
const error = ref('');

async function cargar() {
  reservas.value = await reservaService.listar();
}

async function resolver(id, estado) {
  error.value = '';
  try {
    await reservaService.resolver(id, estado, mensajes.value[id] || '');
    await cargar();
  } catch (e) {
    error.value = e.message || 'No se pudo procesar la solicitud.';
  }
}

onMounted(cargar);
</script>

<style scoped>
.error-msg {
  color: #721c24;
  background: #f8d7da;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  margin-bottom: 0.75rem;
}
</style>2