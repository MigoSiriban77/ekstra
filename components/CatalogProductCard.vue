<script setup lang="ts">
import type { Component } from 'vue'

type Badge = 'NEW ARRIVAL' | 'BEST SELLER' | 'LIMITED EDITION' | null

type Kind = 'backpack' | 'watch' | 'shoes' | 'shirt' | 'cookset' | 'canteen'

const props = defineProps<{
  name: string
  description: string
  points: number
  badge?: Badge
  kind: Kind
  tone: string
}>()

const emit = defineEmits<{ (e: 'redeem'): void }>()

const badgeClass: Record<Exclude<Badge, null>, string> = {
  'NEW ARRIVAL': 'bg-emerald-500 text-white',
  'BEST SELLER': 'bg-amber-500 text-white',
  'LIMITED EDITION': 'bg-ink text-white',
}
</script>

<template>
  <article class="card flex flex-col overflow-hidden">
    <div class="relative aspect-[4/3] overflow-hidden bg-surface-muted">
      <CatalogProductImage :kind="kind" :tone="tone" />
      <span
        v-if="badge"
        :class="[
          'absolute left-3 top-3 rounded-pill px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]',
          badgeClass[badge],
        ]"
      >
        {{ badge }}
      </span>
    </div>

    <div class="flex flex-1 flex-col p-5">
      <h3 class="text-[15px] font-semibold leading-tight text-ink">
        {{ name }}
      </h3>
      <p class="mt-2 text-xs leading-relaxed text-ink-subtle">
        {{ description }}
      </p>

      <div class="mt-5 flex items-end justify-between gap-3">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
            Redemption
          </p>
          <p class="mt-0.5 text-xl font-bold leading-none text-ink">
            {{ points.toLocaleString() }}
            <span class="text-xs font-semibold text-ink-faint">PTS</span>
          </p>
        </div>
        <button
          type="button"
          class="rounded-pill bg-brand-400 px-5 py-2 text-xs font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500"
          @click="emit('redeem')"
        >
          Redeem
        </button>
      </div>
    </div>
  </article>
</template>
