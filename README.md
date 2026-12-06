# Crown Gym — static website

This project is a multi-page static HTML, CSS and JavaScript site. `index.html` is the homepage entry point. Vite serves the existing pages and builds them without a framework migration. The responsive grid and interactions are defined locally; all photographs are loaded from `assets/images`. No Python, 3D engine, or external image CDN is required.

## Run locally with Node.js

Install Node.js **20.19+** or **22.12+**, then open a terminal in the folder containing `index.html`, `style.css`, `script.js`, and `assets`. The download may be inside a same-named wrapper folder; if your terminal is in that outer folder, enter the project folder first:

```powershell
Set-Location .\IIMB_ENDTERMPROJECT-main
```

Install the local development dependency and start the site:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`). Stop the server with **Ctrl+C**. For a production build and local preview, run `npm.cmd run build` followed by `npm.cmd run preview`; stop the preview with **Ctrl+C**. VS Code Live Server is also supported after `npm.cmd install` when the project folder containing `index.html` is opened. Do not open the HTML files directly: the clock and anatomy interactions use JavaScript modules.

On the current Windows workstation, Node is installed at `C:\Program Files\nodejs` but may not be on the VS Code terminal `PATH`. If `npm.cmd` is reported as unrecognized, invoke it by its full path, for example: `& 'C:\Program Files\nodejs\npm.cmd' run dev`.

## Interactive experiences

- **Homepage clock:** a local 24-hour clock updates every second. Its hour, minute, and second hands share a center pivot. Early Risers, Day Breakers, and Night Owls highlight suggested portions and display a short message; these are not class times or facility hours. The pointer spotlight is disabled for touch devices and users who prefer reduced motion.
- **Machines — The Infinite Gym:** full-screen scroll panels use existing local gym photographs. IntersectionObserver reveals each panel; lightweight image parallax is disabled on mobile and for users who prefer reduced motion. Native `<details>` controls expose owner-pending equipment information. Text, panels, and overlays adapt to the selected theme.
- **Programs — The Human Body Interface:** `anatomy.js` renders accessible front/back and superficial/deep 2D muscle layers. Select each region on the illustration or its named button to see editable, general movement examples. This illustrative map is not medical guidance; equipment and coaching availability are unconfirmed.
- Animations respect `prefers-reduced-motion`. All interactive code uses browser APIs; no 3D model or WebGL is used.

## Local photography mapping

The site uses only the photographs already present in `assets/images`; it does not fetch photos from external image services.

| Asset | Current use |
| --- | --- |
| `hero-gym.webp.PNG` | Homepage hero background |
| `main-gym.webp.png` | Homepage/about training-floor photo and Machines strength panel |
| `second-gym.webp.png` | Homepage gallery and Machines open-floor panel |
| `weightsinthe-gym.webp.jpg` | Homepage gallery and Machines free-weights panel |
| `weights-gym.webp.jpg` | Machines cardio panel |
| `pullup-gym.webp.jpg` | Machines pulling-strength panel |
| `deadlift-gym.webp.jpg` | Machines training-equipment panel |
| `men-gym.webp.jpg` | Machines dumbbell-training panel |
| `women-gym.webp.jpg` | Machines workout panel only; not a trainer portrait |
| `logo-gym.webp.PNG` | Header, footer, and favicon |

The training images illustrate the movement or area pictured; they do not establish the club's equipment inventory. Local Barlow Condensed font files in `assets/fonts/` are used for all typography and are distributed under the included SIL Open Font License. Only Mr. Rajveer Singh is listed as Owner & Head Trainer; his supplied biography appears on the homepage. His portrait, qualifications, experience, and specialisations remain **to be provided**.

## Content to supply before publishing

- Confirm equipment inventory, facility details, Mr. Rajveer Singh's portrait, qualifications, experience and specialisations, class offerings, trial terms, membership plans and prices.
- Confirm each supplied member story and the member's consent to publish their name and personal details, especially health information; confirm the club's exact address/map pin.
- Phone `9872519155` and Instagram `@crown_gym1313` are displayed as supplied. The intended 24-hour/7-day schedule is marked as pending owner confirmation on the site. Configure an approved enquiry endpoint before publishing; the current trial form validates input only and does not send it.