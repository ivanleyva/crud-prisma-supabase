# 🚀 Proyecto CRUD de Mascotas (Express.js, Prisma ORM & Supabase)

Este proyecto implementa una aplicación Full-Stack sencilla para la gestión (CRUD) de registros de mascotas. Demuestra la integración eficiente entre un servidor **Node.js/Express.js**, el ORM de **Prisma**, y la base de datos **PostgreSQL** de **Supabase**.

## 🌟 Tecnologías Implementadas

| Tecnología | Rol en el Proyecto |
| :--- | :--- |
| **Prisma ORM** | Actúa como la capa de abstracción de la base de datos. Se utiliza para generar un cliente de Node.js Type-safe y ejecutar todas las operaciones CRUD (`findMany`, `create`, `update`, `delete`). |
| **Supabase** | Backend como servicio (BaaS). Provee la base de datos PostgreSQL en la nube, utilizada como proveedor de datos para Prisma. |
| **Express.js** | Framework de backend para Node.js. Configura las rutas API (GET, POST, PUT, DELETE) que consumen el `PrismaClient` para interactuar con la DB. |
| **Bootstrap 5 & JavaScript** | Se utiliza para construir el frontend sencillo (`index.html`) que consume los servicios REST del backend. |
| **Node.js Modules (`type: module`)** | Se utiliza la sintaxis moderna de `import/export` de JavaScript para mantener el código limpio y organizado. |

---

## ⚙️ Estructura del Proyecto

![alt text](image.png)
---

## 🛠️ Pasos para la Ejecución Local

Para ejecutar este proyecto, necesitas tener **Node.js** y **npm** instalados en tu sistema.

### 1. Configurar la Base de Datos

El proyecto requiere una base de datos PostgreSQL alojada en **Supabase**.

1.  Crea un archivo llamado **`.env`** en la raíz del proyecto.
2.  Agrega tu URL de conexión de Supabase (utilizando el puerto `5432` o `6543`) reemplazando el marcador por tu contraseña real:

    ```env
    DATABASE_URL="postgresql://postgres:[TU_CONTRASEÑA_REAL]@db.surumlmlwiexrtmpmpvb.supabase.co:5432/postgres"
    ```

### 2. Instalar Dependencias

Instala todas las dependencias de Node.js, incluyendo Express, Prisma Client y CORS:

```bash
npm install
```

### 3. Sincronizar el esquema 

```bash
npx prisma db push
```

### 4. Iniciar el Servidor (Backend)
```bash
npm start
```
El servidor se ejecutara en : http://localhost:3000

### 5. Ejecutar el Frontend
Con el servidor Express.js corriendo en la terminal, abre el frontend:

- Abre tu navegador web.

- Navega hasta la ubicación de tu proyecto y abre el archivo index.html directamente.

## 🪪 Author  
- Ivan De Jesus Leyva Logreira