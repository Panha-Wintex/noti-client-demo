# SMS2FLY Front-End (Nuxt 3)

This repository contains the Single-Page Application (SPA) for **SMS2FLY** – an SMS Marketing / OTP platform that lets users  
• create campaigns, • manage contacts, • track delivery reports and • handle payments, all from one web interface.  
The application is built with Nuxt 3, Vue 3 and TypeScript and is pre-configured for deployment on **Cloudflare Pages**.

---

## 1 Features

• Multi-language UI (English, Khmer, Thai)  
• Dashboard & usage statistics (ApexCharts)  
• Contact & blacklist management  
• Template-based message composer  
• Real-time delivery reports  
• API key generation for third-party integration  
• Tailwind-powered dark & light themes

---

## 2 Tech Stack

- Nuxt 3 (SPA mode, SSR disabled)
- Vue 3 – Composition API with `<script setup>`
- TypeScript
- Tailwind CSS + PostCSS
- Element-Plus UI library
- Pinia for state management
- @nuxtjs/i18n (vue-i18n v9)
- Axios (REST API client)
- ApexCharts / vue3-apexcharts
- Nitro preset `cloudflare-pages`

---

## 3 Getting Started

### 3.1 Prerequisites

- **Node.js ≥ 18**
- A package manager – we use **pnpm** but npm / yarn / bun work as well.

### 3.2 Environment Variables

Copy the sample file and adjust the values:

```bash
cp .env.example .env
```

```dotenv
# Base URL of the backend API (trailing slash optional)
NUXT_PUBLIC_API_URL=https://api.sms2fly.com/

# Public domain used in certain headers
NUXT_PUBLIC_DOMAIN=sms2fly.com
```
