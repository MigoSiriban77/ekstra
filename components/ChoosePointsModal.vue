<script setup lang="ts">
type Bucket = { id: 'LP' | 'MP' | 'GIL'; label: string; available: number }

const props = defineProps<{
  open: boolean
  productName: string
  pointsRequired: number
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', selected: Bucket['id'][]): void
}>()

const buckets: Bucket[] = [
  { id: 'LP', label: 'LP (Life Points)', available: 4200 },
  { id: 'MP', label: 'MP (Mana Points)', available: 3100 },
  { id: 'GIL', label: 'GIL', available: 12500 },
]

const selected = ref<Bucket['id'][]>(['LP'])

function toggle(id: Bucket['id']) {
  selected.value = selected.value.includes(id)
    ? selected.value.filter((s) => s !== id)
    : [...selected.value, id]
}

const combined = computed(() =>
  buckets
    .filter((b) => selected.value.includes(b.id))
    .reduce((sum, b) => sum + b.available, 0)
)

const canSubmit = computed(() => combined.value >= props.pointsRequired)

function onSubmit() {
  if (!canSubmit.value) return
  emit('submit', selected.value)
}

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) selected.value = ['LP']
  }
)
</script>

<template>
  <BaseModal :open="open" labelled-by="choose-points-title" @close="emit('close')">
    <div class="px-7 pt-7">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2
            id="choose-points-title"
            class="text-xl font-semibold text-ink"
          >
            Choose Your Points
          </h2>
          <p class="mt-1 text-sm text-ink-subtle">
            Select which point categories you want to use for this redemption.
          </p>
        </div>
        <button
          type="button"
          class="grid h-9 w-9 place-items-center rounded-full text-ink-subtle transition-colors hover:bg-surface-muted hover:text-ink"
          aria-label="Close"
          @click="emit('close')"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M6 6l12 12" />
            <path d="M18 6L6 18" />
          </svg>
        </button>
      </div>

      <p
        v-if="productName"
        class="mt-3 inline-block rounded-pill bg-surface-subtle px-3 py-1 text-xs font-medium text-ink-subtle"
      >
        {{ productName }}
      </p>
    </div>

    <div class="px-7 py-5">
      <ul class="space-y-2.5">
        <li v-for="b in buckets" :key="b.id">
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors"
            :class="
              selected.includes(b.id)
                ? 'border-brand-400 bg-brand-50/60'
                : 'border-surface-border bg-white hover:border-brand-200'
            "
            @click="toggle(b.id)"
          >
            <span
              :class="[
                'grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors',
                selected.includes(b.id)
                  ? 'border-brand-400 bg-brand-400 text-white'
                  : 'border-surface-border bg-white',
              ]"
            >
              <AppIcon
                v-if="selected.includes(b.id)"
                name="check"
                class="h-3 w-3"
              />
            </span>
            <span class="flex-1">
              <span class="block text-sm font-semibold text-ink">
                {{ b.label }}
              </span>
              <span class="block text-xs text-ink-faint">
                {{ b.available.toLocaleString() }} available
              </span>
            </span>
          </button>
        </li>
      </ul>

      <dl
        class="mt-6 grid grid-cols-2 gap-3 rounded-xl bg-surface-subtle p-4 text-sm"
      >
        <div>
          <dt class="text-xs font-semibold uppercase tracking-[0.06em] text-ink-faint">
            Total Required
          </dt>
          <dd class="mt-1 text-lg font-bold text-ink">
            {{ pointsRequired.toLocaleString() }}
            <span class="text-xs font-semibold text-ink-faint">PTS</span>
          </dd>
        </div>
        <div class="text-right">
          <dt class="text-xs font-semibold uppercase tracking-[0.06em] text-ink-faint">
            Combined Selection
          </dt>
          <dd
            class="mt-1 text-lg font-bold"
            :class="canSubmit ? 'text-emerald-600' : 'text-rose-600'"
          >
            {{ combined.toLocaleString() }}
            <span class="text-xs font-semibold text-ink-faint">PTS</span>
          </dd>
        </div>
      </dl>
    </div>

    <footer
      class="flex items-center justify-end gap-3 border-t border-surface-border/70 bg-surface-subtle/50 px-7 py-4"
    >
      <button
        type="button"
        class="rounded-pill border border-surface-border bg-white px-5 py-2 text-sm font-semibold text-ink-subtle transition-colors hover:border-ink/30 hover:text-ink"
        @click="emit('close')"
      >
        Cancel
      </button>
      <button
        type="button"
        :disabled="!canSubmit"
        class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint disabled:shadow-none"
        @click="onSubmit"
      >
        Submit
      </button>
    </footer>
  </BaseModal>
</template>
