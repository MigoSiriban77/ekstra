<script setup lang="ts">
type Kind = 'backpack' | 'watch' | 'shoes' | 'shirt' | 'cookset' | 'canteen'

defineProps<{ kind: Kind; tone: string }>()
</script>

<template>
  <div
    :class="['relative grid h-full w-full place-items-center', tone]"
    aria-hidden="true"
  >
    <svg
      v-if="kind === 'backpack'"
      viewBox="0 0 120 120"
      class="h-3/5 w-3/5 text-white drop-shadow"
    >
      <path
        d="M40 28a20 20 0 1140 0v8h6c4 0 6 3 6 7v55c0 4-3 7-7 7H35c-4 0-7-3-7-7V43c0-4 2-7 6-7h6v-8zm10 0v8h20v-8a10 10 0 00-20 0z"
        fill="currentColor"
        opacity="0.92"
      />
      <rect x="44" y="58" width="32" height="12" rx="3" fill="#0f172a" opacity="0.18" />
      <rect x="44" y="74" width="32" height="6" rx="2" fill="#0f172a" opacity="0.12" />
    </svg>

    <svg
      v-else-if="kind === 'watch'"
      viewBox="0 0 120 120"
      class="h-3/5 w-3/5 text-white drop-shadow"
    >
      <rect x="26" y="14" width="68" height="14" rx="5" fill="currentColor" opacity="0.5" />
      <rect x="26" y="92" width="68" height="14" rx="5" fill="currentColor" opacity="0.5" />
      <rect x="22" y="28" width="76" height="64" rx="14" fill="currentColor" />
      <rect x="32" y="38" width="56" height="44" rx="6" fill="#0f172a" />
      <text
        x="60"
        y="64"
        text-anchor="middle"
        font-family="Inter, sans-serif"
        font-size="18"
        font-weight="700"
        fill="#18a3ec"
      >
        10:20
      </text>
    </svg>

    <svg
      v-else-if="kind === 'shoes'"
      viewBox="0 0 140 80"
      class="h-3/5 w-4/5 text-white drop-shadow"
    >
      <path
        d="M10 50c0-6 4-10 10-10l25-4 30-22c4-3 9-3 13 0l14 10c5 3 8 8 10 14l4 12c1 4-2 8-6 8H16c-3 0-6-3-6-8z"
        fill="currentColor"
        opacity="0.95"
      />
      <path d="M20 62h100l-2 8c-1 3-4 5-7 5H29c-3 0-6-2-7-5l-2-8z" fill="#0f172a" opacity="0.3" />
      <path d="M50 30l10 12M70 22l8 14M85 16l8 12" stroke="#0f172a" stroke-opacity="0.3" stroke-width="3" stroke-linecap="round" />
    </svg>

    <svg
      v-else-if="kind === 'shirt'"
      viewBox="0 0 120 120"
      class="h-3/5 w-3/5 text-white drop-shadow"
    >
      <path
        d="M30 28l16-12c2-2 6-2 8 0 4 4 8 6 16 6s12-2 16-6c2-2 6-2 8 0l16 12-6 18-10-2v50c0 4-3 6-6 6H46c-3 0-6-2-6-6V44l-10 2-6-18z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M50 28c6 4 14 4 20 0"
        stroke="#0f172a"
        stroke-opacity="0.3"
        stroke-width="3"
        fill="none"
        stroke-linecap="round"
      />
    </svg>

    <svg
      v-else-if="kind === 'cookset'"
      viewBox="0 0 120 120"
      class="h-3/5 w-3/5 text-white drop-shadow"
    >
      <ellipse cx="60" cy="44" rx="36" ry="12" fill="currentColor" />
      <path d="M24 44v40c0 7 16 12 36 12s36-5 36-12V44" fill="currentColor" opacity="0.9" />
      <ellipse cx="60" cy="44" rx="30" ry="9" fill="#0f172a" opacity="0.25" />
      <rect x="20" y="60" width="14" height="6" rx="3" fill="#0f172a" opacity="0.4" />
      <rect x="86" y="60" width="14" height="6" rx="3" fill="#0f172a" opacity="0.4" />
    </svg>

    <svg
      v-else
      viewBox="0 0 120 120"
      class="h-3/5 w-3/5 text-white drop-shadow"
    >
      <rect x="46" y="10" width="28" height="10" rx="2" fill="currentColor" opacity="0.7" />
      <rect x="40" y="20" width="40" height="14" rx="3" fill="#0f172a" opacity="0.4" />
      <path
        d="M38 34h44c2 0 4 2 4 4v68c0 4-3 7-7 7H41c-4 0-7-3-7-7V38c0-2 2-4 4-4z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M44 64c8-4 16 4 24 0s10-4 14 0"
        stroke="#0f172a"
        stroke-opacity="0.3"
        stroke-width="3"
        fill="none"
        stroke-linecap="round"
      />
    </svg>
  </div>
</template>
