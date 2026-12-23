# Dr. Nittin K.A. — Executive Personal Brand

A responsive React + Vite personal branding website for Dr. Nittin K.A., Cofounder & CEO of ONEX Group.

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

The production site is generated in `dist/`. Upload the **contents** of `dist/` to the domain's cPanel `public_html` folder.

## Content and images
Portfolio facts and content are centralised in `src/data/portfolioData.js`. Replace illustrative Unsplash photography with approved ONEX / Dr. Nittin K.A. media before public launch. The hero portrait currently references the portrait URL linked from the official website: `https://www.nittinka.com/images/Nitinsir.png`.

The contact form opens the visitor's email application with a prepared message. It does not deliver messages through a server. Use a trusted form endpoint or backend if direct web submissions are required.

## Hosting
The Vite build is static and does not require a Node.js process on GoDaddy cPanel. The `public/.htaccess` file is copied into `dist/` during build and provides SPA fallback and basic response headers.
