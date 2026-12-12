# BeautyHub — Frontend

**A beauty services marketplace built with React.**

BeautyHub is a web application designed to connect customers with beauty and personal care businesses. It provides a marketplace where users can explore establishments, discover services, view service details, and manage business profiles through a professional dashboard.

This repository contains the frontend application.

**Project status:** Active development

---

## 🌎 Languages

- [Español](#beautyhub-frontend-1)
- [English](#beautyhub--frontend)

---

## ✨ Features

### Customer experience

- User registration, login, and logout.
- Persistent authentication through server sessions.
- Explore active beauty businesses.
- Search for services by name or keyword.
- Filter establishments and services by category.
- View public business profiles.
- Browse business galleries and available services.
- View service details and available alternatives.
- Responsive customer interface.

### Business management

- Professional dashboard.
- Create and publish business profiles.
- Edit business information.
- Manage business image galleries.
- Create and manage service offerings.
- Manage service availability.
- Create and manage service alternatives.
- Upload and manage service images.

### User interface

- Mobile-first responsive design.
- Responsive layouts for mobile, tablet, and desktop.
- Reusable React components.
- CSS Modules for component-level styling.
- Accessible navigation and interactive elements.

---

## 🛠️ Technologies

| Technology              | Purpose                           |
| ----------------------- | --------------------------------- |
| React 19                | User interface                    |
| Vite 8                  | Development server and build tool |
| React Router 7          | Application routing               |
| JavaScript (ES Modules) | Main programming language         |
| CSS Modules             | Component styling                 |
| Lucide React            | Icons                             |
| Fetch API               | Backend communication             |
| ESLint                  | Code quality and linting          |

---

## 📁 Project structure

```text
frontend/
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── features/
│   │   ├── auth/
│   │   ├── business/
│   │   └── client/
│   ├── mocks/
│   ├── shared/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

The application follows a feature-based structure to organize its components, pages, hooks, and API services.

---

## ⚙️ Requirements

- Node.js and npm.
- The BeautyHub backend running locally or an accessible backend API.

## 🚀 Installation and setup

**1. Clone the repository**

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
cd beautyhub-frontend
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:3000/api
```

You can also use the provided `.env.example` file as a reference.

**4. Start the development server**

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 📜 Available scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Creates the production build          |
| `npm run preview` | Previews the production build locally |
| `npm run lint`    | Runs ESLint                           |

---

## 🔗 Backend integration

The frontend communicates with the BeautyHub backend through HTTP requests using the Fetch API.

The application uses:

- A configurable API base URL through `VITE_API_URL`.
- Cookie-based session authentication.
- Credentials included in API requests.
- JSON request and response handling.
- FormData for image uploads.

The backend must be configured and running for the application's data-driven features to work correctly.

---

## 📱 Responsive design

BeautyHub follows a mobile-first design approach, with layouts adapted for:

- Mobile devices.
- Tablets.
- Desktop screens.

The interface uses reusable components, shared design tokens, and CSS Modules.

---

## 🚧 Future development

The following features are not yet implemented as complete application workflows:

- Appointment booking and scheduling.
- Online payments.
- Ratings and reviews.
- Notifications.
- Favorites management.
- Advanced location-based discovery.

These features are potential areas for future development.

---

## 👨‍💻 Author

**Developed by:** Alex

- GitHub: https://github.com/alexmopan7-byte
- LinkedIn: https://www.linkedin.com/in/alexis-ospina-2363ba455/

---

# BeautyHub Frontend

**Un marketplace de servicios de belleza desarrollado con React.**

BeautyHub es una aplicación web diseñada para conectar clientes con establecimientos de belleza y cuidado personal. Permite explorar negocios, descubrir servicios, consultar sus detalles y gestionar perfiles comerciales desde un panel profesional.

Este repositorio contiene la aplicación frontend.

**Estado del proyecto:** En desarrollo activo.

---

## ✨ Funcionalidades

### Experiencia del cliente

- Registro, inicio y cierre de sesión.
- Autenticación persistente mediante sesiones del servidor.
- Exploración de establecimientos activos.
- Búsqueda de servicios por nombre o palabra clave.
- Filtrado de establecimientos y servicios por categoría.
- Visualización de perfiles públicos de negocios.
- Consulta de galerías y servicios disponibles.
- Visualización de detalles de servicios y alternativas.
- Interfaz adaptable a diferentes dispositivos.

### Administración de establecimientos

- Panel profesional.
- Creación y publicación de perfiles comerciales.
- Edición de información del establecimiento.
- Administración de galerías de imágenes.
- Creación y administración de servicios.
- Gestión de disponibilidad de servicios.
- Creación y administración de alternativas.
- Carga y administración de imágenes de servicios.

### Interfaz de usuario

- Diseño responsive con enfoque Mobile First.
- Adaptación para móviles, tabletas y escritorio.
- Componentes reutilizables de React.
- CSS Modules para estilos independientes por componente.
- Navegación y controles interactivos accesibles.

---

## 🛠️ Tecnologías

| Tecnología              | Propósito                            |
| ----------------------- | ------------------------------------ |
| React 19                | Interfaz de usuario                  |
| Vite 8                  | Servidor de desarrollo y compilación |
| React Router 7          | Enrutamiento                         |
| JavaScript (ES Modules) | Lenguaje principal                   |
| CSS Modules             | Estilos                              |
| Lucide React            | Iconografía                          |
| Fetch API               | Comunicación con el backend          |
| ESLint                  | Calidad y revisión de código         |

---

## 📁 Estructura del proyecto

```text
frontend/
├── public/
├── src/
│   ├── api/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── context/
│   ├── features/
│   │   ├── auth/
│   │   ├── business/
│   │   └── client/
│   ├── mocks/
│   ├── shared/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

La aplicación utiliza una estructura organizada por funcionalidades para separar componentes, páginas, hooks y servicios de API.

---

## ⚙️ Requisitos

- Node.js y npm.
- El backend de BeautyHub en funcionamiento local o una API accesible.

## 🚀 Instalación y configuración

**1. Clonar el repositorio**

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
cd beautyhub-frontend
```

**2. Instalar dependencias**

```bash
npm install
```

**3. Configurar las variables de entorno**

Crear un archivo `.env` en la raíz del frontend:

```env
VITE_API_URL=http://localhost:3000/api
```

También puedes utilizar el archivo `.env.example` como referencia.

**4. Iniciar el servidor de desarrollo**

```bash
npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:5173
```

---

## 📜 Scripts disponibles

| Comando           | Descripción                               |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo          |
| `npm run build`   | Genera la compilación de producción       |
| `npm run preview` | Previsualiza la compilación de producción |
| `npm run lint`    | Ejecuta ESLint                            |

---

## 🔗 Integración con el backend

El frontend se comunica con el backend de BeautyHub mediante solicitudes HTTP utilizando Fetch API.

La aplicación utiliza:

- URL base configurable mediante `VITE_API_URL`.
- Autenticación mediante sesiones y cookies.
- Envío de credenciales en las solicitudes.
- Manejo de solicitudes y respuestas JSON.
- FormData para la carga de imágenes.

El backend debe estar configurado y en funcionamiento para utilizar las funcionalidades que dependen de datos del servidor.

---

## 📱 Diseño responsive

BeautyHub utiliza un enfoque Mobile First, con interfaces adaptadas para:

- Dispositivos móviles.
- Tabletas.
- Pantallas de escritorio.

La interfaz utiliza componentes reutilizables, variables de diseño compartidas y CSS Modules.

---

## 🚧 Desarrollo futuro

Las siguientes funcionalidades todavía no están implementadas como flujos completos dentro de la aplicación:

- Reservas y programación de citas.
- Pagos en línea.
- Calificaciones y reseñas.
- Notificaciones.
- Administración completa de favoritos.
- Búsqueda avanzada basada en ubicación.

Estas funcionalidades representan posibles etapas futuras del proyecto.

---

## 👨‍💻 Autor

**Desarrollado por:** Alex

- GitHub: https://github.com/alexmopan7-byte
- LinkedIn: https://www.linkedin.com/in/alexis-ospina-2363ba455/
