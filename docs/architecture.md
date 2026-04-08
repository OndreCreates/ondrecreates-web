# Architektura projektu OndreCreates

## Přehled

Projekt je rozdělen na dvě samostatné části — **frontend** a **backend** — propojené přes REST API (v budoucnu).

```
root/
├── frontend/    → Next.js aplikace (App Router)
├── backend/     → Node.js API (zatím nepřipraveno)
└── docs/        → projektová dokumentace
```

## Frontend

**Technologie:**
- Next.js 15 s App Routerem
- React 19
- JavaScript (ES2022+, bez TypeScriptu)
- Tailwind CSS 4
- ESLint 9 (flat config)

**Struktura `src/`:**

```
src/
├── app/          → Next.js App Router (layout, page, not-found, globals.css)
├── assets/       → statické soubory (ikony, obrázky, fonty)
├── components/   → sdílené UI komponenty (ui/, common/, layout/)
├── features/     → feature-based moduly (home, about, projects, contact)
├── hooks/        → custom React hooks
├── lib/          → konfigurace externích knihoven
├── styles/       → globální styly nad rámec globals.css
└── utils/        → čisté pomocné funkce
```

**Klíčové rozhodnutí:**

- `components/` obsahuje **sdílené** a **obecné** komponenty (Button, Navbar, Container...)
- `features/` obsahuje **sekce a logiku** specifickou pro danou část webu (HeroSection, ProjectCard...)
- `hooks/` jsou custom hooks použitelné napříč features
- `utils/` jsou čisté funkce bez side-effectů (formatovací funkce, validace...)

## Backend

Zatím nepřipraveno. Struktura je připravena pro budoucí Node.js API.

## Path aliasy

- `@/` → `src/` (konfigurováno v `jsconfig.json`)

## Prostředí

- `.env.local` → lokální development (není commitováno)
- `.env.example` → šablona pro nastavení prostředí
