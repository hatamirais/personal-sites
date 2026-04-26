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
3. Write your content in standard Markdown. The `blog/index.astro` page will automatically scrape the new file and list it among the available posts!

## Deployment (Pending)

Since you asked to defer the CI/CD platform setup initially:
- Vercel: Vercel supports Astro natively with zero configuration. You just push this repository, import the Vercel project, and Vercel automatically runs `npm run build` and serves `/dist/`.
- GitHub Pages: If opting for GitHub pages, we can construct the `.github/workflows/deploy.yml` which will publish the `dist` generated output automatically when merging into `main`.

*(The original `sources/` folder is retained locally in this repository just for reference and can be freely ignored or deleted when fully transitioned).*
