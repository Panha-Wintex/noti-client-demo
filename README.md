# SMS Global Front-End Client

A **Nuxt 3** (Vue 3) single-page application for the SMS Global platform.  
The project delivers the customer-facing web interface used to manage invoices, view account statistics, upload payment slips, and perform day-to-day operations.

---

## ✨ Features

• **Nuxt 3 + Vue 3** with the latest Composition-API syntax (`<script setup>`).  
• **Client-Side Rendering (CSR)** ‑ SSR disabled for optimal static hosting.  
• **Pinia** for state management.  
• **Element Plus** UI library + **Tailwind CSS** utility classes.  
• **i18n** – English & Thai translations with automatic browser-language detection.  
• **ApexCharts** integration for analytics dashboards.  
• **Auto-Animate** (FormKit) for smooth UI transitions.

---

## 📂 Project structure (high-level)

```
├── components/         # Re-usable UI components
├── composables/        # Re-usable composition functions (API calls, helpers)
├── pages/              # Nuxt page routes
├── services/           # API service wrappers (Axios)
├── stores/             # Pinia stores
├── assets/             # Static assets & Tailwind styles
├── nuxt.config.ts      # Nuxt configuration
```

---

## ⚙️ Requirements

• **Node.js ≥18**  
• **npm ≥9** (or **yarn** / **pnpm**)

---

## 🚀 Getting started

1. **Clone the repository**

```bash
$ git clone https://github.com/<your-org>/sms-global-frontend-client.git
$ cd sms-global-frontend-client
```

2. **Install dependencies**

```bash
# npm
npm install

# yarn
yarn install
```

3. **Environment variables**  
   Create a `.env` or export the following variables (values below are examples):

```bash
NUXT_PUBLIC_API_URL=https://api.example.com
```

4. **Run the development server** (port **3001** by default)

```bash
npm run dev
# -> http://localhost:3001
```

---

## 🏗️ Production build

```bash
# Generate .output directory
npm run build

# Preview locally (port 3000)
npm run preview
```

### Using Docker

```bash
# Build image
docker build -t sms-global-client .

# Run container
docker run -p 3000:3000 --env-file .env sms-global-client
```

The container exposes **port 3000** and serves the built application.

---

## 📜 Scripts

| Script             | Purpose                             |
| ------------------ | ----------------------------------- |
| `npm run dev`      | Dev server (port 3001)              |
| `npm run build`    | Production build (in `.output/`)    |
| `npm run preview`  | Preview production build locally    |
| `npm run generate` | Generate static site if SSR enabled |

---

## 🔧 Technologies & Libraries

• Nuxt 3 `^3.16`  
• Vue 3  
• Tailwind CSS  
• Element Plus  
• Pinia  
• Axios  
• Nuxt i18n  
• ApexCharts

---

## 🤝 Contributing

1. Fork the repo & create a feature branch.
2. Commit with [Conventional Commits](https://www.conventionalcommits.org/).
3. Submit a pull request.

---

## 📝 License

This project is licensed under the **© 2024 SMS Global**.
