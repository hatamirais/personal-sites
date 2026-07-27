# Al-Blogish Portfolio (Astro + Tailwind CSS)

Welcome to the modernized version of the Al-Blogish portfolio. The project has been completely rebuilt using **Astro** for blazingly fast static site generation and **Tailwind CSS** for clean, responsive utilities—retaining the original developer-centric aesthetic and Dark Mode support.

## Getting Started

1. **Install Dependencies**
   Run the following command to grab Astro, Tailwind CSS, and other required scripts:
   ```bash
   npm install
   ```

2. **Run Local Development Server**
   Start the Astro development server (typically available at `http://localhost:4321`):
   ```bash
   npm run dev
   ```

3. **Build Static Site**
   To generate the final statically optimized files, run the build script. By default, they will be output directly to the `./dist/` directory:
   ```bash
   npm run build
   ```

## Folder Structure

- `src/pages/` - Contains our main routes: `index.astro`, `profile.astro`, `project.astro`.
- `src/layouts/` - Contains the global `Layout.astro` wrapper setup with our Tailwind base and Dark mode logic.
- `src/components/` - Site-wide atomic components like `Header.astro`, `Footer.astro`, and the `ThemeToggle.astro`.
- `src/content/blog/` - All migrated blog articles (`.md` format) using Astro's Content Collections setup.
- `public/` - Any global assets (favicon, images, etc.).

## Adding a New Blog / Walkthrough

1. Create a new `.md` file inside `src/content/blog/`.
2. Add the required frontmatter variables:
   ```yaml
   ---
   title: "My New Walkthrough"
   language: "en" 
   ---
   ```
3. Put blog images in `public/blog/` and reference them from posts with the configured GitHub Pages base path, such as `/personal-sites/blog/screenshot.png`.
4. Write your content in standard Markdown. The `blog/index.astro` page will automatically list the new post.

## Deployment

The `.github/workflows/deploy.yml` workflow builds the Astro site and publishes it to GitHub Pages when pushing to `main` or `master`. The Astro config currently uses:

```js
site: 'https://hatamirais.github.io',
base: '/personal-sites',
```

Keep `base` set to the repository name for a project page. If this becomes a user page at `https://hatamirais.github.io/`, remove the `base` option and update internal image paths accordingly.

*(The original `sources/` folder is retained locally in this repository just for reference and can be freely ignored or deleted when fully transitioned).*
