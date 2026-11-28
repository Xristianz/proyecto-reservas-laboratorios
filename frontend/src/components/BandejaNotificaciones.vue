<template>
  <section class="notificaciones">
    <h3>Notificaciones ({{ noLeidas }})</h3>
    <p v-if="!lista.length" class="vacio">No tienes notificaciones.</p>
    <ul v-else>
      <li v-for="n in lista" :key="n.id" :class="{ leida: n.leida }">
        <span class="mensaje">{{ n.mensaje }}</span>
        <button v-if="!n.leida" class="btn-leida" @click="leer(n.id)">Marcar leída</button>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { notificacionService } from '@/services/api';

const lista = ref([]);
const noLeidas = computed(() => lista.value.filter((n) => !n.leida).length);

async function cargar() {
  lista.value = await notificacionService.listar();
}

async function leer(id) {
  await notificacionService.marcarLeida(id);
  cargar();
}

onMounted(cargar);
</script>

<style scoped>
.notificaciones {
  color: #1e293b;
  background: #ffffff;
  border-radius: 10px;
  padding: 1rem;
  max-height: 220px;
  overflow-y: auto;
  text-align: left;
}

.notificaciones h3 {
  margin: 0 0 0.75rem 0;
  color: #1e293b;
}

.notificaciones ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.notificaciones li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
  border-radius: 6px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #0f172a;
}

.notificaciones li.leida {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #475569;
}

.notificaciones li .btn-leida {
  background: #2b2d7a;
  color: #ffffff;
  border: 1px solid #2b2d7a;
  border-radius: 6px;
  padding: 0.35rem 0.75rem;
  font-size: 0.82rem;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
}

.notificaciones li .btn-leida:hover {
  background: #1e205c;
  border-color: #1e205c;
}

.mensaje {
  color: inherit;
  font-size: 0.9rem;
}

.vacio {
  color: #475569;
  margin: 0;
  font-size: 0.9rem;
}
</style>