<script setup lang="ts">
withDefaults(
  defineProps<{
    showing: number
    total: number
    unit?: string
    pages?: (number | '…')[]
    activePage?: number
  }>(),
  {
    unit: 'items',
    pages: () => [1, 2, 3, '…', 12],
    activePage: 1,
  }
)
</script>

<template>
  <div class="flex items-center justify-between border-t border-surface-border/60 px-6 py-3 text-xs text-ink-faint">
    <span>Showing {{ showing }} of {{ total.toLocaleString() }} {{ unit }}</span>
    <div class="flex items-center gap-2">
      <button class="text-ink-subtle hover:text-ink">‹ Previous</button>
      <ol class="flex items-center gap-1">
        <li v-for="(p, i) in pages" :key="i">
          <button
            v-if="typeof p === 'number'"
            class="grid h-7 w-7 place-items-center rounded-md text-xs font-semibold"
            :class="
              p === activePage
                ? 'bg-brand-400 text-white'
                : 'text-ink-subtle hover:bg-surface-muted'
            "
          >
            {{ p }}
          </button>
          <span v-else class="px-1 text-ink-faint">{{ p }}</span>
        </li>
      </ol>
      <button class="text-ink-subtle hover:text-ink">Next ›</button>
    </div>
  </div>
</template>
