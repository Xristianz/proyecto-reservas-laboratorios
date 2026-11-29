<template>
  <section>
    <h2>Reportes del Sistema</h2>

    <h3>Ocupación por Laboratorio</h3>
    <table>
      <thead>
        <tr><th>Laboratorio</th><th>Reservas Aprobadas / Finalizadas</th></tr>
      </thead>
      <tbody>
        <tr v-for="o in ocupacion" :key="o.laboratorio">
          <td>{{ o.laboratorio }}</td>
          <td><strong>{{ o.total_reservas }}</strong></td>
        </tr>
      </tbody>
    </table>

    <h3>Equipos con más Incidencias</h3>
    <table>
      <thead>
        <tr><th>Código</th><th>Tipo</th><th>Laboratorio</th><th>Estado Actual</th><th>Total Incidencias</th></tr>
      </thead>
      <tbody>
        <tr v-for="e in equiposIncidencias" :key="e.codigo">
          <td>{{ e.codigo }}</td>
          <td>{{ e.tipo }}</td>
          <td>{{ e.laboratorio }}</td>
          <td>{{ e.estado }}</td>
          <td><strong>{{ e.total_incidencias }}</strong></td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { reporteService } from '@/services/api';

const ocupacion = ref([]);
const equiposIncidencias = ref([]);

onMounted(async () => {
  const data = await reporteService.obtener();
  ocupacion.value = data.ocupacion;
  equiposIncidencias.value = data.equiposIncidencias;
});
</script>