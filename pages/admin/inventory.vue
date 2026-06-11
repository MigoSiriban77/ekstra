<script setup lang="ts">
useHead({ title: 'Reward Inventory · Admin · eKstra' })

type Status = 'listed' | 'unlisted' | 'draft'

type Item = {
  id: string
  sku: string
  name: string
  category: 'Electronics' | 'Lifestyle' | 'Home' | 'Fitness'
  points: number
  dateAdded: string
  status: Status
  enabled: boolean
}

const items = reactive<Item[]>([
  { id: '1', sku: 'KINET-W102', name: 'Kinetic Ultra Watch', category: 'Electronics', points: 12500, dateAdded: 'Oct 12, 2023', status: 'listed', enabled: true },
  { id: '2', sku: 'TRAV-066', name: 'Navigator Pro Pack', category: 'Lifestyle', points: 8200, dateAdded: 'Nov 04, 2023', status: 'listed', enabled: true },
  { id: '3', sku: 'HOME-E55', name: 'Elite Couee Brewer', category: 'Home', points: 18000, dateAdded: 'Dec 20, 2023', status: 'unlisted', enabled: false },
  { id: '4', sku: 'AUDIO-52', name: 'Sonic Flux ANC', category: 'Electronics', points: 9500, dateAdded: 'Jan 02, 2024', status: 'listed', enabled: true },
  { id: '5', sku: 'AUDIO-53', name: 'Sonic Flux ANC Pro', category: 'Electronics', points: 9500, dateAdded: 'Jan 02, 2024', status: 'listed', enabled: true },
])

const filters = [
  'Hiking', 'Running', 'Fitness', 'Water Sports', 'Accessories', 'Cycling', 'Yoga', 'Climbing', 'Team Sports',
]

const view = ref<'all' | 'active' | 'drafts'>('all')
const category = ref('Select Category...')
const categoryOpen = ref(false)
const categoryRef = ref<HTMLElement | null>(null)
const showAdd = ref(false)
const rejecting = ref<Item | null>(null)
const rejectReason = ref('')
const lastToast = ref<string | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null

function flashToast(msg: string) {
  lastToast.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (lastToast.value = null), 3500)
}

function pickCategory(c: string) {
  category.value = c
  categoryOpen.value = false
}
function onDocClick(e: MouseEvent) {
  if (categoryRef.value && e.target instanceof Node && !categoryRef.value.contains(e.target)) {
    categoryOpen.value = false
  }
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

const draft = reactive({ name: '', category: 'Electronics' as Item['category'], points: null as number | null })

function addItem() {
  if (!draft.name.trim() || !draft.points) return
  items.unshift({
    id: String(Date.now()),
    sku: 'NEW-' + String(items.length + 100),
    name: draft.name.trim(),
    category: draft.category,
    points: draft.points,
    dateAdded: 'Today',
    status: 'draft',
    enabled: false,
  })
  draft.name = ''
  draft.points = null
  showAdd.value = false
  flashToast('Item added to inventory')
}

function confirmReject() {
  if (!rejecting.value || !rejectReason.value.trim()) return
  flashToast(`Redemption for ${rejecting.value.name} rejected`)
  rejecting.value = null
  rejectReason.value = ''
}

const statusStyle: Record<Status, string> = {
  listed: 'text-emerald-600',
  unlisted: 'text-amber-600',
  draft: 'text-ink-faint',
}
</script>

<template>
  <div class="space-y-6">
    <AdminPageHeader title="Reward Inventory" crumb="Catalog View" description="Manage rewards available to your community. Track inventory, listing status, and pricing in points.">
      <template #actions>
        <div class="inline-flex items-center rounded-pill bg-surface-muted p-1 text-sm font-medium text-ink-subtle">
          <button
            v-for="t in (['all','active','drafts'] as const)"
            :key="t"
            type="button"
            class="rounded-pill px-4 py-1.5 transition-colors"
            :class="view === t ? 'bg-white text-ink shadow-sm' : 'hover:text-ink'"
            @click="view = t"
          >
            {{ { all: 'All Items', active: 'Active', drafts: 'Drafts' }[t] }}
          </button>
        </div>
      </template>
    </AdminPageHeader>

    <section class="card overflow-hidden p-0">
      <div class="flex flex-wrap items-center gap-3 border-b border-surface-border/60 px-6 py-4">
        <label class="relative flex-1 min-w-[220px]">
          <span class="sr-only">Search</span>
          <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
            <AppIcon name="search" class="h-4 w-4" />
          </span>
          <input
            type="search"
            placeholder="Search"
            class="block w-full rounded-xl border border-surface-border bg-surface-subtle py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>

        <div ref="categoryRef" class="relative">
          <button
            type="button"
            class="inline-flex w-[200px] items-center justify-between gap-2 rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink"
            @click="categoryOpen = !categoryOpen"
          >
            <span class="truncate">{{ category }}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-3.5 w-3.5 transition-transform"
              :class="categoryOpen && 'rotate-180'"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <ul
            v-if="categoryOpen"
            class="absolute left-0 top-full z-20 mt-2 w-[220px] overflow-hidden rounded-xl border border-surface-border bg-white py-1 shadow-lg"
          >
            <li
              v-for="c in filters"
              :key="c"
              class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm text-ink-subtle hover:bg-surface-subtle hover:text-ink"
              @click="pickCategory(c)"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-current opacity-50" aria-hidden="true" />
              {{ c }}
            </li>
          </ul>
        </div>

        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Sort by Points
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Date Added
        </button>
        <button
          class="rounded-pill bg-brand-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500"
          @click="showAdd = true"
        >
          Add Item
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-surface-border/60 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <th class="px-6 py-3">Product</th>
              <th class="px-3 py-3">Category</th>
              <th class="px-3 py-3 text-right">Points</th>
              <th class="px-3 py-3">Date Added</th>
              <th class="px-3 py-3">Status</th>
              <th class="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-border/40">
            <tr v-for="item in items" :key="item.id" class="hover:bg-surface-subtle/60">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 text-slate-200">
                    <AppIcon name="gift" class="h-5 w-5" />
                  </span>
                  <div class="min-w-0">
                    <p class="truncate font-semibold text-ink">{{ item.name }}</p>
                    <p class="truncate text-xs text-ink-faint">SKU: {{ item.sku }}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-4">
                <span class="rounded-pill bg-surface-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                  {{ item.category }}
                </span>
              </td>
              <td class="px-3 py-4 text-right">
                <span class="inline-flex items-center gap-1 font-semibold text-ink">
                  {{ item.points.toLocaleString() }}
                  <AppIcon name="lightning" class="h-3 w-3 text-brand-400" />
                </span>
              </td>
              <td class="px-3 py-4 text-ink-subtle">{{ item.dateAdded }}</td>
              <td class="px-3 py-4">
                <span :class="['inline-flex items-center gap-1 text-xs font-semibold capitalize', statusStyle[item.status]]">
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ item.status }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center justify-end gap-2">
                  <label class="inline-flex cursor-pointer items-center">
                    <input v-model="item.enabled" type="checkbox" class="peer sr-only" />
                    <span
                      class="relative h-5 w-9 rounded-full bg-ink-faint/40 transition-colors peer-checked:bg-brand-400"
                    >
                      <span class="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white transition-transform peer-checked:translate-x-4" :class="item.enabled && 'translate-x-4'" />
                    </span>
                  </label>
                  <button
                    type="button"
                    class="grid h-7 w-7 place-items-center rounded-md text-ink-faint hover:bg-surface-muted hover:text-ink"
                    aria-label="Reject redemption"
                    @click="rejecting = item"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdminPagination
        :showing="items.length"
        :total="142"
        unit="rewards"
        :pages="[1, 2, 3, '…', 12]"
        :active-page="1"
      />
    </section>

    <section class="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Active Items</p>
          <p class="mt-2 text-3xl font-bold text-ink">118</p>
          <p class="mt-1 text-xs text-emerald-600">+13% this month</p>
        </div>
        <AppIcon name="gift" class="h-5 w-5 text-brand-400" />
      </article>
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Total Value</p>
          <p class="mt-2 text-3xl font-bold text-ink">425k</p>
          <p class="mt-1 text-xs text-ink-faint">Points in circulation</p>
        </div>
        <AppIcon name="lightning" class="h-5 w-5 text-brand-400" />
      </article>
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Efficiency</p>
          <p class="mt-2 text-3xl font-bold text-ink">94.2%</p>
          <p class="mt-1 text-xs text-ink-faint">High engagement levels detected</p>
        </div>
        <AppIcon name="trending-up" class="h-5 w-5 text-brand-400" />
      </article>
    </section>

    <BaseModal :open="showAdd" labelled-by="add-item-title" @close="showAdd = false">
      <form class="flex flex-col" @submit.prevent="addItem">
        <header class="flex items-start justify-between gap-4 px-7 pt-7">
          <h2 id="add-item-title" class="text-xl font-semibold text-ink">Add New Item</h2>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="showAdd = false"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>
        <div class="space-y-4 px-7 py-5">
          <FormField label="Reward Name" required>
            <input
              v-model="draft.name"
              type="text"
              required
              placeholder="e.g., Premium Trail Running Headlamp"
              class="block w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </FormField>
          <FormField label="Upload Photo">
            <label class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-surface-border bg-surface-subtle/50 px-4 py-5 text-center hover:border-brand-200 hover:bg-brand-50/40">
              <span class="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand-500">
                <AppIcon name="plus" class="h-4 w-4" />
              </span>
              <span class="text-sm font-medium text-ink">Click to upload or drag and drop</span>
              <span class="text-xs text-ink-faint">PNG, JPG, WEBP up to 5MB</span>
              <input type="file" accept="image/*" class="sr-only" />
            </label>
          </FormField>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField label="Category">
              <select
                v-model="draft.category"
                class="block w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              >
                <option value="Electronics">Electronics</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Home">Home</option>
                <option value="Fitness">Fitness</option>
              </select>
            </FormField>
            <FormField label="Points Value" required>
              <div class="relative">
                <input
                  v-model.number="draft.points"
                  type="number"
                  required
                  min="1"
                  placeholder="0"
                  class="block w-full rounded-xl border border-surface-border bg-white px-3.5 py-2.5 pr-8 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
                <AppIcon name="lightning" class="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-brand-400" />
              </div>
            </FormField>
          </div>
        </div>
        <footer class="flex items-center justify-end gap-3 border-t border-surface-border/70 bg-surface-subtle/50 px-7 py-4">
          <button
            type="button"
            class="rounded-pill border border-surface-border bg-white px-5 py-2 text-sm font-semibold text-ink-subtle hover:border-ink/30 hover:text-ink"
            @click="showAdd = false"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500"
          >
            Add Item
          </button>
        </footer>
      </form>
    </BaseModal>

    <BaseModal :open="!!rejecting" labelled-by="reject-title" @close="rejecting = null">
      <div class="flex flex-col">
        <header class="flex items-start justify-between gap-4 px-7 pt-7">
          <div>
            <h2 id="reject-title" class="text-xl font-semibold text-ink">Reject Redemption Request</h2>
            <p v-if="rejecting" class="mt-1 text-sm text-ink-subtle">
              Flag this request for review or decline.
            </p>
          </div>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="rejecting = null"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>
        <div class="space-y-4 px-7 py-5">
          <FormField label="Reason for Rejection" required>
            <textarea
              v-model="rejectReason"
              rows="4"
              required
              class="block w-full resize-none rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              placeholder="Provide a brief reason"
            />
          </FormField>
          <label class="flex items-start gap-2.5 rounded-xl border border-brand-200 bg-brand-50/50 p-3 text-xs text-ink-subtle">
            <input type="checkbox" class="mt-0.5 h-4 w-4 rounded border-surface-border text-brand-500 focus:ring-brand-200" />
            <span>The reason will be sent to the user as an in-app alert. Please ensure it is professional and constructive.</span>
          </label>
        </div>
        <footer class="flex items-center justify-end gap-3 border-t border-surface-border/70 bg-surface-subtle/50 px-7 py-4">
          <button
            type="button"
            class="rounded-pill border border-surface-border bg-white px-5 py-2 text-sm font-semibold text-ink-subtle hover:border-ink/30 hover:text-ink"
            @click="rejecting = null"
          >
            Cancel
          </button>
          <button
            type="button"
            class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint disabled:shadow-none"
            :disabled="!rejectReason.trim()"
            @click="confirmReject"
          >
            Confirm Rejection
          </button>
        </footer>
      </div>
    </BaseModal>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="lastToast"
        class="fixed bottom-6 right-6 z-[60] flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg"
      >
        <span class="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-emerald-600">
          <AppIcon name="check" class="h-4 w-4" />
        </span>
        <p class="text-sm font-medium text-ink">{{ lastToast }}</p>
      </div>
    </Transition>
  </div>
</template>
