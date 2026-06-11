<script setup lang="ts"></script>

<template>
  <section class="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <div
      class="relative overflow-hidden rounded-card bg-gradient-to-br from-brand-700 via-brand-500 to-brand-400 p-5 text-white shadow-card"
    >
      <p class="text-xs font-semibold uppercase tracking-[0.08em] text-white/70">
        Weekly Velocity
      </p>
      <div class="mt-1 flex items-baseline gap-3">
        <p class="text-[30px] font-bold leading-none">2,450</p>
        <span class="text-xs font-medium text-white/80">Up 24% from last month</span>
      </div>
      <p class="mt-2 text-xs text-white/70">XP Earned</p>
    </div>

    <div class="card flex items-center justify-between p-5">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">
          Elite Badge Status
        </p>
        <p class="mt-1 text-sm font-semibold text-ink">75% to Next Milestone</p>
        <div class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-surface-muted">
          <div
            class="h-full w-3/4 rounded-full bg-gradient-to-r from-brand-400 to-emerald-400"
          />
        </div>
      </div>
    </div>

    <div class="card flex items-center justify-between p-5">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">
          Activities Joined
        </p>
        <p class="mt-1 text-[30px] font-bold leading-none text-ink">12</p>
        <p class="mt-2 text-xs text-ink-subtle">This week</p>
      </div>
      <span
        class="grid h-12 w-12 place-items-center rounded-full bg-emerald-100 text-emerald-600"
      >
        <AppIcon name="check" class="h-5 w-5" />
      </span>
    </div>
  </section>
</template>
