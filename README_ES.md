# Portafolio de William Rosado

Idioma: [Español](README_ES.md) | [English](README.md)

Portafolio personal desarrollado con Astro y Tailwind CSS para presentar mi perfil profesional, habilidades técnicas, experiencia en IT Support y proyectos destacados de software.

## Descripción

Este portafolio destaca proyectos relacionados con Help Desk, IT Support, soporte de bases de datos, desarrollo web y desarrollo de software. Está diseñado con estilo oscuro, layout responsive y una sección de proyectos clara para reclutadores y revisores técnicos.

## Tecnologías Utilizadas

- Astro
- Tailwind CSS
- JavaScript
- HTML
- CSS

## Proyectos Destacados

### Puppywill AI Clipper

![Puppywill AI Clipper](public/screenshots/puppywill-ai-clipper-app.png)

Aplicación de escritorio para Windows que analiza grabaciones largas de streams de gaming e IRL para detectar y clasificar automáticamente los mejores momentos. Combina intensidad de audio, reacciones, movimiento visual y cambios de escena, y luego exporta clips limpios en formato vertical, horizontal o cuadrado.

Tecnologías utilizadas:

- Python
- PySide6 / Qt
- FFmpeg
- OpenCV
- NumPy
- NVIDIA NVENC

GitHub: [https://github.com/Puppywill/Puppywill-AI-Clipper](https://github.com/Puppywill/Puppywill-AI-Clipper)

### Service Billing System

![Panel de resumen de Service Billing System (entorno de demostración — datos ficticios)](public/projects/sbs-dashboard.webp)

Tipo: Aplicación web Full-Stack · SQL Server / PostgreSQL

Aplicación web interna donde los técnicos registran sus horas de servicio y los administradores gestionan la facturación y los reportes. Funciona en producción como alternativa al proceso de facturación basado en Microsoft Access.

Estado: En producción 🟢

> Las capturas provienen del entorno de demostración del sistema y solo muestran datos ficticios. Se publican con autorización de la empresa.

Funciones principales:

- Panel de resumen con filtros por período y gráficas de horas por mes, cliente, proyecto y técnico
- Catálogo de clientes y proyectos con contratos, horas contratadas y alertas del estado del contrato
- Registros de servicio con cálculo automático de horas y estados Pendiente, Procesado y Cancelado
- Facturación a partir de los registros de servicio y facturas manuales en PDF con IVU opcional de 11.5%
- Reportes filtrados por fecha, técnico, cliente, proyecto y estado, exportables a PDF y Excel
- Acceso por roles (Admin, Project Manager, Technician) validado en el servidor, con autenticación de dos factores (2FA)
- Temas claro y oscuro, interfaz en inglés y español, y diseño adaptado a teléfonos

Mi participación:

- Desarrollo Full-Stack: diseñé y desarrollé el sistema original, tanto la interfaz de usuario como la aplicación del lado del servidor
- Base de datos: desarrollé la capa de datos para SQL Server y PostgreSQL y migré los datos existentes de Microsoft Access
- Control de calidad (QA): preparé la versión de evaluación (UAT), probé los flujos de principio a fin y verifiqué la accesibilidad (WCAG 2.1 AA) con axe-core
- Despliegue en producción: desplegué la aplicación en producción como sistema interno de la empresa
- Manual de usuario y documentación técnica: escribí la edición original y su actualización completa para la versión 1.1.0

La integración de las mejoras de la versión 1.1.0, incluida la nueva interfaz, estuvo a cargo de otra persona del equipo.

Retos y decisiones técnicas:

- **De Microsoft Access a una aplicación web multiusuario:** sustituí el proceso basado en Access por una aplicación web con una base de datos central en el servidor y migré los datos existentes de Access.
- **Una capa de datos, dos motores de base de datos:** la capa de datos funciona con Microsoft SQL Server o con PostgreSQL.
- **Permisos validados en el servidor:** los permisos de Admin, Project Manager y Technician los valida el servidor; no dependen solo de ocultar opciones en la interfaz.
- **Horas y estado de facturación con SQL:** las horas se calculan a partir de los rangos horarios de cada registro, y las consultas SQL separan las horas facturadas de las no facturadas.
- **Facturas y reportes generados en el servidor:** las facturas en PDF y la exportación de reportes a PDF y Excel se generan en el servidor.

Tecnologías utilizadas:

- React
- JavaScript
- HTML
- CSS
- Node.js
- Express
- SQL Server
- PostgreSQL

Sitio en producción: [https://services.sbdapp.online/](https://services.sbdapp.online/) _(sistema interno — acceso solo para usuarios autorizados)_

Código fuente: Repositorio privado

### Help Desk Ticket System

![Help Desk Ticket System](public/screenshots/admin-dashboard.png)

Sistema profesional de tickets para IT Support con autenticación, acceso por roles, integración con SQL Server, administración de usuarios, notificaciones, flujo de recuperación de contraseña y reportes PDF/Excel usando datos reales de soporte.

Tecnologías utilizadas:

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQL Server

GitHub: [https://github.com/Puppywill/helpdesk-ticket-system](https://github.com/Puppywill/helpdesk-ticket-system)

### VentaGaming

![VentaGaming](public/proyects/venta.webp)

Proyecto de base de datos de escritorio para administrar clientes y registros de ventas de una empresa de productos gaming, con exportación a Excel mediante Visual Basic, MySQL y XAMPP.

Tecnologías utilizadas:

- Visual Basic
- MySQL
- XAMPP

GitHub: [https://github.com/Puppywill/Ventagaming](https://github.com/Puppywill/Ventagaming)

### Chill's Restaurant

![Chill's Restaurant](public/proyects/Chills.webp)

Sitio web colaborativo para un restaurante desarrollado con ASP.NET y Microsoft SQL Server, enfocado en ofrecer una experiencia web dinámica respaldada por contenido proveniente de una base de datos.

Tecnologías utilizadas:

- Bootstrap
- ASP.NET
- SQL Server

GitHub: [https://github.com/Puppywill/ChillsRestaurant](https://github.com/Puppywill/ChillsRestaurant)

## Estructura del Proyecto

```text
/
├── public/
│   ├── proyects/
│   └── screenshots/
├── src/
│   ├── components/
│   ├── layouts/
│   └── pages/
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

## Cómo Correr el Proyecto

Instalar dependencias:

```bash
npm install
```

Correr el proyecto localmente:

```bash
npm run dev
```

Crear el build de producción:

```bash
npm run build
```

Previsualizar el build:

```bash
npm run preview
```

## Autor

William Rosado

- B.S. Computer Science
- IT Support Specialist
- Database Support
- Puerto Rico

GitHub: [https://github.com/Puppywill](https://github.com/Puppywill)
