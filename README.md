# QR Generator

A client-side QR code generator.

## Production build

Run `npm run build` to create the production site in `dist/`. Run `npm run preview` to test that build locally.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys pushes to `main`. Set the repository's Pages source to **GitHub Actions** in **Settings → Pages**. Production builds use the `/qr-generator/` base path; the local development server uses `/`.
