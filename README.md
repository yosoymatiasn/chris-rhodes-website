# Christopher Rhodes

Astro portfolio for Christopher Rhodes, a New York City actor and musician.

## Reference

- [Current Wix site](https://www.christopherrhodes.net/)
- [Live portfolio landing page](https://www.christopherrhodes.net/on-stage)
- [Live screen portfolio](https://www.christopherrhodes.net/portfolio-collections/on-stage/on-screen-b5f55f)
- [Live stage portfolio](https://www.christopherrhodes.net/portfolio-collections/on-stage/on-screen)
- [Live résumé](https://www.christopherrhodes.net/resume-1)

The first redesign pass keeps the existing headshot and stage photos and brings over three screen stills from the live portfolio. It replaces the Wix portfolio landing step with direct Screen and Stage links, and uses the live résumé for the TV credit, theatre and training details, and representation.

## Run locally

Use Node.js 24 for local development. Astro requires Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Astro writes the production site to `dist/`.

## Update content

- Homepage and featured links in `src/pages/index.astro`.
- Portfolio credits, captions, and photo imports in `src/data/work.ts`. Photo sources are in `src/assets/`.
- Résumé credits and skills in `src/components/Resume.astro`. The TV credit is shared with the portfolio. After editing the résumé, open `/resume/` in Chromium and save it to `public/resume.pdf` using the print dialog with US Letter paper and browser headers and footers off. The résumé has a dedicated print layout.
- Representation and the Instagram URL are in `src/data/contact.ts`. The contact page is `src/pages/contact.astro`.
