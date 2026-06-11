<script setup lang="ts">
defineProps<{
  name:
    | 'home'
    | 'calendar-grid'
    | 'shopping-bag'
    | 'shield'
    | 'calendar'
    | 'check-square'
    | 'package'
    | 'inbox'
    | 'trophy'
  small?: boolean
}>()
</script>

<template>
  <svg
    v-if="name === 'home'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <path d="M3 11l9-7 9 7" />
    <path d="M5 10v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9" />
  </svg>
  <svg
    v-else-if="name === 'calendar-grid'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18" />
    <path d="M8 3v4" />
    <path d="M16 3v4" />
    <path d="M8 14h.01" />
    <path d="M12 14h.01" />
    <path d="M16 14h.01" />
  </svg>
  <svg
    v-else-if="name === 'shopping-bag'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <path d="M5 8h14l-1.2 11.1a2 2 0 01-2 1.9H8.2a2 2 0 01-2-1.9L5 8z" />
    <path d="M9 8V6a3 3 0 016 0v2" />
  </svg>
  <svg
    v-else-if="name === 'shield'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
  <svg
    v-else-if="name === 'calendar'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 9h18" />
    <path d="M8 3v4" />
    <path d="M16 3v4" />
  </svg>
  <svg
    v-else-if="name === 'check-square'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <polyline points="8 12 11 15 16 9" />
  </svg>
  <svg
    v-else-if="name === 'package'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <path d="M21 16V8a2 2 0 00-1-1.7l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.7l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
    <polyline points="3.3 7 12 12 20.7 7" />
    <path d="M12 22V12" />
  </svg>
  <svg
    v-else-if="name === 'inbox'"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <path d="M22 12h-6l-2 3h-4l-2-3H2" />
    <path d="M5.5 5h13l3.5 7v6a2 2 0 01-2 2H4a2 2 0 01-2-2v-6l3.5-7z" />
  </svg>
  <svg
    v-else
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="small ? 'h-4 w-4' : 'h-5 w-5'"
    aria-hidden="true"
  >
    <path d="M8 21h8" />
    <path d="M12 17v4" />
    <path d="M7 4h10v4a5 5 0 01-10 0V4z" />
    <path d="M17 5h2a2 2 0 010 4h-2.5" />
    <path d="M7 5H5a2 2 0 000 4h2.5" />
  </svg>
</template>
