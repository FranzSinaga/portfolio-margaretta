# Margaretta — Web Portfolio

Personal portfolio site for Margaretta Ruth Verawati Simanjuntak (Technical Writing & Quality Assurance). The site content is in Indonesian.

## Stack

- [React Router](https://reactrouter.com/) 7 (framework mode, the successor to Remix) with React 19 on [Vite](https://vitejs.dev/), deployed to [Vercel](https://vercel.com/)
- [Tailwind CSS](https://tailwindcss.com/) 4 with [shadcn/ui](https://ui.shadcn.com/) (Radix) and [Magic UI](https://magicui.design/) components
- [SWR](https://swr.vercel.app/) for fetching content from a [Payload](https://payloadcms.com/) CMS
- TypeScript, ESLint, Prettier

## Getting Started

Requirements: Node 24.x (pinned in `package.json` `engines`, also used by Vercel) and [pnpm](https://pnpm.io/). The pnpm version is pinned in `package.json` (`packageManager`), so `corepack enable` picks the right one.

```sh
pnpm install
pnpm dev
```

## Scripts

| Command          | What it does                         |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the dev server                 |
| `pnpm build`     | Build for production                 |
| `pnpm start`     | Serve the production build           |
| `pnpm lint`      | Run ESLint                           |
| `pnpm typecheck` | Generate route types, then run `tsc` |

## Content

| Page                                 | Source                                            |
| ------------------------------------ | ------------------------------------------------- |
| Home (`/`), Education (`/education`) | Hardcoded in the route files                      |
| Work Experience (`/work-experience`) | CMS collection `etta-work-experience`             |
| Courses & Exploration (`/course`)    | CMS collections `etta-course`, `etta-exploration` |
| Projects (`/projects`)               | CMS collection `etta-projects`                    |
| Socials (`/socials`)                 | Hand-built micro-blog components                  |

CMS data is fetched in the browser from `https://cms.franzsinaga.com` (set in `app/lib/const.ts`). Only entries marked `active` are shown.

## Project Structure

```
app/
  root.tsx            # Page shell: background, card layout, navigation
  routes/<page>/      # One folder per page (route.tsx + local components/types)
  components/ui/      # shadcn/ui components
  components/magicui/ # Animation components (BlurFade, etc.)
  lib/                # CMS base URL, fetcher, cn() helper
  globals.css         # Tailwind import, theme tokens and base styles (no tailwind.config.js)
  assets/             # Lottie animations and images
```

Routes come from the file system (`flatRoutes()` in `app/routes.ts`). To add a page, create `app/routes/<name>/route.tsx` and add it to the menu in `app/components/menu.tsx`.

Lottie animations must use `LottiePlayer` (`app/components/LottiePlayer.tsx`), which loads the player only in the browser. Importing `@lottiefiles/react-lottie-player` directly breaks server rendering.

## Deployment

The site deploys to Vercel through the `@vercel/react-router` preset in `react-router.config.ts`. To build and run it yourself:

```sh
pnpm build
pnpm start
```
