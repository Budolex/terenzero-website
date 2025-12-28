# TerenZero Website

Strona internetowa marki **TerenZero** (Agadom), zbudowana w oparciu o [Docusaurus 2](https://docusaurus.io/).

## Wymagania

- Node.js wersji 18.0 lub wyższej.

## Instalacja i Uruchomienie

1.  Zainstaluj zależności:
    ```bash
    npm install
    ```

2.  Uruchom serwer deweloperski (lokalnie):
    ```bash
    npm start
    ```
    Strona będzie dostępna pod adresem `http://localhost:3000`.

## Budowanie Wersji Produkcyjnej

Aby wygenerować statyczne pliki do folderu `build`:

```bash
npm run build
```

## Struktura Treści

### Strony Usług
Pliki znajdują się w `src/pages/uslugi/`:
- `wyburzenia-mechaniczne.tsx`
- `rozbiorki-selektywne.tsx`
- i inne.

Aby edytować treść, modyfikuj bezpośrednio kod JSX/HTML w tych plikach.

### Blog
Posty znajdują się w folderze `blog/`. Są to pliki Markdown (`.md`).
Format nagłówka pliku:
```markdown
---
slug: tytul-artykulu
title: Pełny Tytuł
authors: [terenzero]
tags: [tag1, tag2]
date: 2025-01-01
---
```

### Realizacje
Edytuj tablicę `CaseStudies` w pliku `src/pages/realizacje.tsx`.

## SEO i Konfiguracja

Główna konfiguracja znajduje się w `docusaurus.config.ts`.
Można tam zmienić:
- Tytuł i opis strony.
- Linki w menu nawigacyjnym.
- Dane strukturalne (JSON-LD) w sekcji `headTags`.

## 🚀 Deployment (Netlify)

This project is configured for easy deployment on **Netlify**.

1.  **Connect Repo**: Log in to Netlify and "Add new site" > "Import an existing project" > [GitHub/GitLab/Bitbucket]. Select this repository.
2.  **Build Settings**:
    *   **Build command**: `npm run build`
    *   **Publish directory**: `build`
    *   (Netlify should detect these automatically from `netlify.toml` included in the root).
3.  **Deploy**: Click "Deploy site".
4.  **Domain**: Once deployed, you can connect your domain (e.g., `terenzero.pl`) in "Domain settings".

The `netlify.toml` file ensures the correct Node version and redirect rules are applied.
