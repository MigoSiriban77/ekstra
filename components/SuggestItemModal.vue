<script setup lang="ts">
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', value: { productLink: string; reason: string }): void
}>()

const MAX_REASON = 240

const productLink = ref('')
const reason = ref('')

const remaining = computed(() => Math.max(0, MAX_REASON - reason.value.length))
const reasonOver = computed(() => reason.value.length > MAX_REASON)
const linkValid = computed(() => {
  if (!productLink.value.trim()) return false
  try {
    const u = new URL(productLink.value.trim())
    return u.protocol === 'http:' || u.protocol === 'https:'
  } catch {
    return false
  }
})
const canSubmit = computed(() => linkValid.value && !reasonOver.value)

function reset() {
  productLink.value = ''
  reason.value = ''
}

function onSubmit() {
  if (!canSubmit.value) return
  emit('submit', {
    productLink: productLink.value.trim(),
    reason: reason.value.trim(),
  })
  reset()
}

watch(
  () => props.open,
  (isOpen) => {
    if (!isOpen) reset()
  }
)
</script>

<template>
  <BaseModal :open="open" labelled-by="suggest-item-title" @close="emit('close')">
    <form class="flex flex-col" @submit.prevent="onSubmit">
      <header class="flex items-start justify-between gap-4 px-7 pt-7">
        <h2 id="suggest-item-title" class="text-xl font-semibold text-ink">
          Suggest an Item
        </h2>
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
      </header>

      <div class="space-y-5 px-7 py-6">
        <FormField label="Product Link" required>
          <div class="flex overflow-hidden rounded-xl border border-surface-border bg-white focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
            <span class="grid place-items-center border-r border-surface-border bg-surface-subtle px-3 text-xs font-semibold text-ink-faint">
              URL
            </span>
            <input
              v-model="productLink"
              type="url"
              required
              placeholder="https://example.com/item"
              class="block w-full bg-transparent px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </div>
        </FormField>

        <FormField label="Why this item?">
          <textarea
            v-model="reason"
            rows="4"
            :maxlength="MAX_REASON + 50"
            placeholder="Tell us why this item would be a good fit for the catalog."
            class="block w-full resize-none rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
          <p
            class="mt-1.5 text-right text-xs"
            :class="reasonOver ? 'text-rose-600' : 'text-ink-faint'"
          >
            (Optional, max {{ MAX_REASON }} characters — {{ remaining }} left)
          </p>
        </FormField>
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
          type="submit"
          :disabled="!canSubmit"
          class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint disabled:shadow-none"
        >
          Submit
        </button>
      </footer>
    </form>
  </BaseModal>
</template>
