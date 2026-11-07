# Kavish Agarwal Portfolio

An Astro website for Kavish Agarwal's technology advisory and fractional architecture practice, supported by prior employment experience and independent engineering prototypes.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Build locally

```bash
npm run build
npm run preview
```

The production output is generated in `dist/` as static HTML, CSS, JavaScript, and assets.

## GitHub Pages

The repository includes `.github/workflows/deploy.yml`. Pushes to `main` build and deploy the static site with the official GitHub Pages Actions flow.

1. In repository Settings → Pages, select **GitHub Actions** as the source.
2. Push to `main` or run the workflow manually.
3. A user site is available at `https://OWNER.github.io` when the repository is named `OWNER.github.io`.
4. A project site is available at `https://OWNER.github.io/REPOSITORY` for other repository names. The workflow sets Astro’s base path automatically.

The build also works locally for a project subpath:

```bash
PUBLIC_SITE_URL=https://OWNER.github.io PUBLIC_BASE_PATH=/REPOSITORY npm run build
```

No server, database, paid service, or runtime Node.js process is required.

## Content maintenance

Most portfolio content is kept in `src/data/content.ts` so shared cards, pages, and metadata stay consistent. The public downloadable resume is `public/Kavish-Agarwal-Resume.txt`.

To add a case study, add a `CaseStudy` entry in `src/data/content.ts`; the Work index and static `/work/[slug]` route will include it automatically. To add an Engineering Lab, add a `Lab` entry; the Labs index and static `/labs/[slug]` route follow the same pattern.

Long-form Markdown/MDX can be introduced later under `src/content/` without changing the static hosting model.

## Public-safe content

Professional case studies are intentionally described at a high level. They focus on role, architecture thinking, leadership approach, and lessons while omitting confidential implementation details, customer information, and non-public operating metrics. Public Engineering Lab repositories are independent personal POCs built with synthetic data.

## Advisory content and booking

- Services, engagement steps, case-study relevance, and the optional booking link live in `src/data/advisory.ts`.
- Set `bookingUrl` to your real public HTTPS Cal.com, Calendly, or other scheduling link after connecting your calendar and configuring availability. The contact page then displays a scheduling button; until then, it offers a working email introduction.
- The primary pages are Services, Experience (the existing /work routes), Insights, About, and Contact. Existing resume, leadership, principles, and lab URLs remain available.
- Employment case studies are labeled as prior employment experience. Independent labs remain labeled as experimental prototypes.
- No enquiry data is collected on the site: the email action opens the visitor's email app with editable prompts.

## Custom domain and alternative static hosting

Purchase a domain separately before configuring DNS. No domain or booking account is provisioned by this source change.

For Cloudflare Pages, connect this GitHub repository, use `npm run build` as the build command and `dist` as the output directory. Set `PUBLIC_SITE_URL` to the public production URL (including https://) and leave `PUBLIC_BASE_PATH` empty. Set the Node version to 22. Add the purchased domain in the hosting dashboard and follow its DNS and HTTPS setup. Review current host usage terms for your business.

The existing GitHub Pages workflow still deploys to the current github.io address. If moving hosting, update or disable that workflow deliberately after verifying the new deployment, and update the production site URL for canonical and sitemap output.
