# proyecto-reservas-laboratorios
# Sistema de Gestión de Reservas de Laboratorios

Aplicación web desarrollada para la asignatura **Programación y Plataformas Web** (Carrera de Computación — Universidad Politécnica Salesiana) que permite gestionar reservas de laboratorios y equipos con roles diferenciados (**Administrador**, **Docente** y **Estudiante**) y persistencia en base de datos local.

## Arquitectura Elegida (Opción A)

Se implementó una arquitectura cliente-servidor ligera con persistencia local:

- **Backend:** API REST con **Node.js**, **Express 5**, **JWT** (`jsonwebtoken`) y contraseñas cifradas con **bcryptjs**.
- **Base de datos local:** **SQLite** gestionado con `better-sqlite3` (`backend/db/reservas.db`), con llaves foráneas activas (`PRAGMA foreign_keys = ON`), script de creación (`schema.sql`) y carga de datos semilla (`seed.js`).
- **Frontend:** SPA con **Vue 3**, **Vite**, **Pinia** (manejo de sesión local) y **Vue Router** (guards de navegación por rol), consumiendo la API mediante una capa de servicios separada (`frontend/src/services/api.js`).

## Estructura del Proyecto

```text
proyecto-reservas-laboratorios/
├── backend/
│   ├── db/
│   │   ├── database.js        # Conexión SQLite con foreign_keys activas
│   │   ├── schema.sql         # Definición de las 7 tablas del modelo E-R
│   │   ├── init.js            # Script para crear la base de datos local
│   │   └── seed.js            # Datos semilla (usuarios, laboratorio y equipos)
│   ├── middleware/
│   │   └── auth.js            # Verificación JWT y control de acceso por rol
│   ├── routes/                # Endpoints REST por módulo
│   └── server.js              # Punto de entrada de la API (puerto 3000)
└── frontend/
    └── src/
        ├── assets/main.css    # Estilos globales responsive y temas por rol
        ├── components/        # Componentes reutilizables y paneles admin
        ├── router/index.js    # Rutas protegidas con navigation guards
        ├── services/api.js    # Capa de acceso a la API REST
        ├── stores/auth.js     # Store Pinia para sesión y token JWT
        └── views/             # Vistas principales por rol y Login
```

## Instalación y Ejecución Local

### Requisitos previos
- **Node.js** v18 o superior y **npm** instalados.

### 1. Clonar el repositorio
```bash
git clone [https://github.com/Xristianz/proyecto-reservas-laboratorios.git]
cd proyecto-reservas-laboratorios
```
### 2. Configurar y ejecutar el Backend (API + SQLite)
Abre una terminal y ejecuta:

```bash
cd backend
npm install
npm run db:init
npm run db:seed
npm run dev
```
La API quedará disponible en `http://localhost:3000`

### 3. Configurar y ejecutar el Frontend (Vue 3)
Abre una segunda terminal en la raíz del proyecto y ejecuta:

```bash
cd frontend
npm install
npm run dev
```
Abre la aplicación en el navegador en `http://localhost:5173`

## Usuarios de Prueba

Los siguientes usuarios se crean automáticamente al ejecutar `npm run db:seed` (las contraseñas se almacenan encriptadas con hash `bcrypt`):

| Rol | Correo electrónico | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin@ups.edu.ec` | `123456` |
| **Docente** | `docente@ups.edu.ec` | `123456` |
| **Estudiante** | `estudiante@ups.edu.ec` | `123456` |

## Modelo de Datos (SQLite)

La base de datos local (`backend/db/schema.sql`) cuenta con **7 tablas** relacionadas con restricciones `CHECK`, claves únicas e integridad referencial:

| Tabla | Descripción | Relaciones clave |
| :--- | :--- | :--- |
| `usuarios` | Almacena cuentas (`admin`, `docente`, `estudiante`) con `password_hash` en bcrypt | Referenciada por `reservas`, `incidencias` y `notificaciones` |
| `laboratorios` | Registro de laboratorios con ubicación, capacidad, software, foto y estado (`disponible`, `mantenimiento`) | Padre de `equipos`, `horarios_bloqueos` y `reservas` |
| `equipos` | Inventario físico por laboratorio (`operativo`, `danado`, `en_reparacion`) | `laboratorio_id → laboratorios(id) ON DELETE CASCADE` |
| `horarios_bloqueos` | Franjas de atención (`atencion`) y bloqueos (`bloqueo`) por fecha y hora | `laboratorio_id → laboratorios(id) ON DELETE CASCADE` |
| `reservas` | Reservas de laboratorio completo (`equipo_id NULL`) o puesto/equipo individual | Referencia `usuarios`, `laboratorios` y `equipos` |
| `incidencias` | Reportes de daños con prioridad (`baja`, `media`, `alta`) y seguimiento | Referencia `equipos` y `usuarios` |
| `notificaciones` | Bandeja interna de alertas por usuario con estado de lectura | Referencia `usuarios` |

> **Diagrama Entidad-Relación:** 

![alt text](img/DIAGRAMA_ER_page-0001.jpg)



## Endpoints Principales de la API

Todas las rutas (excepto `/api/auth/login`) requieren el encabezado `Authorization: Bearer <token>`.

| Módulo | Rutas | Acceso |
| :--- | :--- | :--- |
| **Autenticación** | `POST /api/auth/login` | Público |
| **Usuarios** | `GET`, `POST`, `PUT /:id`, `DELETE /:id` en `/api/usuarios` | Admin |
| **Laboratorios** | `GET` (todos) / `POST`, `PUT /:id`, `DELETE /:id` en `/api/laboratorios` | Autenticados / Admin |
| **Equipos** | `GET` (todos) / `POST`, `PUT /:id`, `DELETE /:id` en `/api/equipos` | Autenticados / Admin |
| **Horarios** | `GET /:laboratorioId?inicio&fin` / `POST`, `DELETE /:id` en `/api/horarios` | Autenticados / Admin |
| **Reservas** | `GET`, `POST`, `PATCH /:id/resolver`, `PATCH /:id/cancelar` en `/api/reservas` | Según rol |
| **Incidencias** | `GET`, `POST`, `PATCH /:id` en `/api/incidencias` | Según rol |
| **Notificaciones** | `GET`, `PATCH /:id/leer` en `/api/notificaciones` | Autenticados |
| **Reportes** | `GET /api/reportes` | Admin |

## Funcionalidades por Rol

- *Administrador* (tema índigo): CRUD completo de laboratorios, equipos y usuarios; definición de franjas horarias y bloqueos en calendario semanal; aprobación o rechazo con mensaje de solicitudes docentes; gestión de incidencias con cambio de estado del equipo; bandeja de notificaciones y panel de reportes (ocupación por laboratorio y equipos con más fallas).
- *Docente* (tema azul académico): Consulta de disponibilidad en calendario semanal, solicitud de laboratorio completo (con asignatura y motivo), historial con cancelación de reservas futuras, reporte de incidencias y notificaciones de aprobación/rechazo.
- *Estudiante* (tema verde esmeralda): Consulta del calendario semanal, reserva de equipos operativos con confirmación automática, historial con cancelación antes del inicio, reporte de incidencias y notificaciones sobre sus reportes.

## Reglas de Negocio Implementadas

- *Validación temporal:* Se bloquea la creación de franjas o reservas en fechas u horarios pasados (usando hora local del servidor) y no se permite cancelar una reserva que ya inició.
- *Integridad de disponibilidad:* No se permiten solapamientos de horarios, reservas en franjas bloqueadas, reservas en laboratorios en mantenimiento ni en equipos marcados como danado o en_reparacion.
- *Capacidad y exclusividad:* Si un docente tiene una reserva completa aprobada, los estudiantes no pueden reservar puestos en esa franja; las reservas de estudiantes respetan la capacidad máxima del laboratorio.
- *Ciclo de estados de reserva:* Pendiente, Aprobada, Rechazada, Cancelada y Finalizada. Toda reserva Aprobada cuyo horario ya finalizó cambia automáticamente a Finalizada.
- *Diseño responsive:* Interfaz adaptable a escritorio y móvil con tablas desplazables y diferenciación visual clara entre los tres paneles.

## Enlaces y Equipo de Desarrollo

- *Tablero Kanban (GitHub Projects):* [GitHub Project](https://github.com/users/Xristianz/projects/1)
- *Prototipo (UX/UI):* [UI_Proyecto_Figma](UI_PROYECTO.pdf)

| Integrante | Usuario GitHub | Módulos principales |
| :--- | :--- | :--- |
| Cristian Moscoso | @Xristianz | Inicialización, esquema SQLite/seed, autenticación JWT, CRUD de usuarios, Login y guards |
| Joey Diaz | @LASERX22 | Laboratorios, equipos, horarios/bloqueos, calendario semanal e incidencias |
| Andres Villalta | @AndrssWV | Motor de reservas (docente/estudiante), transiciones automáticas, notificaciones y reportes |
