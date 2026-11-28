<template>
  <div class="estudiante-panel">
    <header>
      <h1>Panel de Estudiante</h1>
      <button @click="cerrarSesion">Cerrar Sesión</button>
    </header>

    <section>
      <h2>Reservar Equipo / Puesto</h2>
      <form @submit.prevent="reservar">
        <select v-model.number="form.laboratorio_id" @change="form.equipo_id = ''" required>
          <option disabled value="">Seleccione laboratorio</option>
          <option v-for="l in labs" :key="l.id" :value="l.id">{{ l.nombre }}</option>
        </select>

        <select v-model.number="form.equipo_id" required>
          <option disabled value="">Seleccione equipo operativo</option>
          <option v-for="e in equiposFiltrados" :key="e.id" :value="e.id">
            {{ e.codigo }} ({{ e.tipo }})
          </option>
        </select>

        <input v-model="form.fecha" type="date" :min="hoy" required />
        <input v-model="form.hora_inicio" type="time" required />
        <input v-model="form.hora_fin" type="time" required />
        <button type="submit">Reservar Puesto</button>
      </form>
      <p v-if="feedback">{{ feedback }}</p>
    </section>

    <CalendarioSemanal ref="calRef" />
    <BandejaNotificaciones />
    <MisReservas ref="histRef" @cancelada="refrescarCalendario" />
    <ReportarIncidencia />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { labService, equipoService, reservaService } from '@/services/api';
import CalendarioSemanal from '@/components/CalendarioSemanal.vue';
import MisReservas from '@/components/MisReservas.vue';
import BandejaNotificaciones from '@/components/BandejaNotificaciones.vue';
import ReportarIncidencia from '@/components/ReportarIncidencia.vue';

function obtenerHoyLocal() {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
}

const hoy = obtenerHoyLocal();
const auth = useAuthStore();
const router = useRouter();
const labs = ref([]);
const equipos = ref([]);
const feedback = ref('');
const calRef = ref(null);
const histRef = ref(null);

const form = ref({
  laboratorio_id: '',
  equipo_id: '',
  fecha: hoy,
  hora_inicio: '08:00',
  hora_fin: '10:00',
});

const equiposFiltrados = computed(() =>
  equipos.value.filter(
    (e) => e.laboratorio_id === form.value.laboratorio_id && e.estado === 'operativo'
  )
);

function refrescarCalendario() {
  calRef.value?.cargarCalendario();
}

async function reservar() {
  feedback.value = '';
  try {
    await reservaService.crear(form.value);
    feedback.value = 'Reserva confirmada automáticamente (estado: Aprobada).';
    refrescarCalendario();
    histRef.value?.cargar();
  } catch (e) {
    feedback.value = `Error: ${e.message}`;
  }
}

function cerrarSesion() {
  auth.logout();
  router.push('/login');
}

onMounted(async () => {
  labs.value = await labService.listar();
  equipos.value = await equipoService.listar();
});
</script>