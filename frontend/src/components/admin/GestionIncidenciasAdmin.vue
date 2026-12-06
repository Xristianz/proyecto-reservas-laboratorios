<template>
  <section>
    <h2>Gestión de Incidencias</h2>
    <table>
      <thead>
        <tr>
          <th>Equipo</th>
          <th>Reportado por</th>
          <th>Descripción</th>
          <th>Prioridad</th>
          <th>Estado Incidencia</th>
          <th>Estado Equipo</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="i in incidencias" :key="i.id">
          <td>{{ i.equipo_codigo }} ({{ i.laboratorio_nombre }})</td>
          <td>{{ i.reportado_por }}</td>
          <td>{{ i.descripcion }}</td>
          <td>{{ i.prioridad }}</td>
          <td>
            <select v-model="i.estado">
              <option value="Abierta">Abierta</option>
              <option value="En proceso">En proceso</option>
              <option value="Resuelta">Resuelta</option>
            </select>
          </td>
          <td>
            <select v-model="i.equipo_estado">
              <option value="operativo">Operativo</option>
              <option value="danado">Dañado</option>
              <option value="en_reparacion">En reparación</option>
            </select>
          </td>
          <td>
            <button @click="actualizar(i)">Guardar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { incidenciaService } from '@/services/api';

const incidencias = ref([]);

async function cargar() {
  incidencias.value = await incidenciaService.listar();
}

async function actualizar(i) {
  await incidenciaService.actualizar(i.id, {
    estado: i.estado,
    estado_equipo: i.equipo_estado,
  });
  cargar();
}

onMounted(cargar);
</script>