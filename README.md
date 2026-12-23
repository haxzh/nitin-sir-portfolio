# Dr. Nittin K.A. — Executive Portfolio

A premium editorial personal-brand website for Dr. Nittin K.A., Cofounder & CEO of ONEX Group.

## Design direction
A distinct executive-journal layout: immersive portrait hero, oversized editorial typography, restrained champagne-gold accents, asymmetrical business showcases, global presence visualisation, and dedicated venture, project, education, hospitality, impact and recognition stories.

## Stack
- React + Vite
- Framer Motion
- Lucide React
- Custom responsive CSS

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

The static production site is generated in `dist/`. Upload the **contents** of `dist/` to the domain's cPanel `public_html` directory. The `public/.htaccess` file is copied into the build output.

## Content and media
Content records are maintained in `src/data/portfolioData.js`. The main portrait points to the portrait URL used by the official website. Supporting property, hospitality and classroom images currently use illustrative editorial photography and should be replaced with approved ONEX media before the final public launch. Do not treat the illustrative images as photographs of actual ONEX assets.

## Contact form
The contact form opens the visitor's email application with a prepared enquiry. It does not submit directly to a website server. Configure a trusted form service or backend if direct submission is required.

## GoDaddy cPanel
1. Run `npm install` and `npm run build`.
2. Open the generated `dist` directory.
3. Upload the contents of `dist` to the target domain's `public_html`.
4. Confirm that `.htaccess` is present in `public_html`.
5. Enable SSL and test on desktop and mobile.
