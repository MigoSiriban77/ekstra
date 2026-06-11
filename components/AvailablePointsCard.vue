<script setup lang="ts"></script>

<template>
  <section class="card p-6">
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
          Available Points
        </p>
        <p class="mt-2 text-[44px] font-bold leading-none tracking-tight text-ink">
          12,450
        </p>
      </div>
      <div
        class="grid h-12 w-12 place-items-center rounded-full bg-brand-400 text-white shadow-[0_4px_12px_rgba(24,163,236,0.35)]"
      >
        <AppIcon name="lightning" class="h-5 w-5" />
      </div>
    </div>

    <div class="mt-6 flex items-center gap-1.5 text-sm">
      <span
        class="inline-grid h-4 w-4 place-items-center rounded-full bg-emerald-100 text-emerald-700"
      >
        <AppIcon name="arrow-up-right" class="h-2.5 w-2.5" />
      </span>
      <span class="font-medium text-emerald-600">+12%</span>
      <span class="text-ink-subtle">from last month</span>
    </div>
  </section>
</template>
