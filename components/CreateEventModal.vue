<script setup lang="ts">
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', value: EventDraft): void
}>()

type EventDraft = {
  title: string
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  attendeeLimit: number | null
  location: string
  invitees: string[]
}

const draft = reactive<EventDraft>({
  title: '',
  startDate: '',
  endDate: '',
  startTime: '',
  endTime: '',
  attendeeLimit: null,
  location: '',
  invitees: [],
})

const inviteInput = ref('')
const showSuggestions = ref(false)

type Suggestion = { name: string; email: string; initials: string }

const suggestions: Suggestion[] = [
  { name: 'Sarah Johnson', email: 'sarah.j@techsummit.org', initials: 'SJ' },
  { name: 'Samuel Miller', email: 's.miller@quantum.io', initials: 'SM' },
  { name: 'Samantha Adams', email: 's.adams@designhub.com', initials: 'SA' },
  { name: 'Alex Rivera', email: 'alex@example.com', initials: 'AR' },
  { name: 'Min Chen', email: 'm.chen@innovate.com', initials: 'MC' },
]

const filteredSuggestions = computed(() => {
  const q = inviteInput.value.trim().toLowerCase()
  if (!q) return []
  return suggestions
    .filter(
      (s) =>
        !draft.invitees.includes(s.email) &&
        (s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q))
    )
    .slice(0, 4)
})

function addInvitee(email?: string) {
  const value = (email ?? inviteInput.value).trim()
  if (!value) return
  if (!draft.invitees.includes(value)) draft.invitees.push(value)
  inviteInput.value = ''
  showSuggestions.value = false
}

function removeInvitee(email: string) {
  draft.invitees = draft.invitees.filter((e) => e !== email)
}

function reset() {
  draft.title = ''
  draft.startDate = ''
  draft.endDate = ''
  draft.startTime = ''
  draft.endTime = ''
  draft.attendeeLimit = null
  draft.location = ''
  draft.invitees = []
  inviteInput.value = ''
}

function onCancel() {
  emit('close')
}

function onSubmit() {
  emit('submit', { ...draft, invitees: [...draft.invitees] })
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
  <BaseModal :open="open" labelled-by="create-event-title" @close="emit('close')">
    <form class="flex flex-col" @submit.prevent="onSubmit">
      <header class="flex items-start justify-between gap-4 px-7 pt-7">
        <div>
          <h2
            id="create-event-title"
            class="text-xl font-semibold text-ink"
          >
            Create New Event
          </h2>
          <p class="mt-1 text-sm text-ink-subtle">
            Fill in the details to launch your next curated experience.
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
      </header>

      <div class="space-y-5 px-7 py-6">
        <FormField label="Title" required>
          <input
            v-model="draft.title"
            type="text"
            required
            placeholder="e.g., Tech Talk #12"
            class="form-input"
          />
        </FormField>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Start Date" required>
            <input v-model="draft.startDate" type="date" required class="form-input" />
          </FormField>
          <FormField label="End Date" required>
            <input v-model="draft.endDate" type="date" required class="form-input" />
          </FormField>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Start Time">
            <input v-model="draft.startTime" type="time" class="form-input" />
          </FormField>
          <FormField label="End Time">
            <input v-model="draft.endTime" type="time" class="form-input" />
          </FormField>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Attendee Limit">
            <input
              v-model.number="draft.attendeeLimit"
              type="number"
              min="1"
              placeholder="e.g., 25"
              class="form-input"
            />
          </FormField>
          <FormField label="Location">
            <input
              v-model="draft.location"
              type="text"
              placeholder="e.g., Studio B"
              class="form-input"
            />
          </FormField>
        </div>

        <FormField label="Invite Guests">
          <div class="relative">
            <div class="flex gap-2">
              <input
                v-model="inviteInput"
                type="email"
                placeholder="Enter an email address"
                class="form-input flex-1"
                @focus="showSuggestions = true"
                @blur="setTimeout(() => (showSuggestions = false), 150)"
                @keydown.enter.prevent="addInvitee()"
              />
              <button
                type="button"
                class="rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink/90"
                @click="addInvitee()"
              >
                Add
              </button>
            </div>

            <ul
              v-if="showSuggestions && filteredSuggestions.length"
              class="absolute left-0 right-[88px] top-full z-10 mt-2 overflow-hidden rounded-xl border border-surface-border bg-white shadow-lg"
            >
              <li
                v-for="s in filteredSuggestions"
                :key="s.email"
                class="flex cursor-pointer items-center gap-3 px-3 py-2 transition-colors hover:bg-surface-subtle"
                @mousedown.prevent="addInvitee(s.email)"
              >
                <span
                  class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-700"
                >
                  {{ s.initials }}
                </span>
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-medium text-ink">{{ s.name }}</p>
                  <p class="truncate text-xs text-ink-faint">{{ s.email }}</p>
                </div>
              </li>
            </ul>
          </div>

          <div v-if="draft.invitees.length" class="mt-3 flex flex-wrap gap-2">
            <span
              v-for="email in draft.invitees"
              :key="email"
              class="inline-flex items-center gap-1.5 rounded-pill bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
            >
              {{ email }}
              <button
                type="button"
                class="grid h-4 w-4 place-items-center rounded-full text-brand-500 hover:bg-brand-100 hover:text-brand-700"
                :aria-label="`Remove ${email}`"
                @click="removeInvitee(email)"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  class="h-3 w-3"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </span>
          </div>
        </FormField>
      </div>

      <footer
        class="flex items-center justify-end gap-3 border-t border-surface-border/70 bg-surface-subtle/50 px-7 py-4"
      >
        <button
          type="button"
          class="rounded-pill border border-surface-border bg-white px-5 py-2 text-sm font-semibold text-ink-subtle transition-colors hover:border-ink/30 hover:text-ink"
          @click="onCancel"
        >
          Cancel
        </button>
        <button
          type="submit"
          class="inline-flex items-center gap-2 rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500"
        >
          <AppIcon name="plus" class="h-3.5 w-3.5" />
          Create Event
        </button>
      </footer>
    </form>
  </BaseModal>
</template>

<style scoped>
.form-input {
  @apply block w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100;
}
</style>
