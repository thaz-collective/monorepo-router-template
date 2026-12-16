---
name: styling
description: Reference information for styling while using stylex
---

# Styling

UI is [React Aria Components](https://react-aria.adobe.com) styled with [StyleX](https://stylexjs.com).

## Tokens

Import tokens from `@repo/ui` (inside `packages/ui`, use relative `../tokens/...` paths; StyleX can't resolve the `#/` alias for token files):

- `@repo/ui/tokens/tailwind.stylex`: Tailwind's scales (`spacing`, `fontSizes`, `fontSizeLineHeights`, `shadows`, `mediaQueries`, `colors`, …), inlined from tailwind-stylex.
- `@repo/ui/tokens/shadcn.stylex`: shadcn's semantic colors (`theme.primary`, `theme.mutedForeground`, …), `radius` scale, `radiusVars`, `fonts`, and `keyframes` (`enter` / `exit` from tw-animate-css, driven by the `motion` vars, plus `accordionDown`, `accordionUp`, `spin`).
- `@repo/ui/tokens/markers.stylex`: `themeRoot`, the marker on `<html>`.

StyleX only treats an import as a tokens file when the specifier ends in `.stylex`, so keep those export names.

## Conventions

- StyleX runs in `property-specificity` mode, which rejects some shorthands: `animation`, `background`, `all`, and the compound borders (`border`, `borderTop`, `borderInlineStart`, …). Use longhands (`animationName: keyframes.spin`, `borderTopWidth`/`Style`/`Color`). Single-purpose shorthands like `padding`, `inset`, `borderWidth`, `borderColor` are fine. For the same reason, tailwind-stylex's `animations.*` (shorthand strings) can't be used. The build is set to fail rather than drop these silently.
- Components take StyleX styles through `style` (merged last); they don't accept `className`.
- Colors are `light-dark()` values, so dark mode needs no extra rules. For a dark variant of your own color, write `light-dark(a, b)`. For non-color tweaks use `stylex.when.ancestor('[data-theme="dark"]', themeRoot)`.
- Tailwind's opacity modifiers (`bg-primary/80`) are `color-mix(in oklab, <color> 80%, transparent)`. StyleX can only evaluate helpers defined in the same file, so each file declares its own small `mix()`.
- Style RAC states with literal keys on the element itself: `":is([data-hovered])"`, `":is([data-focus-visible])"`, `":is([data-placement=top])"`. Don't move these selectors into `defineConsts`: consts only work as at-rule keys (`[mediaQueries.md]`), and as pseudo keys they compile to descendant selectors.
- For parent-state styling (Tailwind's `group-*`), put `stylex.defaultMarker()` on the parent and use `stylex.when.ancestor(...)` on the child, or pass RAC render-prop booleans into `stylex.props(...)`. Call `stylex.when.*` inline as the key; assigning it to a `const` leaves a call that throws at runtime.
- Icons inside a component are sized by `base.css`: the component sets `data-icon-scope` and `"--icon-size"`. Styles on the icon itself still win.
