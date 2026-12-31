# plainfolio

Portfolio site of Muhammad Abiyyu Mufti Hanif, built with React, TypeScript and Vite.
Live at https://abiyyumufti.github.io/plainfolio/ once GitHub Pages is on.

## Edit the site

- **Text:** everything is in `src/content.ts`.
- **Pictures:** put the file in `public/images/`, then add it to a project in `src/content.ts`:
  `images: [{ src: 'images/blimp.jpg', alt: 'The blimp in flight' }]`
- **Large projects:** the `featured` list. Its order is the order on the page; `facts`, `story` and `video` are optional.
- **Links:** add `links: [{ label: 'Source code', href: 'https://...' }]` to a project.

## Run it locally

```sh
npm install
npm run dev
```

## Publish

One-time setup: in the repository, open Settings > Pages and set Source to **GitHub Actions**.
After that, every push to `master` publishes the site.
