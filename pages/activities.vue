<script setup lang="ts">
useHead({
  title: 'Activities · eKstra',
})

type Toast =
  | { kind: 'success'; title: string; message: string }
  | { kind: 'warning'; title: string; message: string }

const showCreate = ref(false)
const toast = ref<Toast | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null

function flashToast(next: Toast) {
  toast.value = next
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (toast.value = null), 4000)
}

function onSubmit(value: { title: string }) {
  showCreate.value = false
  flashToast({
    kind: 'success',
    title: 'Successful',
    message: `"${value.title || 'New Event'}" was created.`,
  })
}

function onFlake(title: string) {
  flashToast({
    kind: 'warning',
    title: 'You have Flaked!',
    message: `You have been removed from ${title}. Repeat flakes affect your reliability badge.`,
  })
}
</script>

<template>
  <div class="space-y-6">
    <section class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div class="lg:col-span-8">
        <header class="mb-3 flex items-center gap-2">
          <h2 class="text-sm font-semibold text-ink">Featured Experience</h2>
        </header>
        <FeaturedExperienceCard />
      </div>
      <div class="lg:col-span-4">
        <WeeklyVelocityCard />
      </div>
    </section>

    <AvailableActivitiesPanel
      @create="showCreate = true"
      @flake="onFlake"
    />

    <StatsFooter />

    <CreateEventModal
      :open="showCreate"
      @close="showCreate = false"
      @submit="onSubmit"
    />

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="toast"
        class="fixed bottom-6 right-6 z-40 flex max-w-sm items-start gap-3 rounded-xl border bg-white px-4 py-3 shadow-lg"
        :class="
          toast.kind === 'success'
            ? 'border-emerald-200'
            : 'border-amber-200'
        "
        role="status"
        aria-live="polite"
      >
        <span
          v-if="toast.kind === 'success'"
          class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600"
        >
          <AppIcon name="check" class="h-4 w-4" />
        </span>
        <span
          v-else
          class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-600"
        >
          <AppIcon name="alert-triangle" class="h-4 w-4" />
        </span>
        <div class="text-sm">
          <p class="font-semibold text-ink">{{ toast.title }}</p>
          <p class="text-ink-subtle">{{ toast.message }}</p>
        </div>
        <button
          type="button"
          class="-mr-1 grid h-6 w-6 shrink-0 place-items-center rounded-full text-ink-faint transition-colors hover:bg-surface-muted hover:text-ink"
          aria-label="Dismiss"
          @click="toast = null"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            class="h-3 w-3"
            aria-hidden="true"
          >
            <path d="M6 6l12 12" />
            <path d="M18 6L6 18" />
          </svg>
        </button>
      </div>
    </Transition>
  </div>
</template>
