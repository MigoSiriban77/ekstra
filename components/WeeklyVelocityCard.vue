<script setup lang="ts"></script>

<template>
  <section class="card flex h-full flex-col justify-between p-6">
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-sm font-semibold text-ink">Weekly Velocity</p>
        <p class="mt-1 text-xs leading-snug text-ink-subtle">
          Your participation is up 24% compared to last month.
        </p>
      </div>
      <span
        class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-500"
      >
        <AppIcon name="trending-up" class="h-4 w-4" />
      </span>
    </div>

    <div class="mt-6">
      <p class="text-[36px] font-bold leading-none text-ink">2,450</p>
      <p class="mt-2 text-xs font-medium uppercase tracking-[0.08em] text-ink-faint">
        XP This Week
      </p>
    </div>

    <div class="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
      <div
        class="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-700"
        style="width: 72%"
      />
    </div>
  </section>
</template>
