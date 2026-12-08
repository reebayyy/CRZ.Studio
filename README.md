# CRZ Studio local clone

Run the project with Node.js 24 or newer.

```powershell
npm start
```

Open [the local site](http://127.0.0.1:3000/). Set `PORT` before starting to use a different port. The server listens on loopback and requires no dependency installation or internet connection.

## Stack and files

The frontend uses the captured Next.js App Router production output from [CRZ Studio](https://www.crz.studio/). It runs the original React, GSAP, ScrollTrigger, Lenis, and WebGL bundles, preserving the shipped animation and navigation code. A small Node.js server serves the captured pages and handles the two local contact endpoints. The frontend files are production bundles. Editing the original React components or shader sources requires the source project.

- `snapshot/pages/` contains the public HTML pages and their React Server Component responses.
- `snapshot/assets/` contains the original public assets at paths matching their live URLs.
- `snapshot/images/` contains the captured responsive image outputs. `snapshot/manifest.json` maps requests to local files and records their checksums.
- `scripts/serve.mjs` serves the clone. `scripts/capture.mjs` refreshes the snapshot from the live site. A refresh requires internet access and may pick up upstream changes.

## Contact and outbound links

Contact submissions and call requests are saved as JSON in the ignored `data/` directory. Local submissions send no email and create no calendar event. Case-study, social, and email links retain their original destinations.

## Vercel deployment

Deploy with `vercel --prod` from the linked project. The Vercel function serves the public pages and assets. Use `npm start` to test form submissions locally. Hosted contact submissions and call requests require persistent storage and a delivery integration.

The [MIT license](LICENSE) applies to the local tooling. The captured CRZ Studio frontend and assets retain their respective rights.
