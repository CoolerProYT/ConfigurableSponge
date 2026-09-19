/** Hosted renders of vanilla items, one PNG per item id. Mojang's textures are not bundled here. */
const VANILLA_ICONS = 'https://storage.googleapis.com/coolerpromc/textures'

/** Readable name for an item id: `minecraft:wet_sponge` becomes `Wet Sponge`. */
export function itemName(id: string): string {
  const path = id.split(':').pop() ?? id
  return path
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function itemIcon(id: string): string {
  const [namespace, path] = id.includes(':') ? id.split(':') : ['minecraft', id]
  return `${VANILLA_ICONS}/${namespace}/${path}.png`
}

/** What vanilla hard-codes in `SpongeBlock#removeWaterBreadthFirstSearch`. The mod replaces both numbers. */
export const VANILLA = { maxDepth: 6, maxCount: 65 }

/** The config defaults. `maxCount` is one lower than vanilla's 65. */
export const DEFAULTS = { maxDepth: 6, maxCount: 64 }

/** `Direction.values()` order: down, up, north (-z), south (+z), west (-x), east (+x). */
const DIRECTIONS: [number, number, number][] = [
  [0, -1, 0],
  [0, 1, 0],
  [0, 0, -1],
  [0, 0, 1],
  [-1, 0, 0],
  [1, 0, 0],
]

const OFFSET = 1024
const SIDE = 2048

export interface Absorbed {
  /** Every position the sponge empties, the sponge's own position first, as [x, y, z] relative to it. */
  cells: [number, number, number][]
  /** True when the search stopped because it reached `maxCount`, false when it ran out of reachable water. */
  hitCount: boolean
}

/**
 * Runs vanilla's `BlockPos.breadthFirstTraversal` for a sponge sitting in open water: same queue,
 * same neighbour order, same limits. A position is checked when it leaves the queue, and the
 * sponge's own position counts towards `maxCount`, exactly as in the game.
 */
export function absorb(maxDepth: number, maxCount: number): Absorbed {
  // The search can never travel further than it has positions to spend.
  const depthLimit = Math.min(maxDepth, maxCount, OFFSET - 2)
  const visited = new Set<number>()
  const cells: [number, number, number][] = []
  // x, y, z and depth, four numbers per queued position.
  const queue: number[] = [0, 0, 0, 0]
  let head = 0
  let count = 0

  while (head < queue.length) {
    const x = queue[head++]
    const y = queue[head++]
    const z = queue[head++]
    const depth = queue[head++]
    const key = ((x + OFFSET) * SIDE + (y + OFFSET)) * SIDE + (z + OFFSET)
    if (visited.has(key)) continue
    visited.add(key)

    cells.push([x, y, z])
    if (++count >= maxCount) return { cells, hitCount: true }

    if (depth < depthLimit) {
      for (const [dx, dy, dz] of DIRECTIONS) queue.push(x + dx, y + dy, z + dz, depth + 1)
    }
  }
  return { cells, hitCount: false }
}
