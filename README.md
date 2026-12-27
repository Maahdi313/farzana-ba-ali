# Farzana Ba Ali — Portfolio Hjemmeside

Professionel portfolio-hjemmeside bygget med React, TypeScript, Vite og Tailwind CSS (samme struktur som referencesiden, klar til udgivelse på Vercel).

## Kom i gang lokalt

```bash
npm install
npm run dev
```

Åbn derefter linket i terminalen (typisk `http://localhost:5173`).

## Sådan tilføjer du projekter når Farzana sender dem

1. Læg billeder og PDF-filer i `public/projects/` (opret mappen hvis den ikke findes).
2. Åbn `src/data/projects.ts` og tilføj eller opdater projekterne i `projects`-listen:
   - Sæt `images: ['/projects/billede1.jpg', '/projects/billede2.jpg']`
   - Sæt `documents: [{ category: 'Rapport', items: [{ label: 'Download PDF', href: '/projects/rapport.pdf' }] }]`
   - Sæt `comingSoon: false`

## Sådan tilføjer du portrætbillede og LinkedIn-link

- **Portrætbillede**: Læg et billede kaldet `profile.jpg` i mappen `public/`. Hjemmesiden viser det automatisk i Hero-sektionen og i kontaktformularen.
- **LinkedIn / kontaktoplysninger**: Opdater `profile`-objektet øverst i `src/data/content.ts`.
- **CV (PDF)**: Ligger allerede klar i `public/Farzana_Ba_Ali_CV.pdf`.

## Udgivelse på Vercel

Upload mappen til GitHub og importer den på [vercel.com](https://vercel.com), eller kør `npx vercel` i mappen.
