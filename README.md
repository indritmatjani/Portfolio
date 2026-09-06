# 💼 Portfolio — Indrit Matjani

Portfolio personale realizzato come single-page application con **React 19** e **Vite**.

## ✨ Cosa contiene

Una pagina unica con barra laterale e sezioni dedicate:

- **About** — presentazione personale
- **Skills** — competenze tecniche
- **Experience** — esperienze lavorative
- **Education** — formazione
- **Progetti** — progetti realizzati
- **Awards** — riconoscimenti
- **Interests** — interessi

Tutti i contenuti sono centralizzati in `src/data/resumeData.js`: per aggiornare il portfolio basta modificare quel file, senza toccare i componenti.

## 🛠️ Stack

- React 19
- Vite (dev server con HMR + build)
- CSS

## 🚀 Avvio locale

```bash
npm install
npm run dev
```

L'app parte su `http://localhost:5173`.

## 📦 Build di produzione

```bash
npm run build
npm run preview
```

## 📂 Struttura

```
src/
  components/   About · Skills · Experience · Education · Progetti · Awards · Interests · Sidebar
  data/         resumeData.js — tutti i contenuti del portfolio
  App.jsx       composizione della pagina
  main.jsx      entry point
```
