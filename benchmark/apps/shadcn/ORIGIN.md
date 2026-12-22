# Where the code in this folder comes from

shadcn/ui is not installed as a package: its installer copies the code of each component into the project. To
measure it as its users receive it, this folder keeps what the installer generates, unmodified.

Generated on 2026-12-22 with `shadcn` 4.24.1 and its factory configuration:

```bash
npx shadcn@4.24.1 init --template vite --base base --preset nova --name pantalla --no-monorepo --yes
npx shadcn@4.24.1 add button input label select popover calendar table alert-dialog field --yes
```

| File | Origin |
|---|---|
| `components/ui/*.tsx` | Verbatim copy of what is generated in `src/components/ui/` |
| `lib/utils.ts` | Verbatim copy of `src/lib/utils.ts` |
| `index.css` | Verbatim copy of `src/index.css` (`neutral` theme, Geist font) |
| `components.json` | Verbatim copy: `base-nova` style, lucide icons |
| `App.tsx`, `client.tsx`, `server.tsx`, `app.css` | Written for the benchmark: the screen, built with those components |

The shadcn/ui code belongs to its authors and is distributed under the MIT license (https://github.com/shadcn-ui/ui).

To regenerate it with a new version, repeat the two commands in an empty folder and copy the same files. If they
change, note the version and the date here.
