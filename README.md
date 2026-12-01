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