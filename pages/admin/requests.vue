<script setup lang="ts">
useHead({ title: 'Item Requests · Admin · eKstra' })

type Status = 'approved' | 'pending' | 'reject'

type Request = {
  id: string
  submitter: { initials: string; tone: string; name: string; role: string }
  brand: string
  brandSku: string
  productLink: { host: string; url: string }
  reason: string
  dateAdded: string
  status: Status
}

const requests = reactive<Request[]>([
  { id: '1', submitter: { initials: 'SJ', tone: 'bg-amber-400', name: 'Sarah Johnson', role: 'Senior Architect' }, brand: 'Sony WH', brandSku: 'XM5', productLink: { host: 'amazon.com/sony…', url: 'https://amazon.com/sony-wh-xm5' }, reason: 'Higher-fidelity audio gear for focus work.', dateAdded: 'Oct 12, 2024', status: 'approved' },
  { id: '2', submitter: { initials: 'MR', tone: 'bg-violet-400', name: 'Marcus Reed', role: 'Engineer' }, brand: 'AeroPress', brandSku: 'Go', productLink: { host: 'aeropress.com/go', url: 'https://aeropress.com/go' }, reason: 'Compact coffee setup for traveling staff.', dateAdded: 'Oct 13, 2024', status: 'pending' },
  { id: '3', submitter: { initials: 'EC', tone: 'bg-sky-400', name: 'Emily Chen', role: 'Designer' }, brand: 'Yogo Mat', brandSku: 'Pro', productLink: { host: 'target.com/yogo', url: 'https://target.com/yogo-pro' }, reason: 'Portable yoga mat — replaces bulky gym option.', dateAdded: 'Oct 14, 2024', status: 'reject' },
  { id: '4', submitter: { initials: 'SJ', tone: 'bg-amber-400', name: 'Sarah Johnson', role: 'Senior Architect' }, brand: 'Sony WH', brandSku: 'XM5', productLink: { host: 'amazon.com/sony…', url: 'https://amazon.com/sony-wh-xm5' }, reason: 'Repeat — large interest from team.', dateAdded: 'Oct 15, 2024', status: 'approved' },
  { id: '5', submitter: { initials: 'MR', tone: 'bg-violet-400', name: 'Marcus Reed', role: 'Engineer' }, brand: 'AeroPress', brandSku: 'Go', productLink: { host: 'aeropress.com/go', url: 'https://aeropress.com/go' }, reason: 'Compact coffee setup for traveling staff.', dateAdded: 'Oct 16, 2024', status: 'pending' },
  { id: '6', submitter: { initials: 'EC', tone: 'bg-sky-400', name: 'Emily Chen', role: 'Designer' }, brand: 'Yogo Mat', brandSku: 'Pro', productLink: { host: 'target.com/yogo', url: 'https://target.com/yogo-pro' }, reason: 'Portable yoga mat — replaces bulky gym option.', dateAdded: 'Oct 16, 2024', status: 'reject' },
  { id: '7', submitter: { initials: 'SJ', tone: 'bg-amber-400', name: 'Sarah Johnson', role: 'Senior Architect' }, brand: 'Sony WH', brandSku: 'XM5', productLink: { host: 'amazon.com/sony…', url: 'https://amazon.com/sony-wh-xm5' }, reason: 'Higher-fidelity audio gear for focus work.', dateAdded: 'Oct 17, 2024', status: 'approved' },
  { id: '8', submitter: { initials: 'MR', tone: 'bg-violet-400', name: 'Marcus Reed', role: 'Engineer' }, brand: 'AeroPress', brandSku: 'Go', productLink: { host: 'aeropress.com/go', url: 'https://aeropress.com/go' }, reason: 'Compact coffee setup for traveling staff.', dateAdded: 'Oct 18, 2024', status: 'pending' },
  { id: '9', submitter: { initials: 'EC', tone: 'bg-sky-400', name: 'Emily Chen', role: 'Designer' }, brand: 'Yogo Mat', brandSku: 'Pro', productLink: { host: 'target.com/yogo', url: 'https://target.com/yogo-pro' }, reason: 'Portable yoga mat — replaces bulky gym option.', dateAdded: 'Oct 18, 2024', status: 'reject' },
  { id: '10', submitter: { initials: 'SJ', tone: 'bg-amber-400', name: 'Sarah Johnson', role: 'Senior Architect' }, brand: 'Sony WH', brandSku: 'XM5', productLink: { host: 'amazon.com/sony…', url: 'https://amazon.com/sony-wh-xm5' }, reason: 'Higher-fidelity audio gear for focus work.', dateAdded: 'Oct 19, 2024', status: 'approved' },
])

const statusStyle: Record<Status, string> = {
  approved: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  reject: 'bg-rose-100 text-rose-700',
}

const lastToast = ref<string | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null
function flashToast(msg: string) {
  lastToast.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (lastToast.value = null), 3000)
}

function setStatus(r: Request, s: Status) {
  r.status = s
  flashToast(`${r.brand} ${r.brandSku} — ${s}`)
}
</script>

<template>
  <div class="space-y-6">
    <AdminPageHeader
      title="Item Requests"
      crumb="Item Suggestions"
      description="Review community-submitted product requests. Approve, reject, or move into your catalog drafts."
    >
      <template #actions>
        <button class="rounded-pill bg-brand-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500">
          Bulk Approve
        </button>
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
            placeholder="Search by submitter, brand, or reason"
            class="block w-full rounded-xl border border-surface-border bg-surface-subtle py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Select Category...
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Sort by Date
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Date Added
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-surface-border/60 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <th class="px-6 py-3">Submitted By</th>
              <th class="px-3 py-3">Brand</th>
              <th class="px-3 py-3">Product Link</th>
              <th class="px-3 py-3">Reason</th>
              <th class="px-3 py-3">Date Added</th>
              <th class="px-3 py-3">Status</th>
              <th class="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-border/40">
            <tr v-for="r in requests" :key="r.id" class="hover:bg-surface-subtle/60">
              <td class="px-6 py-3">
                <div class="flex items-center gap-2.5">
                  <span :class="[r.submitter.tone, 'grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white']">
                    {{ r.submitter.initials }}
                  </span>
                  <div class="min-w-0">
                    <p class="truncate font-semibold text-ink">{{ r.submitter.name }}</p>
                    <p class="truncate text-[11px] text-ink-faint">{{ r.submitter.role }}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-3">
                <p class="font-medium text-ink">{{ r.brand }}</p>
                <p class="text-[11px] text-ink-faint">{{ r.brandSku }}</p>
              </td>
              <td class="px-3 py-3">
                <a :href="r.productLink.url" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-sm font-medium text-brand-500 hover:text-brand-700">
                  {{ r.productLink.host }}
                  <AppIcon name="arrow-up-right" class="h-3 w-3" />
                </a>
              </td>
              <td class="px-3 py-3 max-w-[260px] truncate text-xs text-ink-subtle" :title="r.reason">
                {{ r.reason }}
              </td>
              <td class="px-3 py-3 text-xs text-ink-subtle">{{ r.dateAdded }}</td>
              <td class="px-3 py-3">
                <span :class="['rounded-pill px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]', statusStyle[r.status]]">
                  {{ r.status }}
                </span>
              </td>
              <td class="px-6 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="rounded-pill bg-brand-400 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint"
                    :disabled="r.status === 'approved'"
                    @click="setStatus(r, 'approved')"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    class="rounded-pill border border-rose-200 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-rose-600 hover:border-rose-300 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                    :disabled="r.status === 'reject'"
                    @click="setStatus(r, 'reject')"
                  >
                    Reject
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdminPagination
        :showing="requests.length"
        :total="41"
        unit="suggestions"
        :pages="[1, 2, 3, '…', 5]"
        :active-page="1"
      />
    </section>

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
