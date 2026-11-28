<template>
  <section>
    <h2>Mi Historial de Reservas</h2>
    <p v-if="mensaje" class="info">{{ mensaje }}</p>
    <table>
      <thead>
        <tr>
          <th>Laboratorio</th>
          <th>Equipo</th>
          <th>Fecha</th>
          <th>Horario</th>
          <th>Estado</th>
          <th>Mensaje Admin</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reservas" :key="r.id">
          <td>{{ r.laboratorio_nombre }}</td>
          <td>{{ r.equipo_codigo || 'Lab Completo' }}</td>
          <td>{{ r.fecha }}</td>
          <td>{{ r.hora_inicio }} - {{ r.hora_fin }}</td>
          <td><strong>{{ r.estado }}</strong></td>
          <td>{{ r.mensaje_admin || '-' }}</td>
          <td>
            <button
              v-if="['Pendiente', 'Aprobada'].includes(r.estado)"
              @click="cancelar(r.id)"
            >
              Cancelar
            </button>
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
const mensaje = ref('');
const emit = defineEmits(['cancelada']);

async function cargar() {
  reservas.value = await reservaService.listar();
}

async function cancelar(id) {
  if (!confirm('¿Seguro que deseas cancelar esta reserva?')) return;
  mensaje.value = '';
  try {
    await reservaService.cancelar(id);
    mensaje.value = 'Reserva cancelada correctamente.';
    await cargar();
    emit('cancelada');
  } catch (e) {
    mensaje.value = `Error: ${e.message || 'No se pudo cancelar la reserva.'}`;
  }
}

onMounted(cargar);
defineExpose({ cargar });
</script>