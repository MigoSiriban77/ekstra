<script setup lang="ts">
const interests = ['Ran', 'Read', 'Coded', 'Created']
const activeInterest = ref('Ran')
</script>

<template>
  <section class="card flex h-full flex-col p-7">
    <header class="flex items-start gap-3">
      <span
        class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-500"
      >
        <AppIcon name="sparkles" class="h-5 w-5" />
      </span>
      <div>
        <h2 class="text-lg font-semibold leading-tight text-ink">
          Redemption Optimizer
        </h2>
        <p class="mt-1 text-sm text-ink-subtle">
          Let AI suggest the best redemptions for your points based on your
          activity.
        </p>
      </div>
    </header>

    <div class="mt-6 flex flex-wrap gap-2">
      <button
        v-for="tag in interests"
        :key="tag"
        type="button"
        :aria-pressed="activeInterest === tag"
        class="rounded-pill border px-4 py-1.5 text-sm font-medium transition-colors"
        :class="
          activeInterest === tag
            ? 'border-brand-500 bg-brand-50 text-brand-700'
            : 'border-surface-border bg-white text-ink-subtle hover:border-brand-200 hover:text-ink'
        "
        @click="activeInterest = tag"
      >
        {{ tag }}
      </button>
    </div>

    <button
      type="button"
      class="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-400 px-4 py-3.5 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(24,163,236,0.35)] transition-colors hover:bg-brand-500"
    >
      <AppIcon name="sparkles" class="h-4 w-4" />
      Get Suggestions
    </button>

    <h3 class="mt-7 text-sm font-semibold text-ink">
      Top Suggestions for {{ activeInterest }}
    </h3>

    <article
      class="mt-3 flex flex-1 flex-col rounded-2xl border border-brand-100 bg-brand-50/70 p-5"
    >
      <div class="flex items-start justify-between gap-4">
        <div class="flex items-center gap-3">
          <span
            class="grid h-9 w-9 place-items-center rounded-lg bg-white text-brand-500 shadow-sm"
          >
            <AppIcon name="gift" class="h-4 w-4" />
          </span>
          <h4 class="text-base font-semibold text-ink">
            Energy Gel Pack (3-count)
          </h4>
        </div>
        <span
          class="shrink-0 rounded-pill bg-brand-400 px-3 py-1 text-xs font-semibold text-white"
        >
          25 pts
        </span>
      </div>

      <p class="mt-3 text-sm leading-relaxed text-ink-muted">
        Fuel your long runs and intense workouts with this convenient pack of
        energy gels, designed for quick absorption and sustained energy.
      </p>
      <p class="mt-2 text-sm leading-relaxed text-ink-muted">
        Each pack contains engineering particles through electrolytes, energy
        gels and frequently retreshed to maintain stamina and support
        performance. This item provides immediate, tangible benefits during
        activity.
      </p>
    </article>
  </section>
</template>
