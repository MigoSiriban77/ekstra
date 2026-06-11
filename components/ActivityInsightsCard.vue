<script setup lang="ts"></script>

<template>
  <section class="card p-7">
    <header class="flex items-start justify-between gap-4">
      <div class="flex items-start gap-3">
        <span
          class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet-100 text-violet-600"
        >
          <AppIcon name="bot" class="h-5 w-5" />
        </span>
        <div>
          <h2 class="text-lg font-semibold text-ink">Activity Insights</h2>
          <p class="mt-1 text-sm text-ink-subtle">
            AI-powered info about your favorite activities.
          </p>
        </div>
      </div>
    </header>

    <div
      class="mt-5 rounded-2xl border border-surface-border/70 bg-surface-subtle/60 p-5"
    >
      <p class="text-sm leading-relaxed text-ink-muted">
        Running is an excellent way to boost your cardiovascular health,
        strengthening your heart and improving endurance, while also
        significantly enhancing your mood and reducing stress. To get started,
        consider a run-walk approach: begin with short intervals of running
        followed by periods of walking, gradually increasing your running time
        as your stamina builds. Remember to wear comfortable, supportive shoes
        and always listen to your body.
      </p>
    </div>

    <footer class="mt-5 flex items-center justify-between">
      <span
        class="inline-flex items-center gap-1.5 rounded-pill bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
      >
        Ran
      </span>
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-pill bg-brand-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500"
      >
        <AppIcon name="plus" class="h-3.5 w-3.5" />
        New Insight
      </button>
    </footer>
  </section>
</template>
