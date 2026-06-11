<script setup lang="ts">
useHead({ title: 'Pending Validations · Admin · eKstra' })

type Status = 'verified' | 'flagged' | 'rejected'

type Row = {
  id: string
  userInitials: string
  userTone: string
  userName: string
  userId: string
  eventName: string
  eventType: string
  category: 'Padel' | 'Marathon' | 'Workout' | 'Yoga' | 'Hike'
  proof: 'submitted' | 'pending'
  submitted: string
  status: Status
  notes: string
}

const rows: Row[] = [
  { id: '1', userInitials: 'AM', userTone: 'bg-sky-400', userName: 'Alex Mercer', userId: 'KIN-001', eventName: 'NYC Marathon 2024', eventType: 'Marathon', category: 'Marathon', proof: 'submitted', submitted: 'Oct 10, 2024', status: 'verified', notes: 'Crossed finish line at 03:42:18.' },
  { id: '2', userInitials: 'SJ', userTone: 'bg-amber-400', userName: 'Sarah Johnson', userId: 'KIN-002', eventName: 'City Padel #19', eventType: 'Padel', category: 'Padel', proof: 'submitted', submitted: 'Oct 11, 2024', status: 'flagged', notes: 'Photo unclear, requesting re-upload.' },
  { id: '3', userInitials: 'MR', userTone: 'bg-violet-400', userName: 'Marcus Reed', userId: 'KIN-003', eventName: 'Forest Gym Workout', eventType: 'Workout', category: 'Workout', proof: 'submitted', submitted: 'Oct 12, 2024', status: 'verified', notes: 'Receipt matches.' },
  { id: '4', userInitials: 'LZ', userTone: 'bg-emerald-400', userName: 'Lara Z. Sullivan', userId: 'KIN-004', eventName: 'Rooftop Yoga', eventType: 'Yoga', category: 'Yoga', proof: 'submitted', submitted: 'Oct 12, 2024', status: 'rejected', notes: 'Did not attend session.' },
  { id: '5', userInitials: 'SP', userTone: 'bg-sky-400', userName: 'Sophie Patel', userId: 'KIN-005', eventName: 'Leadership Summit', eventType: 'Summit', category: 'Hike', proof: 'pending', submitted: 'Oct 13, 2024', status: 'verified', notes: 'Pending receipt upload.' },
  { id: '6', userInitials: 'RH', userTone: 'bg-amber-400', userName: 'Ruth Hardy', userId: 'KIN-006', eventName: 'Coding Workshop', eventType: 'Workshop', category: 'Padel', proof: 'submitted', submitted: 'Oct 13, 2024', status: 'flagged', notes: 'Manual review required.' },
  { id: '7', userInitials: 'JM', userTone: 'bg-violet-400', userName: 'Joel Martinez', userId: 'KIN-007', eventName: 'Leadership Summit', eventType: 'Summit', category: 'Marathon', proof: 'submitted', submitted: 'Oct 14, 2024', status: 'verified', notes: '' },
  { id: '8', userInitials: 'EH', userTone: 'bg-emerald-400', userName: 'Ethan Huang', userId: 'KIN-008', eventName: 'Padel Tournament', eventType: 'Padel', category: 'Padel', proof: 'submitted', submitted: 'Oct 14, 2024', status: 'verified', notes: '' },
  { id: '9', userInitials: 'JC', userTone: 'bg-sky-400', userName: 'Julian Chen', userId: 'KIN-009', eventName: 'Cityscape Run', eventType: 'Marathon', category: 'Marathon', proof: 'submitted', submitted: 'Oct 14, 2024', status: 'verified', notes: '' },
  { id: '10', userInitials: 'AO', userTone: 'bg-amber-400', userName: 'Amara Okwu', userId: 'KIN-010', eventName: 'Endurance Hike', eventType: 'Hike', category: 'Hike', proof: 'submitted', submitted: 'Oct 15, 2024', status: 'flagged', notes: '' },
  { id: '11', userInitials: 'TR', userTone: 'bg-violet-400', userName: 'Talia Roe', userId: 'KIN-011', eventName: 'Padel Tournament', eventType: 'Padel', category: 'Padel', proof: 'submitted', submitted: 'Oct 15, 2024', status: 'verified', notes: '' },
  { id: '12', userInitials: 'RB', userTone: 'bg-emerald-400', userName: 'Ravi Bennett', userId: 'KIN-012', eventName: 'Leadership Summit', eventType: 'Summit', category: 'Hike', proof: 'submitted', submitted: 'Oct 16, 2024', status: 'verified', notes: '' },
  { id: '13', userInitials: 'NR', userTone: 'bg-sky-400', userName: 'Nina Russo', userId: 'KIN-013', eventName: 'Creative Writing Workshop', eventType: 'Workshop', category: 'Workout', proof: 'submitted', submitted: 'Oct 16, 2024', status: 'flagged', notes: '' },
  { id: '14', userInitials: 'CH', userTone: 'bg-amber-400', userName: 'Caroline Hill', userId: 'KIN-014', eventName: 'Cityscape Run', eventType: 'Marathon', category: 'Marathon', proof: 'submitted', submitted: 'Oct 16, 2024', status: 'verified', notes: '' },
  { id: '15', userInitials: 'JM', userTone: 'bg-violet-400', userName: 'Joelle Meyer', userId: 'KIN-015', eventName: 'Sports Technique Workshop', eventType: 'Workshop', category: 'Workout', proof: 'submitted', submitted: 'Oct 17, 2024', status: 'verified', notes: '' },
  { id: '16', userInitials: 'CP', userTone: 'bg-emerald-400', userName: 'Carlos Pérez', userId: 'KIN-016', eventName: 'Sports Recovery Seminar', eventType: 'Seminar', category: 'Yoga', proof: 'submitted', submitted: 'Oct 17, 2024', status: 'verified', notes: '' },
]

const statusStyle: Record<Status, string> = {
  verified: 'bg-emerald-100 text-emerald-700',
  flagged: 'bg-amber-100 text-amber-700',
  rejected: 'bg-rose-100 text-rose-700',
}

const view = ref<'pending' | 'verified' | 'rejected'>('pending')
const lastToast = ref<string | null>(null)
const verifying = ref<Row | null>(null)
const rejectionReason = ref('')

let toastTimer: ReturnType<typeof setTimeout> | null = null
function flashToast(msg: string) {
  lastToast.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (lastToast.value = null), 3500)
}

function approveProof() {
  if (!verifying.value) return
  flashToast(`${verifying.value.userName}'s proof approved`)
  verifying.value = null
}
function rejectProof() {
  if (!verifying.value) return
  flashToast(`${verifying.value.userName}'s proof rejected`)
  verifying.value = null
  rejectionReason.value = ''
}

type Section = 'redemption' | 'event'
const section = ref<Section>('redemption')

type RedemptionStatus = 'pending' | 'approved' | 'rejected'

type Redemption = {
  id: string
  userInitials: string
  userTone: string
  userName: string
  userRole: string
  itemName: string
  itemBrand: string
  availablePoints: number
  lp: number
  mp: number
  gil: number
  dateAdded: string
  status: RedemptionStatus
}

const redemptions = reactive<Redemption[]>([
  { id: 'r1', userInitials: 'JS', userTone: 'bg-amber-400', userName: 'Julian Sterling', userRole: 'Marketing Strategist', itemName: 'Pro Series', itemBrand: 'Streamline Studios', availablePoints: 32400, lp: 12500, mp: 4200, gil: 2100, dateAdded: 'Oct 24, 2025', status: 'pending' },
  { id: 'r2', userInitials: 'EK', userTone: 'bg-violet-400', userName: 'Elena Kovic', userRole: 'Lead Developer', itemName: 'AcoustixFlow', itemBrand: 'Wireless', availablePoints: 18600, lp: 6800, mp: 2400, gil: 1400, dateAdded: 'Oct 24, 2025', status: 'pending' },
  { id: 'r3', userInitials: 'MS', userTone: 'bg-sky-400', userName: 'Marcus Bennett', userRole: 'Senior Architect', itemName: 'Bartello Elite', itemBrand: 'Espresso Machine', availablePoints: 14200, lp: 5400, mp: 2300, gil: 1300, dateAdded: 'Oct 25, 2025', status: 'pending' },
  { id: 'r4', userInitials: 'SL', userTone: 'bg-emerald-400', userName: 'Sofia Lee', userRole: 'Product Manager', itemName: 'Tech Innovations', itemBrand: 'Modular Tools', availablePoints: 16800, lp: 5200, mp: 2100, gil: 1200, dateAdded: 'Oct 22, 2025', status: 'pending' },
  { id: 'r5', userInitials: 'JS', userTone: 'bg-amber-400', userName: 'Jordan Smith', userRole: 'UX Designer', itemName: 'Creative Concepts', itemBrand: 'Artists App', availablePoints: 11600, lp: 4400, mp: 1800, gil: 1000, dateAdded: 'Oct 22, 2025', status: 'pending' },
  { id: 'r6', userInitials: 'NP', userTone: 'bg-violet-400', userName: 'Nina Patel', userRole: 'Data Scientist', itemName: 'Insight Metrics', itemBrand: 'Analytics Platform', availablePoints: 8900, lp: 3200, mp: 1400, gil: 800, dateAdded: 'Oct 21, 2025', status: 'pending' },
  { id: 'r7', userInitials: 'FZ', userTone: 'bg-emerald-400', userName: 'Felix Zhang', userRole: 'Software Engineer', itemName: 'AlphaTech', itemBrand: 'Hardware Suite', availablePoints: 17500, lp: 6500, mp: 2400, gil: 1300, dateAdded: 'Oct 19, 2025', status: 'pending' },
  { id: 'r8', userInitials: 'LJ', userTone: 'bg-sky-400', userName: 'Liam Johnson', userRole: 'Brand Director', itemName: 'BrandVision', itemBrand: 'Social Suite', availablePoints: 15000, lp: 6200, mp: 2400, gil: 1400, dateAdded: 'Oct 18, 2025', status: 'pending' },
  { id: 'r9', userInitials: 'RH', userTone: 'bg-violet-400', userName: 'Rachel Hutch', userRole: 'Sustainability Lead', itemName: 'Retail Hub', itemBrand: 'Clothing Store', availablePoints: 9200, lp: 6000, mp: 2300, gil: 1200, dateAdded: 'Oct 18, 2025', status: 'pending' },
  { id: 'r10', userInitials: 'MT', userTone: 'bg-emerald-400', userName: 'Miles Thompson', userRole: 'Operations Manager', itemName: 'Logistico Max', itemBrand: 'Supply Chain', availablePoints: 19500, lp: 7000, mp: 2600, gil: 1400, dateAdded: 'Oct 16, 2025', status: 'pending' },
  { id: 'r11', userInitials: 'OC', userTone: 'bg-amber-400', userName: 'Olivia Carter', userRole: 'Senior Designer', itemName: 'Visual Arts', itemBrand: 'Branding Project', availablePoints: 10800, lp: 4200, mp: 1700, gil: 900, dateAdded: 'Oct 16, 2025', status: 'pending' },
  { id: 'r12', userInitials: 'AM', userTone: 'bg-sky-400', userName: 'Avery Martinez', userRole: 'Investment Analyst', itemName: 'Money Matters', itemBrand: 'Finance Platform', availablePoints: 11000, lp: 6000, mp: 2300, gil: 1200, dateAdded: 'Oct 15, 2025', status: 'pending' },
  { id: 'r13', userInitials: 'DO', userTone: 'bg-emerald-400', userName: 'Derek Owens', userRole: 'Strategic Designer', itemName: 'Innovative Widgets', itemBrand: '3D Printing', availablePoints: 22000, lp: 8800, mp: 3600, gil: 1800, dateAdded: 'Oct 13, 2025', status: 'pending' },
  { id: 'r14', userInitials: 'JS2', userTone: 'bg-violet-400', userName: 'Julian Sterling', userRole: 'Marketing Strategist', itemName: 'Pro Series', itemBrand: 'Streamline Studios', availablePoints: 32400, lp: 12500, mp: 4200, gil: 2100, dateAdded: 'Oct 24, 2025', status: 'pending' },
  { id: 'r15', userInitials: 'EK2', userTone: 'bg-sky-400', userName: 'Elena Kovic', userRole: 'Lead Developer', itemName: 'AcoustixFlow', itemBrand: 'Wireless', availablePoints: 18600, lp: 6800, mp: 2400, gil: 1400, dateAdded: 'Oct 24, 2025', status: 'pending' },
  { id: 'r16', userInitials: 'MS2', userTone: 'bg-amber-400', userName: 'Marcus Bennett', userRole: 'Senior Architect', itemName: 'Bartello Elite', itemBrand: 'Espresso Machine', availablePoints: 14200, lp: 5400, mp: 2300, gil: 1300, dateAdded: 'Oct 25, 2025', status: 'pending' },
])

function redemptionTotal(r: Redemption): number {
  return r.lp + r.mp + r.gil
}
function pointsAfter(r: Redemption): number {
  return r.availablePoints - redemptionTotal(r)
}

const redemptionStatusStyle: Record<RedemptionStatus, string> = {
  pending: 'text-amber-600 bg-amber-50 border-amber-200',
  approved: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  rejected: 'text-rose-600 bg-rose-50 border-rose-200',
}

const redemptionView = ref<'all' | 'active' | 'drafts'>('all')

const rejectingRedemption = ref<Redemption | null>(null)
const rejectNotes = ref('')

function approveRedemption(r: Redemption) {
  r.status = 'approved'
  flashToast(`Redemption for ${r.itemName} approved`)
}

function openRejectRedemption(r: Redemption) {
  rejectingRedemption.value = r
  rejectNotes.value = ''
}

function confirmRejectRedemption() {
  if (!rejectingRedemption.value) return
  if (rejectNotes.value.trim().length < 20) return
  rejectingRedemption.value.status = 'rejected'
  flashToast(`Redemption for ${rejectingRedemption.value.itemName} rejected`)
  rejectingRedemption.value = null
  rejectNotes.value = ''
}
</script>

<template>
  <div class="space-y-6">
    <AdminPageHeader
      :title="section === 'redemption' ? 'Reward Inventory' : 'Pending Validations'"
      :crumb="section === 'redemption' ? 'Catalog View' : 'Event Validation'"
      :description="
        section === 'redemption'
          ? 'Review user redemption requests against the rewards catalog. Approve or reject with feedback.'
          : 'Review user-submitted proof of participation for events that require manual approval.'
      "
    >
      <template #actions>
        <div v-if="section === 'event'" class="inline-flex items-center rounded-pill bg-surface-muted p-1 text-sm font-medium text-ink-subtle">
          <button
            v-for="t in (['pending','verified','rejected'] as const)"
            :key="t"
            type="button"
            class="rounded-pill px-4 py-1.5 transition-colors"
            :class="view === t ? 'bg-white text-ink shadow-sm' : 'hover:text-ink'"
            @click="view = t"
          >
            {{ { pending: 'All Pending', verified: 'Verified', rejected: 'Rejected' }[t] }}
          </button>
        </div>
        <div v-else class="inline-flex items-center rounded-pill bg-surface-muted p-1 text-sm font-medium text-ink-subtle">
          <button
            v-for="t in (['all','active','drafts'] as const)"
            :key="t"
            type="button"
            class="rounded-pill px-4 py-1.5 transition-colors"
            :class="redemptionView === t ? 'bg-white text-ink shadow-sm' : 'hover:text-ink'"
            @click="redemptionView = t"
          >
            {{ { all: 'All Items', active: 'Active', drafts: 'Drafts' }[t] }}
          </button>
        </div>
      </template>
    </AdminPageHeader>

    <nav class="flex gap-6 border-b border-surface-border" role="tablist" aria-label="Validation sections">
      <button
        type="button"
        role="tab"
        :aria-selected="section === 'redemption'"
        class="-mb-px border-b-2 px-1 py-3 text-sm font-semibold transition-colors"
        :class="
          section === 'redemption'
            ? 'border-brand-400 text-brand-700'
            : 'border-transparent text-ink-subtle hover:text-ink'
        "
        @click="section = 'redemption'"
      >
        Redemption
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="section === 'event'"
        class="-mb-px border-b-2 px-1 py-3 text-sm font-semibold transition-colors"
        :class="
          section === 'event'
            ? 'border-brand-400 text-brand-700'
            : 'border-transparent text-ink-subtle hover:text-ink'
        "
        @click="section = 'event'"
      >
        Event Validation
      </button>
    </nav>

    <section v-if="section === 'redemption'" class="card overflow-hidden p-0">
      <div class="flex flex-wrap items-center gap-3 border-b border-surface-border/60 px-6 py-4">
        <label class="relative flex-1 min-w-[220px]">
          <span class="sr-only">Search</span>
          <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
            <AppIcon name="search" class="h-4 w-4" />
          </span>
          <input
            type="search"
            placeholder="Search by user, item, or ID"
            class="block w-full rounded-xl border border-surface-border bg-surface-subtle py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Select Category...
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Sort by Points
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Date Added
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full min-w-[1480px] text-sm">
          <thead>
            <tr class="border-b border-surface-border/60 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <th class="whitespace-nowrap px-4 py-3.5">User</th>
              <th class="whitespace-nowrap px-4 py-3.5">Item Requested</th>
              <th class="whitespace-nowrap px-4 py-3.5">Available Points</th>
              <th class="whitespace-nowrap px-4 py-3.5">Redemption Points</th>
              <th class="whitespace-nowrap px-4 py-3.5">Points After Redemption</th>
              <th class="whitespace-nowrap px-4 py-3.5">Date Added</th>
              <th class="whitespace-nowrap px-4 py-3.5">Status</th>
              <th class="whitespace-nowrap px-4 py-3.5">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-border/40">
            <tr v-for="r in redemptions" :key="r.id" class="hover:bg-surface-subtle/60">
              <td class="px-4 py-4 align-middle">
                <div class="flex items-center justify-center gap-2.5">
                  <span :class="[r.userTone, 'grid h-9 w-9 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white']">
                    {{ r.userInitials.replace(/\d+$/, '') }}
                  </span>
                  <div class="min-w-0 text-left">
                    <p class="truncate font-semibold text-ink">{{ r.userName }}</p>
                    <p class="truncate text-[11px] text-ink-faint">{{ r.userRole }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-4 align-middle">
                <div class="flex items-center justify-center gap-2.5">
                  <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-muted text-ink-subtle">
                    <AppIcon name="gift" class="h-4 w-4" />
                  </span>
                  <div class="min-w-0 text-left">
                    <p class="truncate font-medium text-ink">{{ r.itemName }}</p>
                    <p class="truncate text-[11px] text-ink-faint">{{ r.itemBrand }}</p>
                  </div>
                </div>
              </td>
              <td class="px-4 py-4 align-middle text-center">
                <p class="inline-flex items-center justify-center gap-1 text-sm font-semibold text-ink">
                  {{ r.availablePoints.toLocaleString() }}
                  <AppIcon name="lightning" class="h-3 w-3 text-brand-400" />
                </p>
                <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-faint">Available</p>
              </td>
              <td class="px-4 py-4 align-middle">
                <div class="flex flex-col items-center gap-1.5">
                  <p class="text-sm font-bold text-ink">
                    {{ redemptionTotal(r).toLocaleString() }}
                  </p>
                  <span class="inline-flex w-[110px] items-center justify-between rounded-pill bg-brand-100 px-2.5 py-0.5 text-[10px] font-semibold text-brand-700">
                    <span>LP</span>
                    <span>{{ r.lp.toLocaleString() }}</span>
                  </span>
                  <span class="inline-flex w-[110px] items-center justify-between rounded-pill bg-violet-100 px-2.5 py-0.5 text-[10px] font-semibold text-violet-700">
                    <span>MP</span>
                    <span>{{ r.mp.toLocaleString() }}</span>
                  </span>
                  <span class="inline-flex w-[110px] items-center justify-between rounded-pill bg-amber-100 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700">
                    <span>GIL</span>
                    <span>{{ r.gil.toLocaleString() }}</span>
                  </span>
                </div>
              </td>
              <td class="px-4 py-4 align-middle text-center">
                <p
                  class="inline-flex items-center justify-center gap-1 text-sm font-semibold"
                  :class="pointsAfter(r) < 0 ? 'text-rose-600' : 'text-emerald-600'"
                >
                  {{ pointsAfter(r).toLocaleString() }}
                  <AppIcon name="lightning" class="h-3 w-3 opacity-80" />
                </p>
                <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-faint">Remaining</p>
              </td>
              <td class="px-4 py-4 align-middle text-center text-xs text-ink-subtle">{{ r.dateAdded }}</td>
              <td class="px-4 py-4 align-middle text-center">
                <span
                  :class="[
                    'inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-0.5 text-[11px] font-semibold',
                    redemptionStatusStyle[r.status],
                  ]"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current" />
                  {{ r.status === 'pending' ? 'Pending Review' : r.status === 'approved' ? 'Approved' : 'Rejected' }}
                </span>
              </td>
              <td class="px-4 py-4 align-middle">
                <div class="flex items-center justify-center gap-1.5">
                  <button
                    type="button"
                    class="rounded-pill bg-brand-400 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint"
                    :disabled="r.status !== 'pending'"
                    @click="approveRedemption(r)"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    class="rounded-pill border border-rose-200 bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-rose-600 hover:border-rose-300 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40"
                    :disabled="r.status !== 'pending'"
                    @click="openRejectRedemption(r)"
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
        :showing="redemptions.length"
        :total="142"
        unit="requests"
        :pages="[1, 2, 3, '…', 9]"
        :active-page="1"
      />
    </section>

    <section v-else class="card overflow-hidden p-0">
      <div class="flex flex-wrap items-center gap-3 border-b border-surface-border/60 px-6 py-4">
        <label class="relative flex-1 min-w-[220px]">
          <span class="sr-only">Search</span>
          <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
            <AppIcon name="search" class="h-4 w-4" />
          </span>
          <input
            type="search"
            placeholder="Search by user, event, or ID"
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
        <button class="rounded-pill bg-brand-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500">
          Bulk Verify
        </button>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-surface-border/60 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <th class="px-6 py-3">User</th>
              <th class="px-3 py-3">Event Name</th>
              <th class="px-3 py-3">Category</th>
              <th class="px-3 py-3">Proof</th>
              <th class="px-3 py-3">Submitted</th>
              <th class="px-3 py-3">Status</th>
              <th class="px-3 py-3">Notes</th>
              <th class="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-border/40">
            <tr v-for="r in rows" :key="r.id" class="hover:bg-surface-subtle/60">
              <td class="px-6 py-3">
                <div class="flex items-center gap-2.5">
                  <span :class="[r.userTone, 'grid h-8 w-8 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white']">
                    {{ r.userInitials }}
                  </span>
                  <div class="min-w-0">
                    <p class="truncate font-semibold text-ink">{{ r.userName }}</p>
                    <p class="truncate text-[11px] text-ink-faint">{{ r.userId }}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-3">
                <p class="font-medium text-ink">{{ r.eventName }}</p>
                <p class="text-[11px] text-ink-faint">{{ r.eventType }}</p>
              </td>
              <td class="px-3 py-3">
                <span class="rounded-pill bg-surface-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                  {{ r.category }}
                </span>
              </td>
              <td class="px-3 py-3">
                <span
                  :class="[
                    'inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]',
                    r.proof === 'submitted' ? 'bg-brand-100 text-brand-700' : 'bg-amber-100 text-amber-700',
                  ]"
                >
                  <span class="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  {{ r.proof }}
                </span>
              </td>
              <td class="px-3 py-3 text-xs text-ink-subtle">{{ r.submitted }}</td>
              <td class="px-3 py-3">
                <span :class="['rounded-pill px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]', statusStyle[r.status]]">
                  {{ r.status }}
                </span>
              </td>
              <td class="px-3 py-3 max-w-[200px] truncate text-xs text-ink-subtle" :title="r.notes">
                {{ r.notes || '—' }}
              </td>
              <td class="px-6 py-3 text-right">
                <button
                  type="button"
                  class="rounded-pill border border-surface-border bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-subtle hover:border-brand-200 hover:text-ink"
                  @click="verifying = r"
                >
                  Open
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdminPagination
        :showing="rows.length"
        :total="142"
        unit="validations"
        :pages="[1, 2, 3, '…', 9]"
        :active-page="1"
      />
    </section>

    <BaseModal :open="!!verifying" labelled-by="verify-proof-title" @close="verifying = null">
      <div v-if="verifying" class="flex flex-col">
        <header class="flex items-start justify-between gap-4 border-b border-surface-border/60 px-7 pt-7 pb-5">
          <div class="flex items-center gap-3">
            <span :class="[verifying.userTone, 'grid h-10 w-10 place-items-center rounded-full text-sm font-semibold text-white']">
              {{ verifying.userInitials }}
            </span>
            <div>
              <h2 id="verify-proof-title" class="text-lg font-semibold text-ink">
                Verify Participation Proof — {{ verifying.userName }}
              </h2>
              <p class="text-xs text-ink-faint">
                {{ verifying.eventName }} · Submitted {{ verifying.submitted }}
              </p>
            </div>
          </div>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="verifying = null"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>

        <div class="grid grid-cols-1 gap-5 px-7 py-5 sm:grid-cols-2">
          <div>
            <p class="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">Uploaded Files</p>
            <div class="aspect-square overflow-hidden rounded-xl bg-gradient-to-br from-slate-800 to-slate-900">
              <div class="grid h-full place-items-center text-slate-400">
                <AppIcon name="trending-up" class="h-10 w-10" />
              </div>
            </div>
            <div class="mt-3 rounded-xl border border-surface-border/60 bg-surface-subtle/60 p-3 text-xs">
              <p class="font-semibold text-ink-subtle">Receipt.pdf</p>
              <p class="mt-0.5 text-ink-faint">Paid $42.00 · Stripe ref · 0918</p>
            </div>
            <div class="mt-3 rounded-xl border border-brand-200 bg-brand-50/60 p-3">
              <p class="text-xs font-semibold text-brand-700">Top Suggestions for Ran</p>
              <p class="mt-1 text-xs text-ink-subtle">
                Energy Gel Pack (3 ct) · 25 pts
              </p>
            </div>
          </div>
          <div class="space-y-4">
            <div class="rounded-xl border border-surface-border/60 bg-white p-4">
              <p class="text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">Details</p>
              <dl class="mt-3 space-y-2 text-sm">
                <div class="flex justify-between"><dt class="text-ink-faint">Event</dt><dd class="font-semibold text-ink">{{ verifying.eventName }}</dd></div>
                <div class="flex justify-between"><dt class="text-ink-faint">Category</dt><dd class="text-ink">{{ verifying.category }}</dd></div>
                <div class="flex justify-between"><dt class="text-ink-faint">User ID</dt><dd class="text-ink">{{ verifying.userId }}</dd></div>
                <div class="flex justify-between"><dt class="text-ink-faint">Submitted</dt><dd class="text-ink">{{ verifying.submitted }}</dd></div>
              </dl>
            </div>
            <div class="rounded-xl border border-surface-border/60 bg-white p-4">
              <p class="text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">Requester's Note</p>
              <p class="mt-2 text-sm text-ink-subtle">
                {{ verifying.notes || 'No note provided.' }}
              </p>
            </div>
            <div>
              <label class="text-xs font-semibold uppercase tracking-[0.08em] text-ink-faint">Rejection Reason</label>
              <textarea
                v-model="rejectionReason"
                rows="3"
                class="mt-1.5 block w-full resize-none rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                placeholder="Required if rejecting"
              />
            </div>
          </div>
        </div>

        <footer class="flex items-center justify-end gap-3 border-t border-surface-border/70 bg-surface-subtle/50 px-7 py-4">
          <button
            type="button"
            class="rounded-pill border border-rose-200 bg-white px-5 py-2 text-sm font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50"
            :disabled="!rejectionReason.trim()"
            :class="!rejectionReason.trim() && 'cursor-not-allowed opacity-50'"
            @click="rejectProof"
          >
            Reject
          </button>
          <button
            type="button"
            class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500"
            @click="approveProof"
          >
            Approve
          </button>
        </footer>
      </div>
    </BaseModal>

    <BaseModal
      :open="!!rejectingRedemption"
      labelled-by="reject-redemption-title"
      @close="rejectingRedemption = null"
    >
      <div v-if="rejectingRedemption" class="flex flex-col">
        <header class="flex items-start justify-between gap-4 px-7 pt-7">
          <div>
            <h2 id="reject-redemption-title" class="text-xl font-semibold text-ink">
              Reject Redemption Request
            </h2>
            <p class="mt-1 text-sm text-ink-subtle">
              Flag this request for revision or decline.
            </p>
          </div>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="rejectingRedemption = null"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>

        <div class="space-y-4 px-7 py-5">
          <div>
            <label
              for="reject-reason"
              class="text-sm font-semibold text-ink"
            >
              Reason for Rejection
            </label>
            <div class="relative mt-2">
              <textarea
                id="reject-reason"
                v-model="rejectNotes"
                rows="5"
                placeholder="Enter additional notes"
                class="block w-full resize-none rounded-2xl border border-transparent bg-brand-50/50 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
              <p
                class="pointer-events-none absolute bottom-2 right-3 text-[11px] font-medium"
                :class="rejectNotes.trim().length < 20 ? 'text-ink-faint' : 'text-emerald-600'"
              >
                Min 20 characters
              </p>
            </div>
          </div>

          <div class="flex items-start gap-2.5 rounded-xl bg-brand-50/60 p-3.5 text-xs leading-relaxed text-ink-subtle">
            <span class="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-500" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-3 w-3">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
            </span>
            <p>
              The reason provided will be sent directly to
              <span class="font-semibold text-ink">{{ rejectingRedemption.userName }}</span>.
              Please ensure the tone remains professional and constructive.
            </p>
          </div>
        </div>

        <footer class="flex items-center justify-end gap-3 px-7 pb-6 pt-2">
          <button
            type="button"
            class="rounded-pill px-5 py-2 text-sm font-semibold text-ink-subtle hover:text-ink"
            @click="rejectingRedemption = null"
          >
            Cancel
          </button>
          <button
            type="button"
            :disabled="rejectNotes.trim().length < 20"
            class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint disabled:shadow-none"
            @click="confirmRejectRedemption"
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
        <div class="text-sm">
          <p class="font-semibold text-ink">Success!</p>
          <p class="text-ink-subtle">{{ lastToast }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>
