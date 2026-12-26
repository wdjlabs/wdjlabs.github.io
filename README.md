# WDJ Labs — Personal Tech Hub & Digital Studio

Flagship personal website, interactive Web App Hub, and Digital Creative Corner of **Janith Anuradha**, engineered for zero-backend static deployment at **https://wdjlabs.github.io/**.

## Architecture & Easy Maintenance

No build step is required. Edit any data file directly and push to `main`:

- **`data/config.js`** — Update your contact email, GitHub/Pexels links, or paste your **WDJ_Vlogs** YouTube & TikTok URLs.
- **`data/projects.js`** — Add, edit, hide (`visible: false`), or promote (`featured: true`) web apps with complete English and Sinhala metadata.
- **`data/creative.js`** — Manage active Creative Corner channels (`visible: true/false`, `featured: true/false`, platform URLs).
- **`data/i18n.js`** — Full English (`en`) and Sinhala (`si`) UI dictionary.
- **`assets/profile.jpg`** — Personal portrait photo displayed in the Hero glass card (with automatic `WDJ` monogram fallback).

## Local Preview

Because the site uses native ES Modules, serve it with any static local server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.
