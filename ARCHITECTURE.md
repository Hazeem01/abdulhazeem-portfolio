# Hazeem consultancy site

The previous React 18 app had one portfolio page and a catch-all route. It already used Vite, TypeScript, Tailwind, Radix, EmailJS, Calendly and GA4. This update keeps those integrations, the working project records and the original portrait. The application now uses strict TypeScript.

## Pages and navigation

The shared shell in src/App.tsx provides the header, keyboard skip link, footer, analytics and consultation prompt. The contact page has its own booking prompt. The ten public routes are /, /services, /ai-automation, /work, /work/pendpay, /work/parcsal, /work/bunitas, /work/workforcejourney, /about and /contact. Homepage anchors #home, #services, #about, #projects and #contact remain valid.

The site uses document links between routes. Each visit loads one set of metadata and one GA configuration. React Router selects the body. Vite writes HTML files with static head tags from src/data/metadata.ts and shares the compiled React bundle across pages. Page bodies render client-side. Vercel clean URLs serve the HTML files without extensions. When adding a route, update the router, metadata and sitemap together.

## Presentation and content

src/index.css defines the charcoal and warm paper palette, typography, grid, responsive thresholds, focus styles and reduced-motion behaviour. The main layout is capped at 1280 pixels. Navigation collapses below 840 pixels. The portrait and hero copy stack at 740 pixels. Inter and a system serif handle headlines. Accent colours come from the original portrait.

Shared components handle the wordmark, portrait, page introductions and booking links. src/data/home.ts holds service definitions, FAQs, process and contact destinations. The portfolio index and individual case study routes use src/data/work.ts. Keep the original seven records in src/data/projects.json as an archive. The Vite build copies only approved files from public into dist. Update publicAssets in vite.config.ts when adding approved imagery.

The four projects were deployed and piloted as professional team engagements. Describe contributions without implying sole responsibility. Use approved screenshots for Parcsal and the three permanently redacted WebP copies for PendPay. Keep original financial captures outside the repository. ProjectVisual uses labelled concept diagrams for Bunitas and WorkforceJourney. The WorkforceJourney pilot used sample records. The workflow examples on the AI automation page illustrate proposed services.

The Parcsal case study uses the verified implementation brief and public sender, shipment search and tracking screens from parcsal.com. No authenticated data is required. The source portrait is 267 by 400 pixels. Retain the same crop focal point when supplying a higher resolution original.

## Local checks and deployment

Use npm run dev for development. Run node_modules/.bin/tsc -p tsconfig.app.json --noEmit and repeat for tsconfig.node.json. Then run npm run lint, npm run build and npm run preview. Deployment uses the existing Vite build and dist output. Check direct URLs on a Vercel preview before production.

The public environment names are in .env.example. Configure only public values in VITE_ variables. Booking, LinkedIn and GitHub have existing defaults. EmailJS receives user_name, user_email, subject, message and timestamp plus company and project_type. The company is included in the message and project type supplies the subject, preserving compatibility with the existing template. The generate_lead event fires only on a successful response. Verify inbox delivery and booking availability with an approved test before launch.
