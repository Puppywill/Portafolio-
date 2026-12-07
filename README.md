# William Rosado Portfolio

Language: [English](README.md) | [Español](README_ES.md)

Personal portfolio website built with Astro and Tailwind CSS to present my background, technical skills, IT Support experience, and featured software projects.

## Overview

This portfolio highlights projects related to Help Desk, IT Support, database support, web development, and software development. It is designed with a dark visual style, responsive layout, and a clean project showcase for recruiters and technical reviewers.

## Technologies Used

- Astro
- Tailwind CSS
- JavaScript
- HTML
- CSS

## Featured Projects

### Puppywill AI Clipper

![Puppywill AI Clipper](public/screenshots/puppywill-ai-clipper-app.png)

A Windows desktop application that analyzes long gaming and IRL stream recordings to automatically detect and rank highlight moments. It combines audio intensity, reactions, visual movement, and scene changes, then exports clean clips in vertical, horizontal, or square formats.

Technologies used:

- Python
- PySide6 / Qt
- FFmpeg
- OpenCV
- NumPy
- NVIDIA NVENC

GitHub: [https://github.com/Puppywill/Puppywill-AI-Clipper](https://github.com/Puppywill/Puppywill-AI-Clipper)

### Service Billing System

![Service Billing System Dashboard](public/screenshots/service-billing-system-dashboard.webp)

Internal web application deployed in production, developed as an alternative to an Access-based service billing process. Technicians can record service hours by client and project, while administrators manage billing, generate PDF invoices, and produce service-hour reports.

Status: Live in Production 🟢

Key features:

- Service-hour tracking by client and project
- Manual PDF invoice generation with optional 11.5% IVU
- Service-hour reports with PDF and Excel exports
- Role-based access (Admin, Project Manager, Technician)
- SQL Server database

Technologies used:

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQL Server

Production Site: [https://services.sbdpr.com/](https://services.sbdpr.com/) _(internal system — authorized access only)_

GitHub: [https://github.com/Puppywill/Service-Billing-System](https://github.com/Puppywill/Service-Billing-System)

### Help Desk Ticket System

![Help Desk Ticket System](public/screenshots/admin-dashboard.png)

Professional IT Support ticket management system with authentication, role-based access, SQL Server integration, user administration, notifications, forgot password workflow, and PDF/Excel reporting with real support data.

Technologies used:

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQL Server

GitHub: [https://github.com/Puppywill/helpdesk-ticket-system](https://github.com/Puppywill/helpdesk-ticket-system)

### VentaGaming

![VentaGaming](public/proyects/venta.webp)

A desktop database project for managing customers and sales records for a gaming products company, including Excel export functionality using Visual Basic, MySQL, and XAMPP.

Technologies used:

- Visual Basic
- MySQL
- XAMPP

GitHub: [https://github.com/Puppywill/Ventagaming](https://github.com/Puppywill/Ventagaming)

### Chill's Restaurant

![Chill's Restaurant](public/proyects/Chills.webp)

A collaborative restaurant website built with ASP.NET and Microsoft SQL Server, focused on presenting a dynamic web experience backed by database-driven content.

Technologies used:

- Bootstrap
- ASP.NET
- SQL Server

GitHub: [https://github.com/Puppywill/ChillsRestaurant](https://github.com/Puppywill/ChillsRestaurant)

## Project Structure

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

## Getting Started

Install dependencies:

```bash
npm install
```

Run the project locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Author

William Rosado

- B.S. Computer Science
- IT Support Specialist
- Database Support
- Puerto Rico

GitHub: [https://github.com/Puppywill](https://github.com/Puppywill)
