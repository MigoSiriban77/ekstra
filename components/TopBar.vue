<script setup lang="ts">
defineProps<{
  pageTitle?: string
  searchPlaceholder?: string
}>()

const search = ref('')
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-surface-border/70 bg-white/95 px-6 backdrop-blur lg:px-10"
  >
    <div class="flex shrink-0 items-center gap-2.5">
      <span
        v-if="pageTitle"
        class="text-[15px] font-semibold tracking-tight text-ink"
      >
        {{ pageTitle }}
      </span>
      <span
        v-else
        class="text-[15px] font-semibold tracking-tight text-ink lg:hidden"
      >
        eKstra
      </span>
    </div>

    <div class="flex-1">
      <label class="relative block max-w-md">
        <span class="sr-only">Search</span>
        <span
          class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint"
        >
          <AppIcon name="search" class="h-4 w-4" />
        </span>
        <input
          v-model="search"
          type="search"
          :placeholder="searchPlaceholder ?? 'Search experiences...'"
          class="block w-full rounded-pill border border-surface-border bg-surface-subtle py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
      </label>
    </div>

    <div class="flex shrink-0 items-center gap-3">
      <button
        type="button"
        class="relative grid h-9 w-9 place-items-center rounded-full text-ink-subtle transition-colors hover:bg-surface-muted hover:text-ink"
        aria-label="Notifications"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M6 8a6 6 0 1112 0c0 6 3 7 3 7H3s3-1 3-7z" />
          <path d="M10 21a2 2 0 004 0" />
        </svg>
        <span
          class="absolute right-1.5 top-1.5 inline-block h-2 w-2 rounded-full bg-brand-400"
          aria-hidden="true"
        />
      </button>

      <div class="flex items-center gap-2.5">
        <div
          class="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-semibold text-white"
        >
          UN
        </div>
        <span class="hidden text-sm font-medium text-ink sm:inline">
          User Name
        </span>
      </div>
    </div>
  </header>
</template>
