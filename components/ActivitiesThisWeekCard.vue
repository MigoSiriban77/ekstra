<script setup lang="ts">
type Status = 'confirmed' | 'rsvp' | 'shop'

type Activity = {
  day: string
  month: string
  title: string
  time: string
  location: string
  status: Status
}

const activities: Activity[] = [
  {
    day: '14',
    month: 'Oct',
    title: 'Collaborative UX Brainstorming',
    time: '10:00 AM – 11:30 AM',
    location: 'Studio B',
    status: 'confirmed',
  },
  {
    day: '15',
    month: 'Oct',
    title: 'High-Impact Coding Best Practices',
    time: '02:00 PM – 04:00 PM',
    location: 'Main Hall',
    status: 'rsvp',
  },
  {
    day: '17',
    month: 'Oct',
    title: 'Evening Mixer & Networking',
    time: '06:00 PM – 08:30 PM',
    location: 'Rooftop Lounge',
    status: 'shop',
  },
]

const statusLabel: Record<Status, string> = {
  confirmed: 'Confirmed',
  rsvp: 'RSVP Now',
  shop: 'Shop Now',
}

const statusClass: Record<Status, string> = {
  confirmed:
    'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200/60',
  rsvp: 'bg-brand-400 text-white hover:bg-brand-500',
  shop: 'bg-ink/90 text-white hover:bg-ink',
}
</script>

<template>
  <section class="card p-7">
    <header class="flex items-center justify-between">
      <h2 class="text-lg font-semibold text-ink">Activities This Week</h2>
      <a
        href="#"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-brand-500 hover:text-brand-700"
      >
        <AppIcon name="calendar" class="h-4 w-4" />
        View Calendar
      </a>
    </header>

    <ul class="mt-5 space-y-3">
      <li
        v-for="(item, i) in activities"
        :key="i"
        class="flex items-center gap-5 rounded-2xl border border-surface-border/60 bg-surface-subtle/40 px-4 py-4"
      >
        <div
          class="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700"
        >
          <p class="text-[10px] font-semibold uppercase tracking-wider">
            {{ item.month }}
          </p>
          <p class="-mt-1 text-xl font-bold leading-none">{{ item.day }}</p>
        </div>

        <div class="min-w-0 flex-1">
          <h3 class="text-[15px] font-semibold text-ink">{{ item.title }}</h3>
          <div class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-subtle">
            <span>{{ item.time }}</span>
            <span class="inline-flex items-center gap-1">
              <AppIcon name="map-pin" class="h-3 w-3" />
              {{ item.location }}
            </span>
          </div>
        </div>

        <button
          type="button"
          :class="[
            'shrink-0 rounded-pill px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] transition-colors',
            statusClass[item.status],
          ]"
          :disabled="item.status === 'confirmed'"
        >
          {{ statusLabel[item.status] }}
        </button>
      </li>
    </ul>
  </section>
</template>
