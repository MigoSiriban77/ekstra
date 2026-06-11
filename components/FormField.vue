<script setup lang="ts">
defineProps<{
  label: string
  required?: boolean
  hint?: string
}>()
</script>

<template>
  <label class="block">
    <span class="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-ink-subtle">
      {{ label }}
      <span v-if="required" class="text-brand-500" aria-hidden="true">*</span>
    </span>
    <slot />
    <span v-if="hint" class="mt-1 block text-xs text-ink-faint">{{ hint }}</span>
  </label>
</template>
