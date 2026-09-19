<script setup lang="ts">
import { computed, ref } from 'vue'
import { absorb, DEFAULTS, VANILLA } from '../sponge'

/** The simulator stays responsive at these sizes. The config itself accepts anything up to 2147483647. */
const MAX_DEPTH = 40
const MAX_COUNT = 5000
/** Widest half-width the slice is drawn at. Larger sponges are cropped in the picture only. */
const MAX_VIEW = 16

const presets = [
  { name: 'Vanilla', ...VANILLA },
  { name: 'Mod default', ...DEFAULTS },
  { name: 'Short reach', maxDepth: 3, maxCount: 500 },
  { name: 'Big sponge', maxDepth: 10, maxCount: 1000 },
  { name: 'Ocean drainer', maxDepth: 20, maxCount: 5000 },
]

const maxDepth = ref(DEFAULTS.maxDepth)
const maxCount = ref(DEFAULTS.maxCount)

function clamp(value: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.min(Math.max(Math.round(value), min), max) : min
}

const depth = computed(() => clamp(maxDepth.value, 1, MAX_DEPTH))
const count = computed(() => clamp(maxCount.value, 1, MAX_COUNT))

const result = computed(() => absorb(depth.value, count.value))
const vanilla = computed(() => absorb(VANILLA.maxDepth, VANILLA.maxCount).cells.length - 1)

const removed = computed(() => result.value.cells.length - 1)
const furthest = computed(() =>
  result.value.cells.reduce((max, [x, y, z]) => Math.max(max, Math.abs(x) + Math.abs(y) + Math.abs(z)), 0),
)
const limit = computed(() => {
  if (removed.value === 0) return count.value === 1 ? 'maxCount (the sponge uses the only slot)' : 'nothing to absorb'
  return result.value.hitCount ? 'maxCount' : 'maxDepth'
})

/** The horizontal layer through the sponge: y = 0. */
const slice = computed(() => {
  const inLayer = result.value.cells.filter(([, y]) => y === 0)
  const extent = inLayer.reduce((max, [x, , z]) => Math.max(max, Math.abs(x), Math.abs(z)), 0)
  const radius = Math.min(Math.max(extent + 1, 4), MAX_VIEW)
  const emptied = new Set(inLayer.map(([x, , z]) => `${x},${z}`))
  const size = radius * 2 + 1
  const tiles: { kind: 'water' | 'empty' | 'sponge'; key: string }[] = []
  for (let z = -radius; z <= radius; z++) {
    for (let x = -radius; x <= radius; x++) {
      const key = `${x},${z}`
      tiles.push({ kind: x === 0 && z === 0 ? 'sponge' : emptied.has(key) ? 'empty' : 'water', key })
    }
  }
  return { size, tiles, cropped: extent + 1 > MAX_VIEW, inLayer: inLayer.length - 1 }
})

const description = computed(
  () =>
    `A ${slice.value.size} by ${slice.value.size} top-down slice through the sponge. ` +
    `${slice.value.inLayer} water blocks in this layer are removed.`,
)

function apply(preset: { maxDepth: number; maxCount: number }) {
  maxDepth.value = preset.maxDepth
  maxCount.value = preset.maxCount
}

const activePreset = computed(
  () => presets.find((p) => p.maxDepth === depth.value && p.maxCount === count.value)?.name ?? null,
)
</script>

<template>
  <div class="cs-sim">
    <div class="cs-presets" role="group" aria-label="Presets">
      <button
        v-for="preset in presets"
        :key="preset.name"
        type="button"
        class="cs-preset"
        :class="{ active: activePreset === preset.name }"
        :aria-pressed="activePreset === preset.name"
        @click="apply(preset)"
      >
        {{ preset.name }}
      </button>
    </div>

    <div class="cs-controls">
      <label class="cs-field">
        <span class="cs-field-name"><code>maxDepth</code></span>
        <span class="cs-field-inputs">
          <input v-model.number="maxDepth" type="range" min="1" :max="MAX_DEPTH" aria-label="maxDepth slider" />
          <input v-model.number="maxDepth" type="number" min="1" :max="MAX_DEPTH" aria-label="maxDepth value" />
        </span>
      </label>
      <label class="cs-field">
        <span class="cs-field-name"><code>maxCount</code></span>
        <span class="cs-field-inputs">
          <input v-model.number="maxCount" type="range" min="1" :max="MAX_COUNT" aria-label="maxCount slider" />
          <input v-model.number="maxCount" type="number" min="1" :max="MAX_COUNT" aria-label="maxCount value" />
        </span>
      </label>
    </div>

    <div class="cs-body">
      <div class="cs-figure">
        <div
          class="cs-grid"
          role="img"
          :aria-label="description"
          :style="{ gridTemplateColumns: `repeat(${slice.size}, 1fr)` }"
        >
          <span v-for="tile in slice.tiles" :key="tile.key" class="cs-tile" :class="tile.kind" />
        </div>
        <ul class="cs-legend" aria-hidden="true">
          <li><span class="cs-swatch water" /> Water left</li>
          <li><span class="cs-swatch empty" /> Removed</li>
          <li><span class="cs-swatch sponge" /> Sponge</li>
        </ul>
        <p class="cs-note">
          Top-down slice through the sponge.
          <template v-if="slice.cropped">The search reaches further than the picture shows.</template>
        </p>
      </div>

      <dl class="cs-stats" aria-live="polite">
        <div>
          <dt>Water removed</dt>
          <dd class="cs-big">{{ removed }}</dd>
        </div>
        <div>
          <dt>Vanilla removes</dt>
          <dd>{{ vanilla }}</dd>
        </div>
        <div>
          <dt>Stopped by</dt>
          <dd>{{ limit }}</dd>
        </div>
        <div>
          <dt>Furthest block</dt>
          <dd>{{ furthest }} {{ furthest === 1 ? 'block' : 'blocks' }} away</dd>
        </div>
        <div>
          <dt>Removed in this layer</dt>
          <dd>{{ slice.inLayer }}</dd>
        </div>
      </dl>
    </div>

    <p class="cs-note">
      Sponge in open water, search run exactly as the game runs it. The sliders stop at {{ MAX_DEPTH }} and
      {{ MAX_COUNT }}; the config accepts much larger values.
    </p>
  </div>
</template>

<style scoped>
.cs-sim {
  margin: 20px 0;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.cs-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.cs-preset {
  padding: 4px 12px;
  font-size: 13px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  cursor: pointer;
  transition:
    border-color 0.2s,
    color 0.2s;
}

.cs-preset:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cs-preset.active {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.cs-controls {
  display: grid;
  gap: 10px;
  margin-bottom: 16px;
}

.cs-field {
  display: grid;
  grid-template-columns: 90px 1fr;
  align-items: center;
  gap: 12px;
}

.cs-field-inputs {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cs-field-inputs input[type='range'] {
  flex: 1;
  min-width: 0;
  accent-color: var(--vp-c-brand-1);
}

.cs-field-inputs input[type='number'] {
  width: 84px;
  padding: 3px 8px;
  font: inherit;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
}

.cs-body {
  display: grid;
  grid-template-columns: minmax(0, 340px) 1fr;
  gap: 20px;
  align-items: start;
}

.cs-grid {
  display: grid;
  gap: 1px;
  padding: 1px;
  background: var(--cs-grid-line);
  border-radius: 4px;
  aspect-ratio: 1;
}

.cs-tile {
  display: block;
  min-width: 0;
  aspect-ratio: 1;
}

.cs-tile.water,
.cs-swatch.water {
  background: var(--cs-water);
}

.cs-tile.empty,
.cs-swatch.empty {
  background: var(--cs-empty);
}

.cs-tile.sponge,
.cs-swatch.sponge {
  background: var(--cs-sponge);
  box-shadow: inset 0 0 0 2px var(--cs-sponge-edge);
}

.cs-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 10px 0 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
}

.cs-legend li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 0;
}

.cs-swatch {
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 2px;
}

.cs-note {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}

.cs-stats {
  display: grid;
  gap: 10px;
  margin: 0;
}

.cs-stats > div {
  display: flex;
  flex-direction: column;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.cs-stats dt {
  font-size: 12px;
  color: var(--vp-c-text-2);
}

.cs-stats dd {
  margin: 0;
  font-weight: 600;
}

.cs-big {
  font-size: 28px;
  line-height: 1.2;
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .cs-body {
    grid-template-columns: 1fr;
  }

  .cs-field {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
