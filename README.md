# @amset-ui/react examples

Working apps that use [`@amset-ui/react`](https://www.npmjs.com/package/@amset-ui/react), the accessible
React component library by AMSET, and the benchmark that weighs it against other libraries:

| Folder | What it shows |
| --- | --- |
| [`gallery`](./gallery) | **24 complete screens** (dashboard, CRM, invoices, kanban, analytics, planner, AI agents, chat, checkout, files, media, forms, developer tools...) using every public component, built with Vite + React, with sample data kept in memory. |
| [`vite-react`](./vite-react) | A small Vite + React app: app shell, a validated form, an optional **sign-in kept in a zustand store** with a private page, and **component tests** with Vitest and `@amset-ui/react/testing`. |
| [`nextjs-app-router`](./nextjs-app-router) | A small shop on the Next.js App Router with **full SEO** from `@amset-ui/react/seo`: static product and blog pages, metadata, generated share pictures, JSON-LD, FAQ, `robots.txt`, `sitemap.xml`, a web manifest, and a form that posts to a Server Action. |
| [`benchmark`](./benchmark) | **The weight benchmark**: the same pieces, the same screen and a whole admin panel written with `@amset-ui/react`, react-aria-components, shadcn/ui, HeroUI, antd, MUI and Mantine, with pinned versions and the scripts that measure them. The numbers are in [`benchmark/RESULTS.md`](./benchmark/RESULTS.md). |

The library itself is not here: you install it from npm.

## Run an example

You need Node 20.19 or newer.

```bash
git clone https://github.com/AmsetAssistant/amset-ui-examples.git
cd amset-ui-examples/gallery        # or vite-react, or nextjs-app-router
npm install
npm run dev
```

Vite opens on <http://localhost:5173>, Next.js on <http://localhost:3000>.

Scripts in every app: `npm run build`, `npm run lint`, `npm run typecheck`, and `npm run theme`
to regenerate the theme after changing `amset-ui.config.js`. Also:

- `gallery`: `npm run test:e2e` opens every screen in a real browser and fails on any error
  (run `npx playwright install chromium` once before).
- `gallery`: `npm run coverage` checks that every public component of the installed `@amset-ui/react` appears on some screen, and lists any that are missing
- `vite-react`: `npm test` runs the form and sign-in tests.

## The benchmark

`benchmark` is how the figures on [amsetui.com](https://amsetui.com/calidad/) are obtained, published so that anyone
can repeat them. It measures four things: the gzip weight of asking each library for the same pieces, the same
orders screen written with five of them and opened in a real Chromium (weight, hydration, a walkthrough by role and
axe), what each one leaves in `node_modules`, and a whole admin panel (navigation, dashboard with a chart, orders,
customers, settings) written with each of the five and measured the same way.

```bash
cd amset-ui-examples/benchmark
npm ci
npx playwright install chromium
npm run measure
```

`@amset-ui/react` wins some of those tables and loses others, and all of them are in
[`RESULTS.md`](./benchmark/RESULTS.md). How each figure is measured, and what had to be adapted in each library, is
in its [README](./benchmark/README.md).

## The gallery

Every screen is a normal page you can copy: the data lives in `src/data/`, the page in
`src/pages/`. Together they use every public component of the library; the only CSS of their own
is a few theme variables and one margin (`src/index.css`). The **Theming** screen changes the brand
colour, language, density and corners of the whole gallery live, and prints the `AmsetProvider`
code for what you picked. Press `Shift` + `?` on any screen to see the keyboard shortcuts.

| | |
| --- | --- |
| **Dashboard**<br>KPIs, charts, recent activity and widgets you can rearrange.<br>![Dashboard](./gallery/screenshots/dashboard.png) | **Customers**<br>A CRM table with filters, saved views, bulk edit and a detail panel.<br>![Customers](./gallery/screenshots/customers.png) |
| **Invoices**<br>Amounts, VAT, tax IDs, invoice lines and statuses from draft to paid.<br>![Invoices](./gallery/screenshots/invoices.png) | **Board**<br>A kanban board with drag and drop, also on touch screens.<br>![Board](./gallery/screenshots/board.png) |
| **Analytics**<br>Every chart: trends, funnels, gauges, heatmaps, flows and a pivot table.<br>![Analytics](./gallery/screenshots/analytics.png) | **Calendar**<br>Month agenda, bookings, time slots and deadlines.<br>![Calendar](./gallery/screenshots/calendar.png) |
| **Team**<br>Org chart, members, roles and invitations.<br>![Team](./gallery/screenshots/team.png) | **Planner**<br>Week and year agendas, working hours, a timeline and every date picker.<br>![Planner](./gallery/screenshots/planner.png) |
| **Inbox**<br>Threads, recent searches and a notification center.<br>![Inbox](./gallery/screenshots/inbox.png) | **AI chat**<br>Messages, attachments, artifacts, approving an agent’s actions and usage.<br>![AI chat](./gallery/screenshots/ai-chat.png) |
| **Agents**<br>An AI agent at work: its plan, tool calls, sub-agents, checkpoints and prompt templates.<br>![Agents](./gallery/screenshots/agents.png) | **Settings**<br>Validated forms, tabs, a permission matrix and preferences.<br>![Settings](./gallery/screenshots/settings.png) |
| **Sign in**<br>Sign in, a sign-up in steps and password recovery.<br>![Sign in](./gallery/screenshots/auth.png) | **Checkout**<br>Address, shipping, coupon, payment and order tracking.<br>![Checkout](./gallery/screenshots/checkout.png) |
| **Product**<br>Variants, sizes, reviews, price and a photo carousel.<br>![Product](./gallery/screenshots/product.png) | **Media**<br>Images, video, audio, cropping, before and after, uploads and a media library.<br>![Media](./gallery/screenshots/media.png) |
| **Article**<br>A long read with a table of contents, reading progress, highlights, sharing and print.<br>![Article](./gallery/screenshots/article.png) | **Files**<br>A file explorer with folders, uploads, renaming, moving and downloads.<br>![Files](./gallery/screenshots/files.png) |
| **Workflow**<br>A workflow editor with a test run, and a multi-step approval.<br>![Workflow](./gallery/screenshots/workflow.png) | **Import**<br>A data import wizard that matches your columns to fields.<br>![Import](./gallery/screenshots/import.png) |
| **Form fields**<br>Every field: numbers, dates, tags, IBAN and tax IDs, signature, surveys and a query builder.<br>![Form fields](./gallery/screenshots/forms.png) | **Workspace**<br>A desktop-style workspace: menubar, docked and resizable panels, file tree, command palette and a guided tour.<br>![Workspace](./gallery/screenshots/workspace.png) |
| **Developer**<br>Diffs, stack traces, test results, JSON, an audit log and long virtual lists.<br>![Developer](./gallery/screenshots/developer.png) | **Theming**<br>Light and dark, brand colour, language, density and corners.<br>![Theming](./gallery/screenshots/theming.png) |

## Sign in with zustand (Vite)

The Vite app has a sign-in you can keep or delete. The session lives in a
[zustand](https://zustand.docs.pmnd.rs/) store saved in `sessionStorage`: it survives a reload
and ends when the tab closes. Routes marked `private` in `src/routes.ts` send visitors to the
sign-in page and bring them back afterwards. The demo account is `demo@example.com` /
`northwind`; `src/session/api.ts` is the only file to swap for your real backend.

The form is `Form` from `@amset-ui/react/form` with a zod schema: it checks the fields in the
browser, and a wrong password comes back from the server as a message on the form.

| | |
| --- | --- |
| ![Sign in with a wrong password](./vite-react/screenshots/sign-in.png) | ![Account page and user menu](./vite-react/screenshots/account.png) |

## SEO with Next.js

The Next.js app is a small shop where every page is built at build time and nothing is
hidden from search engines:

- **Metadata per page** with `pageSeo()`: title from one template, description, canonical
  address, Open Graph and the large X card.
- **Share pictures drawn in code**: `opengraph-image.tsx` next to each product and post, and
  an `icon.tsx` for the favicon and the manifest.
- **Structured data** with `<JsonLd>`: Organization and WebSite on every page, Product with
  its offer and rating, Article, BreadcrumbList and FAQPage.
- **Product and blog pages** from `generateStaticParams` with `dynamicParams = false`: an
  unknown address is a real 404.
- **`robots.txt`**, **`sitemap.xml`** built from the same data (with images), a **web
  manifest**, a permanent redirect in `next.config.ts`, and `noindex` on the back office.
- **A Server Action form** (the newsletter): the same zod schema checks the data in the browser
  and on the server; try `taken@example.com` to see an error sent back by the server.

Run `npm run build && npm start`, then open the page source of a product to see it all.

| | |
| --- | --- |
| ![Product page](./nextjs-app-router/screenshots/product.png) | ![Share picture of a product](./nextjs-app-router/screenshots/share-image.png) |

## What to look at

| What | Vite | Next.js |
| --- | --- | --- |
| Provider and language | `src/main.tsx` | `app/layout.tsx` |
| App shell and menu | `src/App.tsx` | `app/AppFrame.tsx` |
| No theme flash on load | `index.html` | `app/layout.tsx` (`INITIAL_THEME_SCRIPT`) |
| The form | `src/pages/CustomerForm.tsx` | `app/customers/CustomerForm.tsx` |
| Form with a zod schema and server errors | `src/pages/SignInPage.tsx` | `app/newsletter/` (Server Action) |
| Session and private pages | `src/session/`, `src/routes.ts`, `src/AccountButton.tsx` | |
| Library links that navigate without reloading | `src/router.ts` + `RouterProvider` | `NextRouterProvider` from `@amset-ui/react/next` |
| Your brand colour | `amset-ui.config.js` | `amset-ui.config.js` |
| Component tests | `vitest.config.ts`, `src/test-setup.ts`, `src/pages/CustomerForm.test.tsx` | |
| SEO | | `app/seo.ts`, `app/products/[slug]/page.tsx`, `app/blog/[slug]/page.tsx`, `app/faq/page.tsx`, `app/robots.ts`, `app/sitemap.ts` |
| Share pictures and icon | | `app/og.tsx`, `app/**/opengraph-image.tsx`, `app/icon.tsx` |

A few things worth knowing:

- **No stylesheet to import per component.** Each component brings its own CSS; the apps
  only import the base sheet and the generated theme (`src/index.css`, `app/globals.css`).
- **Set the locale.** Without `AmsetProvider` the library speaks Spanish (`es-ES`), its
  house language. The apps use `locale="en-US"`.
- **Light and dark.** The theme follows the operating system until someone picks one with
  the button in the top bar; the choice is remembered.
- **Next.js:** pages are Server Components. Only the shell and the form are client
  components (`'use client'`).
- **Testing:** the library imports its own CSS, so Vitest has to process the package
  (`server.deps.inline: ['@amset-ui/react']`). `installAmsetTestEnvironment()` adds what jsdom
  lacks, and `amsetWrapper('en-US')` wraps each render in the provider.
- **SEO:** `siteSeo()` sets the site defaults once and returns `pageSeo()` for each page's
  `metadata`. Structured data goes in a `<JsonLd>` element.

## Start your own app

```bash
npx -p @amset-ui/react amset-ui create my-app                  # Next.js (App Router)
npx -p @amset-ui/react amset-ui create my-app --template vite  # Vite + React
```

Then `npx amset-ui doctor` tells you if something in the project is misconfigured.

## Licence

[MIT](./LICENSE), like `@amset-ui/react` itself: copy it into your own projects as you like.
