<template>
  <div class="docente-panel">
    <header>
      <h1>Panel de Docente</h1>
      <button @click="cerrarSesion">Cerrar Sesión</button>
    </header>

    <section>
      <h2>Solicitar Laboratorio Completo</h2>
      <form @submit.prevent="solicitar">
        <select v-model.number="form.laboratorio_id" required>
          <option disabled value="">Seleccione laboratorio</option>
          <option v-for="l in labs" :key="l.id" :value="l.id">{{ l.nombre }}</option>
        </select>
        <input v-model="form.fecha" type="date" :min="hoy" required />
        <input v-model="form.hora_inicio" type="time" required />
        <input v-model="form.hora_fin" type="time" required />
        <input v-model="form.asignatura" placeholder="Asignatura" required />
        <input v-model="form.motivo" placeholder="Motivo de la práctica" required />
        <button type="submit">Enviar Solicitud</button>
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
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { labService, reservaService } from '@/services/api';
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
const feedback = ref('');
const calRef = ref(null);
const histRef = ref(null);

const form = ref({
  laboratorio_id: '',
  fecha: hoy,
  hora_inicio: '08:00',
  hora_fin: '10:00',
  asignatura: '',
  motivo: '',
});

function refrescarCalendario() {
  calRef.value?.cargarCalendario();
}

async function solicitar() {
  feedback.value = '';
  try {
    await reservaService.crear(form.value);
    feedback.value = 'Solicitud enviada (estado: Pendiente de aprobación).';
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
});
</script>