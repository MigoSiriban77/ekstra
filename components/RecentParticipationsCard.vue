<script setup lang="ts">
type Participation = {
  icon: 'dumbbell' | 'palette' | 'book-open'
  iconBg: string
  iconColor: string
  title: string
  date: string
  points: number
}

const participations: Participation[] = [
  {
    icon: 'dumbbell',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    title: 'Morning Core HIIT',
    date: 'Completed yesterday',
    points: 250,
  },
  {
    icon: 'palette',
    iconBg: 'bg-violet-100',
    iconColor: 'text-violet-600',
    title: 'Digital Art Jam',
    date: 'Completed Oct 11',
    points: 400,
  },
  {
    icon: 'book-open',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    title: 'Library Research Sprints',
    date: 'Completed Oct 09',
    points: 400,
  },
  {
    icon: 'palette',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-600',
    title: 'Digital Art Jam',
    date: 'Completed Oct 11',
    points: 400,
  },
]
</script>

<template>
  <section class="card p-6">
    <header class="flex items-center justify-between">
      <h2 class="text-base font-semibold text-ink">Recent Participations</h2>
    </header>

    <ul class="mt-5 space-y-3">
      <li
        v-for="(item, i) in participations"
        :key="i"
        class="flex items-center gap-3 rounded-xl border border-surface-border/60 bg-surface-subtle/50 px-3 py-3"
      >
        <span
          :class="[
            'grid h-9 w-9 shrink-0 place-items-center rounded-lg',
            item.iconBg,
            item.iconColor,
          ]"
        >
          <AppIcon :name="item.icon" class="h-4 w-4" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium text-ink">{{ item.title }}</p>
          <p class="mt-0.5 text-xs text-ink-faint">{{ item.date }}</p>
        </div>
        <span class="shrink-0 text-sm font-semibold text-emerald-600">
          +{{ item.points }} XP
        </span>
      </li>
    </ul>

    <a
      href="#"
      class="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.08em] text-brand-500 hover:text-brand-700"
    >
      See Full History
      <AppIcon name="chevron-right" class="h-3 w-3" />
    </a>
  </section>
</template>
