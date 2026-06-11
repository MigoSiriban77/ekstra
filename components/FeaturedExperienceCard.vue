<script setup lang="ts"></script>

<template>
  <section
    class="relative overflow-hidden rounded-card border border-surface-border/60 bg-ink shadow-card"
  >
    <div
      class="absolute inset-0 bg-gradient-to-br from-brand-700/80 via-ink/60 to-ink"
      aria-hidden="true"
    />
    <svg
      class="absolute inset-0 h-full w-full opacity-40"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 600 240"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="court" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#18a3ec" />
          <stop offset="1" stop-color="#006190" />
        </linearGradient>
      </defs>
      <rect width="600" height="240" fill="url(#court)" />
      <g stroke="#bae6fd" stroke-opacity="0.4" stroke-width="1.5" fill="none">
        <rect x="60" y="40" width="480" height="160" rx="2" />
        <line x1="300" y1="40" x2="300" y2="200" />
        <line x1="60" y1="120" x2="540" y2="120" />
        <rect x="60" y="80" width="120" height="80" rx="1" />
        <rect x="420" y="80" width="120" height="80" rx="1" />
      </g>
    </svg>

    <div class="relative flex h-full flex-col justify-between p-6 lg:p-8">
      <div class="flex items-center gap-2">
        <span
          class="inline-flex items-center gap-1.5 rounded-pill bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur"
        >
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Featured Event
        </span>
        <span
          class="rounded-pill bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur"
        >
          Sponsored
        </span>
      </div>

      <div class="mt-12 lg:mt-16">
        <h3 class="text-[40px] font-bold leading-none text-white">
          [KIN] Padel #20
        </h3>
        <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
          <span class="inline-flex items-center gap-1.5">
            <AppIcon name="calendar" class="h-4 w-4" />
            Oct 16
          </span>
          <span class="inline-flex items-center gap-1.5">
            <AppIcon name="map-pin" class="h-4 w-4" />
            Studio B
          </span>
          <span class="inline-flex items-center gap-1.5">
            <AppIcon name="lightning" class="h-4 w-4" />
            +500 XP
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
