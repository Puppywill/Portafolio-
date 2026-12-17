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

![Service Billing System dashboard (demo environment — fictional data)](public/projects/sbs-dashboard.webp)

Type: Full-Stack Web Application · SQL Server / PostgreSQL

Internal web application where technicians log service hours and administrators handle billing and reporting. It runs in production as an alternative to the Microsoft Access-based billing process.

Status: Live in Production 🟢

> Screenshots come from the system's demo environment and show fictional data only. They are published with the company's authorization.

Key features:

- Dashboard with period filters and charts of hours by month, client, project, and technician
- Client and project catalog with contracts, contracted hours, and contract status alerts
- Service records with automatic hour calculation and Pending, Processed, and Cancelled statuses
- Invoicing from service records, plus manual PDF invoices with optional 11.5% IVU
- Reports filtered by date, technician, client, project, and status, exported to PDF and Excel
- Role-based access (Admin, Project Manager, Technician) enforced on the server, with two-factor authentication (2FA)
- Light and dark themes, English and Spanish interface, and a layout that adapts to phones

My role:

- Full-stack development: designed and built the original system, both the user interface and the server-side application
- Database: built the data layer for SQL Server and PostgreSQL and migrated the existing Microsoft Access data
- Quality assurance: prepared the evaluation (UAT) version, tested the workflows end to end, and checked accessibility against WCAG 2.1 AA with axe-core
- Production deployment: deployed the application to production as an internal company system
- User manual and technical documentation: wrote the original edition and its full update for version 1.1.0

The version 1.1.0 improvements, including the new interface, were integrated by another team member.

Technical challenges & decisions:

- **From Microsoft Access to a multi-user web app:** replaced the Access-based process with a web application backed by a central server database, and migrated the existing Access data.
- **One data layer, two database engines:** the data layer runs on either Microsoft SQL Server or PostgreSQL.
- **Permissions enforced on the server:** Admin, Project Manager, and Technician permissions are enforced by the server, not just hidden in the interface.
- **Hours and billing status in SQL:** hours are calculated from each record's time ranges, and SQL queries separate billed from unbilled hours.
- **Invoices and reports generated on the server:** PDF invoices and PDF/Excel report exports are generated server-side.

Technologies used:

- React
- JavaScript
- HTML
- CSS
- Node.js
- Express
- SQL Server
- PostgreSQL

Production Site: [https://services.sbdapp.online/](https://services.sbdapp.online/) _(internal system — authorized access only)_

Source code: Private Repository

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
