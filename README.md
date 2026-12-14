# pushinl.github.io

Personal academic & engineering homepage for **Zixuan Liu (刘子瑄)** — built with **Astro**, **Tailwind CSS v4**, **TypeScript**, **MDX + KaTeX**, and **GitHub Actions** for zero-config GitHub Pages deployment.

## Architecture Highlights

- **Astro Static Site + ClientRouter (View Transitions)**: Near-zero client JavaScript with instant page transitions across Home, Notes, and Web CV.
- **Tailwind CSS v4 (`@tailwindcss/vite`)**: CSS-first design tokens (`@theme`) with warm archival light mode & deep obsidian dark mode (zero-FOUC inline theme script).
- **Zero-Hydration Bilingual Toggle (EN / 中文)**: Instant switching persisted in `localStorage` (shortcut: `L` for language, `T` for theme).
- **Notes / Blog Collection (`src/content/notes/`)**: Type-safe Astro Content Layer with Markdown/MDX, **KaTeX math rendering**, **Shiki dual-theme syntax highlighting**, tag filtering, and RSS (`/rss.xml`).
- **Privacy-Masked Web CV**: Phone number omitted; accessible online at `/cv`.
- **Interview Notes Tab (`/interviews`)**: Bilingual Q&A knowledge base covering AI Search and Pretrain Data fundamentals.

## Local Development

```bash
npm install
npm run dev
```

## Updating Content

- **Profile, Experience, Projects, Honors**: Edit [`src/data/profile.ts`](src/data/profile.ts).
- **Interview Notes (AI Search & Pretrain Data)**: Edit [`src/data/interviews.ts`](src/data/interviews.ts).
- **Add a Note / Blog Post**: Create a new `.md` or `.mdx` file inside [`src/content/notes/`](src/content/notes/).
- **Add a Photo Avatar**: Place `public/avatar.jpg` and replace the `ZL` monogram block in [`src/pages/index.astro`](src/pages/index.astro).

## Deploy to GitHub Pages (`https://pushinl.github.io`)

1. Create a public GitHub repository named `pushinl.github.io` under `@pushinl`.
2. Push this directory to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "feat: initial personal homepage"
   git branch -M main
   git remote add origin git@github.com:pushinl/pushinl.github.io.git
   git push -u origin main
   ```
3. In GitHub repository **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` automatically runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and publishes to `https://pushinl.github.io`.
