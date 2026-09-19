<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { itemIcon, itemName } from '../sponge'

const props = withDefaults(defineProps<{ id: string; count?: number; label?: boolean }>(), {
  count: 1,
  label: false,
})

const name = computed(() => itemName(props.id))
const src = computed(() => itemIcon(props.id))

// Falls back to initials when the hosted icon fails to load.
const failed = ref(false)
watch(src, () => (failed.value = false))
const initials = computed(() =>
  name.value
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join(''),
)
</script>

<template>
  <span class="cs-item" :class="{ 'with-label': label }">
    <span class="cs-slot" :title="name" :aria-label="name" role="img">
      <img v-if="!failed" class="cs-icon pixelated" :src="src" alt="" loading="lazy" @error="failed = true" />
      <span v-else class="cs-initials">{{ initials }}</span>
      <span v-if="count > 1" class="cs-count">{{ count }}</span>
    </span>
    <span v-if="label" class="cs-label">{{ name }}</span>
  </span>
</template>

<style scoped>
.cs-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  vertical-align: middle;
}

.cs-slot {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex: none;
  background: var(--cs-slot-bg);
  border: 2px solid;
  border-color: var(--cs-slot-dark) var(--cs-slot-light) var(--cs-slot-light) var(--cs-slot-dark);
}

.cs-icon {
  width: 32px;
  height: 32px;
}

.cs-initials {
  font: 600 12px/1 var(--vp-font-family-mono);
  color: #fff;
  text-shadow: 1px 1px 0 #3f3f3f;
}

.cs-count {
  position: absolute;
  right: 1px;
  bottom: -1px;
  font: 700 11px/1 var(--vp-font-family-mono);
  color: #fff;
  text-shadow: 1px 1px 0 #3f3f3f;
  pointer-events: none;
}

.cs-label {
  font-weight: 500;
}
</style>
