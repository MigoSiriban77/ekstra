<script setup lang="ts">
defineProps<{
  title: string
  crumb?: string
  description?: string
}>()
</script>

<template>
  <header class="flex flex-col gap-2">
    <nav class="text-xs font-medium text-ink-faint" aria-label="Breadcrumb">
      <NuxtLink to="/admin/events" class="hover:text-ink-subtle">Admin</NuxtLink>
      <span class="mx-1.5 text-ink-faint/60">/</span>
      <span class="text-ink-subtle">{{ crumb ?? title }}</span>
    </nav>
    <div class="flex flex-wrap items-end justify-between gap-3">
      <h1 class="text-2xl font-bold text-ink">{{ title }}</h1>
      <slot name="actions" />
    </div>
    <p v-if="description" class="max-w-2xl text-sm text-ink-subtle">
      {{ description }}
    </p>
  </header>
</template>
