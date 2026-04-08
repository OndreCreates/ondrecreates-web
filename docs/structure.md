# Adresářová struktura projektu

```
OndreCreates/
│
├── .editorconfig              → nastavení editoru (indent, encoding, line endings)
├── .env.example               → šablona proměnných prostředí
├── .gitignore                 → ignorované soubory pro Git
├── .nvmrc                     → verze Node.js (22)
├── README.md                  → popis projektu a instrukce ke spuštění
│
├── frontend/                  → hlavní Next.js aplikace
│   ├── public/                → statické soubory servírované přímo
│   ├── src/
│   │   ├── app/               → Next.js App Router
│   │   │   ├── layout.jsx     → kořenový layout (html, body, metadata)
│   │   │   ├── page.jsx       → hlavní stránka (/)
│   │   │   ├── not-found.jsx  → 404 stránka
│   │   │   └── globals.css    → globální CSS (Tailwind direktivy)
│   │   ├── assets/
│   │   │   ├── icons/         → SVG ikony
│   │   │   ├── images/        → obrázky
│   │   │   └── fonts/         → lokální fonty
│   │   ├── components/
│   │   │   ├── ui/            → základní UI prvky (Button, Card, Badge...)
│   │   │   ├── common/        → sdílené komponenty (Logo, Navbar, Footer)
│   │   │   └── layout/        → layoutové obalové komponenty (PageWrapper, Container...)
│   │   ├── features/
│   │   │   ├── home/          → sekce a logika pro hlavní stránku
│   │   │   ├── about/         → sekce o mně
│   │   │   ├── projects/      → galerie projektů
│   │   │   └── contact/       → kontaktní formulář
│   │   ├── hooks/             → custom React hooks
│   │   ├── lib/               → konfigurace externích knihoven
│   │   ├── styles/            → doplňkové CSS soubory
│   │   └── utils/             → čisté helper funkce
│   ├── eslint.config.mjs      → ESLint flat config
│   ├── jsconfig.json          → path aliasy (@/ → src/)
│   ├── next.config.mjs        → Next.js konfigurace
│   ├── package.json           → závislosti a skripty
│   ├── postcss.config.mjs     → PostCSS (pro Tailwind CSS 4)
│   └── tailwind.config.mjs    → Tailwind CSS konfigurace
│
├── backend/                   → budoucí API (zatím nepřipraveno)
│   ├── src/
│   │   ├── config/            → konfigurace (db, env, cors...)
│   │   ├── routes/            → API route definice
│   │   ├── controllers/       → request handlery
│   │   ├── services/          → business logika
│   │   └── models/            → datové modely
│   ├── package.json           → minimální package.json
│   └── README.md              → poznámka o stavu backendu
│
└── docs/                      → projektová dokumentace
    ├── architecture.md        → popis architektury a klíčových rozhodnutí
    └── structure.md           → tento soubor — popis adresářové struktury
```
