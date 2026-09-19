---
layout: home

hero:
  name: Configurable Sponge
  text: A sponge as thirsty as you want it
  tagline: Change how far a sponge reaches and how much water it soaks up. Two settings, no new blocks. For Minecraft 26.1.2 on Fabric and NeoForge.
  image:
    src: https://storage.googleapis.com/coolerpromc/textures/minecraft/sponge.png
    alt: Sponge
  actions:
    - theme: brand
      text: Get started
      link: /guide/getting-started
    - theme: alt
      text: Configuration
      link: /guide/configuration

features:
  - title: Reach
    details: "`maxDepth` sets how many blocks away a sponge can pull water from. Vanilla is 6."
  - title: Capacity
    details: "`maxCount` sets how many blocks the search can cover before the sponge is full. Vanilla is 65."
  - title: Still the vanilla sponge
    details: No new items or recipes. The sponge and the wet sponge keep every other behaviour they have.
  - title: Live reload
    details: Edit the config file while the game or server is running. The next sponge uses the new numbers.
  - title: Try the numbers first
    details: The simulator runs the same search the game does, so you can see what a setting does before you commit to it.
---

<div class="vp-doc cs-home-section">

## Vanilla, and what you can change it to

<div class="cs-inline">
  <ItemSlot id="minecraft:sponge" label />
</div>

| | Reach (`maxDepth`) | Search size (`maxCount`) | Water removed in open water |
| --- | --- | --- | --- |
| Vanilla | 6 | 65 | 64 |
| Mod default | 6 | 64 | 63 |
| Big sponge | 10 | 1000 | 999 |

The search size includes the sponge's own block, so a sponge removes one block less than `maxCount`. [How the sponge works](/guide/how-it-works) explains why, and [the simulator](/guide/simulator) lets you try your own numbers.

</div>
