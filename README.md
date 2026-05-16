# Fullstack Auth System (Node.js + Vue 3 + Prisma)

Sistema de autenticación moderno, seguro y escalable construido con un enfoque modular (Domain-Driven Design para el backend y Feature-Based para el frontend).

## 🚀 Tecnologías Principales

- **Backend**: Node.js, Express, TypeScript, Prisma ORM, PostgreSQL.
- **Frontend**: Vue 3 (Composition API), Vite, TypeScript, Pinia, Tailwind CSS.
- **Infraestructura**: Docker & Docker Compose.
- **Seguridad**: JWT (JSON Web Tokens), Bcryptjs para hashing, Zod para validación de esquemas.

## 🛠️ Requisitos Previos

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/)
- [Docker](https://www.docker.com/) & Docker Compose

## 🏁 Inicio Rápido

Sigue estos pasos para levantar el proyecto localmente:

### 1. Levantar la Infraestructura
En la raíz del proyecto:
```bash
docker-compose up -d
```

### 2. Configurar el Backend
Asegúrate de tener un archivo `server/.env` con las credenciales correctas.
```bash
cd server
pnpm install
pnpm prisma db push
pnpm run dev
```

### 3. Configurar el Frontend
Asegúrate de tener un archivo `client/.env` apuntando a la URL del backend.
```bash
cd client
pnpm install
pnpm run dev
```

## 📂 Estructura del Proyecto

- `client/`: Aplicación Vue 3 con arquitectura orientada a funcionalidades.
- `server/`: Servidor Express con arquitectura modular por dominios.
- `docker-compose.yml`: Configuración de la base de datos PostgreSQL.

## 🔒 Seguridad
Este proyecto implementa:
- Hashing de contraseñas con salting (Bcrypt).
- Validación estricta de entradas con Zod.
- Manejo de JWT con protección de rutas en el cliente.
- Configuración de CORS dinámica y segura.
