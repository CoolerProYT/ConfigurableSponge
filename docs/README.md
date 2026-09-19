# Configurable Sponge wiki

VitePress site for the mod. It is static: the mod has no items, recipes or datapack data, so there is nothing to sync from the mod before building.

```bash
cd docs
npm install
npm run dev       # serves http://localhost:5173/ConfigurableSponge/
npm run build     # builds to .vitepress/dist
npm run preview
```

Pushes to the repository's default branch that touch `docs/` publish the site through `.github/workflows/docs.yml`. Run the workflow by hand from the Actions tab to publish any other branch. One-time setup: repository **Settings > Pages > Source: GitHub Actions**.

The workflow builds with `DOCS_BASE=/`, for a site served from the root of a custom domain. For `https://<user>.github.io/ConfigurableSponge/`, remove the `env` block from the build step. Locally, `DOCS_BASE=/ npm run dev` serves without the prefix.

## When the mod changes

- The defaults, the allowed range and the config path are written out in `guide/configuration.md`, `guide/getting-started.md` and `faq.md`. Update all three if `ModCommonConfig` changes.
- The simulator (`.vitepress/theme/components/SpongeSimulator.vue`) runs `absorb()` in `.vitepress/theme/sponge.ts`, a copy of vanilla's `BlockPos.breadthFirstTraversal` as `SpongeBlock` uses it. `VANILLA` and `DEFAULTS` in that file hold vanilla's numbers and the config defaults.
- Supported versions are listed in `guide/getting-started.md`.

## Item icons

`<ItemSlot id="minecraft:sponge" label />` draws one slot. Vanilla icons load from the hosted renders at `https://storage.googleapis.com/coolerpromc/textures/`; Mojang's textures are not bundled. An icon that fails to load falls back to initials.
