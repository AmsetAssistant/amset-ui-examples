# Where the code in this folder comes from

shadcn/ui is not installed as a package: its installer copies the code of each component into the project. To
measure it as its users receive it, this folder keeps what the installer generates, unmodified.

Generated on 2026-12-22 with `shadcn` 4.24.1 and its factory configuration:

```bash
npx --yes shadcn@4.24.1 init --template vite --base base --preset nova --name panel --no-monorepo --yes
npx --yes shadcn@4.24.1 add button input label select popover calendar table alert-dialog field sidebar chart tabs switch radio-group checkbox dropdown-menu sheet sonner badge avatar progress tooltip textarea card dialog --yes
```

| File | Origin |
|---|---|
| `components/ui/*.tsx` | Verbatim copy of what is generated in `src/components/ui/` (27 components: the 25 asked for, plus `separator` and `skeleton`, which `sidebar` brings along) |
| `hooks/use-mobile.ts` | Verbatim copy of `src/hooks/use-mobile.ts` (the sidebar uses it) |
| `lib/utils.ts` | Verbatim copy of `src/lib/utils.ts` |
| `index.css` | Verbatim copy of `src/index.css` (`neutral` theme, Geist font) |
| `components.json` | Verbatim copy: `base-nova` style, lucide icons |
| `App.tsx`, `Shell.tsx`, the pages and their pieces, `initials.ts`, `client.tsx`, `server.tsx`, `app.css` | Written for the benchmark: the admin panel, built with those components |

## What was touched by hand, and why

Nothing inside `components/ui/`, `hooks/`, `lib/` or `index.css`. Outside them:

- **`components/theme-provider.tsx` was deleted.** The Vite template generates it for a theme switch and this panel
  has none, so nothing imported it. The notices do not need it: the generated `sonner.tsx` reads its theme from
  `next-themes`, which answers `system` when there is no provider, and takes its colours from the variables of the
  stylesheet.
- **`app.css` darkens two colours of the light theme, only to reach AA contrast** (measured with axe on this panel):
  - `--muted-foreground`, from neutral 500 to neutral 600. The initials of the generated avatar are that colour on
    `--muted`, 4.34:1 at 12 px.
  - `--destructive`, from red 600 to red 700, as `apps/shadcn` does. The generated destructive button is red text on
    that red at 10 %: 4.0:1 on «Eliminar seleccionados», and the action of the confirmation is flagged as well.
- **Three things the generated code names in English are left out or renamed from the app**, because the components
  offer no text prop for them:
  - The cross of the dialog and of the side panel (`Close`): `showCloseButton={false}`, and Cancel closes.
  - The button that folds the sidebar (`Toggle Sidebar`): it receives an `aria-label`.
  - The region of the notices (`Notifications alt+T`) is left as sonner writes it.
- **The sidebar is a pile of `div`**, so the app wraps its menu in a `<nav>` with a name: without it the panel has no
  navigation landmark. The layout is the one of the `sidebar-16` block of the documentation, with the header above
  the sidebar and outside `<main>`.
- **`pagination` was not asked for**: the two buttons under the orders table are the ones of the data table of the
  documentation, as in `apps/shadcn`.

The shadcn/ui code belongs to its authors and is distributed under the MIT license (https://github.com/shadcn-ui/ui).

To regenerate it with a new version, repeat the two commands in an empty folder and copy the same files. If they
change, note the version and the date here.
