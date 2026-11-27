# Portfolio - Angy Seguy

Source code of [angyseguy.com](https://angyseguy.com), my portfolio, in French and English. The page reads as a descent under the hood: from the interface you touch down to the machine itself, each project placed on the layer it works at. The page darkens on the way down.

## The descent

| Layer | Project | Stack |
| --- | --- | --- |
| Interface | **UKit**, the companion app for students in Bordeaux, built within KAE Lab | React Native, Expo, TypeScript |
| Application | **Souffleur**, a real-time shared teleprompter | TypeScript, React, Cloudflare Workers, Durable Objects |
| Runtime | **Net**, the Net puzzle in C, compiled to WebAssembly to run in the browser | C, SDL2, WebAssembly |
| System | **kit**, a single-header toolkit for C11 and C++17, and **autoclicker**, an auto-clicker for Wayland | C11, C++17 · C, Wayland, uinput |
| Hardware | **Master's in Computer Science**, parts of the Nachos teaching kernel, on a simulated MIPS processor | C++, MIPS, Nachos |

Each project comes with a visual drawn from what it does: UKit screens, Souffleur's synchronized reading screens, a playable Net puzzle, a memory arena, the uinput event log and a five-stage MIPS pipeline. The hero shows how the page itself is built: a lens follows the pointer and reveals its blueprint, with the real box sizes, font metrics and computed styles, measured live.

## Technical overview

- **Astro 7**, static output, no client framework. Interactivity lives in small TypeScript modules under `src/scripts`: the x-ray lens and its measurements, the depth rail, reveals on scroll, and the Net puzzle split into model and view.
- **Typed content**: `src/model` describes projects and layers, `src/i18n` holds the French and English copy, both checked by `astro check`.
- **Progressive enhancement**: the HTML carries the whole content on its own and reads cleanly in a text browser such as Links. UI that only makes sense with scripts is marked `data-enhance` and set up by `src/scripts/enhance.ts`; the x-ray copy of the hero is cloned from the surface at runtime.
- **Appearance**: follows the system by default, or light or dark as chosen in the header, remembered per visitor and applied before the first paint. Colors are tokens resolved with `light-dark()`.
- **Fonts**: Inter and Geist Mono, self-hosted through the Astro Fonts API.

## Development

Requires Node.js 22.23.4 or later (`.node-version` pins 24).

```sh
npm install
npm run dev     # local server
npm run check   # types and content
npm run build   # static site in dist/
```

`SITE_URL` sets the origin used for canonical, alternate and Open Graph URLs; it defaults to `https://angyseguy.com`.

## Deployment

Cloudflare Pages builds `main` on every push. Other branches get a preview at `<branch>.angyseguy-com.pages.dev`.

## Contact

* **Email:** angy.seguy@gmail.com
* **GitHub:** [Illumye](https://github.com/Illumye) | [KAE-Lab](https://github.com/KAE-Lab)
* **LinkedIn:** [Angy Seguy](https://linkedin.com/in/angy-seguy-2573042b2)
