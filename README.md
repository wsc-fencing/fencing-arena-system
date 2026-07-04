# Fencing Arena System

Site vitrine pour [fencingas.com](https://fencingas.com) — infrastructure modulaire pour clubs d'escrime.

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- Framer Motion
- Express (API contact)

## Démarrage

```bash
npm install
npm run dev
```

- Frontend : http://localhost:5173
- API contact : http://localhost:3001/api/contact

## Build production

```bash
npm run build
npm start
```

## Formulaire de contact

Les soumissions sont loguées côté serveur (console). Vous pouvez brancher un service d'email (Resend, SendGrid, etc.) dans `server/index.ts`.

## Assets

Les images (`logo.png`, `arena-render.png`, `leather-texture.png`) ont été récupérées depuis le site en production.
