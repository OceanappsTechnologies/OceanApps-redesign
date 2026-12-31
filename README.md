# Oceanapps Technologies Website

A multi-page static website for **Oceanapps Technologies**, presenting the company's enterprise software, industrial automation, machine vision, custom IoT hardware, education products, training programs, careers, and institutional partnerships.

<p align="center">
  <a href="[https://username.github.io/OceanApps/](https://oceanappstechnologies.github.io/OceanApps-redesign/)">
    <img src="https://img.shields.io/badge/Live%20Preview-Visit%20Website-018DFF?style=for-the-badge" alt="Live Preview">
  </a>
</p>


🚀 Live Website: [View Website]([https://username.github.io/OceanApps/](https://oceanappstechnologies.github.io/OceanApps-redesign/))
## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation and Local Setup](#installation-and-local-setup)
- [Environment Variables](#environment-variables)
- [Usage](#usage)
- [Forms and Data Handling](#forms-and-data-handling)
- [API Documentation](#api-documentation)
- [Screenshots and Demo](#screenshots-and-demo)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Project Overview

Oceanapps Technologies delivers software and hardware solutions for educational institutions and industrial organizations. This website communicates those offerings and connects visitors to:

- Edu ERP and LMS-style education products
- SkillUp training and placement preparation
- Industrial ERP and operational reporting
- Machine vision and defect inspection
- Barcode, QR, RFID, and industrial tracking
- Custom embedded hardware and IoT gateways
- Training, internships, partnerships, and career opportunities

The project is primarily a client-side corporate and product website. It does not include an application backend or database.

## Features

### Product and Solution Pages

- **Edu ERP:** Role-aware college ERP overview
- **OceanApps LMS:** Course, internship, mentor, and enrollment information
- **SkillUp:** Placement practice, coding assessments, mock tests, and leaderboard features
- **Enterprise/Industry ERP:** Production, inventory, quality, barcode tracking, reporting, and process integration
- **Machine Vision:** Industrial inspection, dimensional measurement, surface analysis, and defect detection
- **Industrial Tracking:** Material movement, labeling, verification, and traceability
- **Custom Hardware and IoT:** Embedded devices, gateways, telemetry, OTA updates, and custom electronics

### Website Interactions

- Responsive navigation with product and company dropdown menus
- Product and role-oriented homepage sections
- Carousel-style collaboration and gallery content
- Tabbed legal and partner information
- Careers department filtering
- Client-side help-center search and FAQ filtering
- Product inquiry form validation and confirmation feedback
- Career application validation and resume filename preview
- WhatsApp, email, and telephone contact links
- External links to the SkillUp and OceanApps LMS portals

### Important Behavior

The contact and career forms are browser-only demonstrations: submission is intercepted with JavaScript and no data is sent to a server. The resume field also does not upload or persist files. A backend or form service is required before these forms can send real submissions.

## Technology Stack

| Area | Technology |
| --- | --- |
| Markup | HTML5 |
| Styling | CSS3, Tailwind CSS utility classes |
| Client behavior | Vanilla JavaScript |
| Icons | Lucide and Material Symbols |
| Fonts | Google Fonts: Fraunces, Plus Jakarta Sans, JetBrains Mono |
| Build tooling | None |
| Backend | None |
| Database | None |
| Package manager | None |

The Tailwind configuration is defined in [`script.js`](./script.js). Some pages use the locally stored Tailwind browser runtime under [`others/scripts/`](./others/scripts/), while several prototype pages reference the Tailwind CDN directly.

## Project Structure

```text
OceanApps-2/
├── index.html                 # Main landing page
├── about.html                 # Company overview
├── login.html                 # Portal selection page
├── script.js                  # Tailwind configuration
├── style.css                  # Additional global styles
├── assets/                    # Images and the OceanApps logo
├── careers/
│   ├── careers.html           # Open roles and hiring process
│   └── form.html              # Client-side application form
├── lib/
│   ├── brand/                 # Brand presentation component
│   ├── footer/                # Footer wordmark styles and behavior
│   ├── header/                # Shared dropdown navigation
│   └── testimonial/           # Testimonial marquee component
├── others/
│   ├── css/                   # Locally stored generated CSS
│   ├── scripts/               # Local Tailwind browser runtime
│   └── WOFF2/                 # Bundled font files
├── Pages/
│   ├── Blog.html
│   ├── Collaborations.html
│   ├── Contact.html
│   ├── Help-Center.html
│   └── Trainings.html
├── products/
│   ├── Edu-ERP.html
│   ├── LMS.html
│   └── SkillUp.html
├── Services/
│   ├── Custom-Hardware.html
│   ├── Industrial-Tracking.html
│   ├── Machine-Vision.html
│   └── industry-erp.html
└── test/                      # Prototype and exploratory HTML pages
```

The `test/` directory contains work-in-progress or alternate layouts and is not the primary navigation surface.

## Prerequisites

- A modern browser such as Chrome, Edge, Firefox, or Safari
- A static HTTP server for local development
- Optional: Git for source control

No Node.js, package installation, database, or compilation step is required for the primary HTML/CSS/JavaScript site.

## Installation and Local Setup

Clone the repository when you have its Git URL:

```bash
git clone <repository-url>
cd OceanApps-2
```

If the project is already on your computer, open a terminal in the project directory and start a static server.

### Python

```bash
python -m http.server 8080
```

Open `http://localhost:8080/` in a browser.

### Node.js

If Node.js is already available, `npx` can run a temporary static server:

```bash
npx serve .
```

## Environment Variables

This project does not read environment variables. It has no `.env` loader, API key, database connection, build-time configuration, or server-side secret.

No `.env.example` file is required for the current static implementation.

```dotenv
# No environment variables are required.
```

Do not add secrets to HTML or JavaScript; browser-visible files are public.

## Usage

Open the root [`index.html`](./index.html) directly or serve the project through an HTTP server.

| Page | Path |
| --- | --- |
| Home | `/index.html` |
| About | `/about.html` |
| Login/portal selection | `/login.html` |
| Contact and inquiry | `/Pages/Contact.html` |
| Collaborations | `/Pages/Collaborations.html` |
| Trainings | `/Pages/Trainings.html` |
| Help Center | `/Pages/Help-Center.html` |
| Blog | `/Pages/Blog.html` |
| Careers | `/careers/careers.html` |
| Careers application | `/careers/form.html` |
| Edu ERP | `/products/Edu-ERP.html` |
| LMS | `/products/LMS.html` |
| SkillUp | `/products/SkillUp.html` |
| Enterprise/Industry ERP | `/Services/industry-erp.html` |
| Machine Vision | `/Services/Machine-Vision.html` |
| Industrial Tracking | `/Services/Industrial-Tracking.html` |
| Custom Hardware and IoT | `/Services/Custom-Hardware.html` |

Use the product dropdown in the navigation to move between service pages, or use the direct links above.

## Forms and Data Handling

### Contact Form

The contact page collects full name, email, organization, phone, role, product interest, message, and terms consent.

- HTML validation checks required fields and email format
- JavaScript intercepts submission
- A success message is shown locally
- No request is sent to an external endpoint

### Careers Application Form

The careers form collects personal and professional details, selected role, experience level, portfolio URL, and consent.

- Resume filename is displayed after file selection
- Required fields and consent are checked before success feedback
- The file is not uploaded or stored

To make either form production-ready, connect the submission handler to a verified backend endpoint or approved form provider and replace the client-only feedback with real submission handling.

## API Documentation

There are no in-repository API endpoints, backend routes, authentication endpoints, or database integrations.

All data on the site is static or handled locally in browser JavaScript. External navigation targets include:

| Service | URL | Purpose |
| --- | --- | --- |
| SkillUp | <https://skillup.oceanapps.in/login> | Portal login |
| OceanApps LMS | <https://lms.oceanapps.in/public/login.php> | LMS login |
| WhatsApp | <https://wa.me/916309445524> | Direct support |

These external services are separate applications and are not implemented or documented by this repository.

## Screenshots and Demo

Example visuals from the project assets:

![Oceanapps banner](./assets/img/hero.jpg)

![Machine vision](./assets/img/vision.jpg)

![Industrial ERP](./assets/img/ERP-c.jpg)

Additional page and feature previews are available in [`assets/`](./assets/).

### Live Website

- [Oceanapps Technologies](https://oceanapps.in)
- [SkillUp](https://skillup.oceanapps.in/login)
- [OceanApps LMS](https://lms.oceanapps.in/public/login.php)

A repository URL could not be verified from the available project files.

## Deployment

Because this is a static website, deploy the project folder to any static host that serves HTML and relative assets.

Suitable options include:

- GitHub Pages
- Netlify
- VCloud/VPS static hosting
- Apache or Nginx
- Shared web hosting

For a typical static server, ensure the repository's root directory is the web root so relative paths such as `/index.html`, `/style.css`, `/assets/`, `/Pages/`, and `/Services/` remain valid.

Example Apache or Nginx deployment process:

1. Upload the complete project directory.
2. Set the directory as the server's document root.
3. Configure HTTPS.
4. Verify `index.html` and asset paths.
5. Test navigation and external portal links.

No production build command is used. If deploying behind a CDN or reverse proxy, cache static assets such as `.css`, `.js`, images, and WOFF2 fonts.

## Contributing

Contributions should preserve the existing static-site structure and visual conventions.

1. Create a focused branch.
2. Edit the relevant HTML, CSS, or JavaScript files.
3. Keep relative paths correct between directories.
4. Test every affected page at desktop and mobile widths.
5. Verify navigation, forms, tabs, filters, dropdowns, and external links.
6. Submit a clear pull request describing the changed pages and behavior.

Do not place API keys or secrets in HTML or JavaScript. If a real form submission or backend integration is added, document its required configuration and secure the server-side implementation separately.

## License

No license file or license declaration is included in the project files. License terms are therefore not asserted by this README.

Before reuse, redistribution, or modification outside the owning organization, verify usage rights directly with Oceanapps Technologies.

## Contact

- **Organization:** Oceanapps Technologies
- **Email:** [info@oceanapps.in](mailto:info@oceanapps.in)
- **Phone:** +91 63094 45524
- **WhatsApp:** [Chat on WhatsApp](https://wa.me/916309445524)
- **Address:** 3-18A-4, Ayodhya Nagar, Revenue Ward No. 6, Kakinada, India
- **Support hours:** Monday–Friday, 10:00–18:00 IST
