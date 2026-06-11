<script setup lang="ts">
useHead({ title: 'Live Event Directory · Admin · eKstra' })

type PointType = 'LP' | 'MP'
type Category =
  | 'Marathon'
  | 'Yoga'
  | 'Cycling'
  | 'Hiking'
  | 'Surfing'
  | 'Fitness'
  | 'Running'
  | 'Rock Climbing'
  | 'Adventure'
  | 'Kayaking'
  | 'Zip Lining'
  | 'Photography'

type Event = {
  id: string
  name: string
  location: string
  date: string
  category: Category
  pointType: PointType
  totalPoints: number
  participants: number
  capacity: number
}

const events: Event[] = [
  { id: 'kin-01', name: 'Metropolis Night Run', location: 'Central Park Loop', date: 'Oct 24, 2023', category: 'Marathon', pointType: 'LP', totalPoints: 1500, participants: 1240, capacity: 1500 },
  { id: 'kin-02', name: 'Zen Peak Summit', location: 'Rooftop Studio B', date: 'Oct 28, 2023', category: 'Yoga', pointType: 'MP', totalPoints: 800, participants: 85, capacity: 120 },
  { id: 'kin-03', name: 'Coastal Velocity Ride', location: 'Marina Bay Front', date: 'Nov 02, 2023', category: 'Cycling', pointType: 'LP', totalPoints: 1200, participants: 432, capacity: 600 },
  { id: 'kin-04', name: 'Mountain Trail Trek', location: 'Grand Canyon Base', date: 'Nov 05, 2023', category: 'Hiking', pointType: 'MP', totalPoints: 650, participants: 120, capacity: 200 },
  { id: 'kin-05', name: 'Ocean Wave Surfing', location: 'Pacific Coast', date: 'Nov 10, 2023', category: 'Surfing', pointType: 'LP', totalPoints: 900, participants: 210, capacity: 300 },
  { id: 'kin-06', name: 'Forest Gym Workout', location: 'Evergreen Park', date: 'Nov 12, 2023', category: 'Fitness', pointType: 'MP', totalPoints: 1000, participants: 450, capacity: 600 },
  { id: 'kin-07', name: 'Cityscape Run', location: 'Downtown Loop', date: 'Nov 15, 2023', category: 'Running', pointType: 'LP', totalPoints: 750, participants: 370, capacity: 500 },
  { id: 'kin-08', name: 'Starry Night Climb', location: 'Skyline Heights', date: 'Nov 20, 2023', category: 'Rock Climbing', pointType: 'MP', totalPoints: 1100, participants: 220, capacity: 300 },
  { id: 'kin-09', name: 'Desert Safari Adventure', location: 'Sahara Oasis', date: 'Nov 25, 2023', category: 'Adventure', pointType: 'LP', totalPoints: 1500, participants: 80, capacity: 150 },
  { id: 'kin-10', name: 'Island Hopping Kayak', location: 'Tropical Waters', date: 'Nov 27, 2023', category: 'Kayaking', pointType: 'MP', totalPoints: 850, participants: 300, capacity: 400 },
  { id: 'kin-11', name: 'Canyon Zip Line', location: 'Canyon Ridge', date: 'Dec 01, 2023', category: 'Zip Lining', pointType: 'LP', totalPoints: 1200, participants: 150, capacity: 200 },
  { id: 'kin-12', name: 'Wildlife Photography Tour', location: 'Safari Park', date: 'Dec 05, 2023', category: 'Photography', pointType: 'MP', totalPoints: 950, participants: 190, capacity: 250 },
  { id: 'kin-13', name: 'Glacier Hiking Expedition', location: 'Arctic Front', date: 'Dec 10, 2023', category: 'Hiking', pointType: 'LP', totalPoints: 1300, participants: 60, capacity: 100 },
]

const categoryStyles: Record<Category, string> = {
  Marathon: 'bg-brand-100 text-brand-700',
  Yoga: 'bg-emerald-100 text-emerald-700',
  Cycling: 'bg-sky-100 text-sky-700',
  Hiking: 'bg-emerald-100 text-emerald-700',
  Surfing: 'bg-brand-100 text-brand-700',
  Fitness: 'bg-violet-100 text-violet-700',
  Running: 'bg-sky-100 text-sky-700',
  'Rock Climbing': 'bg-emerald-100 text-emerald-700',
  Adventure: 'bg-amber-100 text-amber-700',
  Kayaking: 'bg-emerald-100 text-emerald-700',
  'Zip Lining': 'bg-sky-100 text-sky-700',
  Photography: 'bg-emerald-100 text-emerald-700',
}

const filter = ref<'All Categories' | Category>('All Categories')
const filterOpen = ref(false)
const filterRef = ref<HTMLElement | null>(null)

const allCategories: Array<'All Categories' | Category> = [
  'All Categories',
  'Marathon',
  'Yoga',
  'Cycling',
  'Hiking',
  'Fitness',
  'Running',
  'Adventure',
]

const search = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return events.filter((e) => {
    if (filter.value !== 'All Categories' && e.category !== filter.value) return false
    if (q) {
      return (
        e.name.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q)
      )
    }
    return true
  })
})

function onDocClick(e: MouseEvent) {
  if (filterRef.value && e.target instanceof Node && !filterRef.value.contains(e.target)) {
    filterOpen.value = false
  }
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

const rosterFor = ref<Event | null>(null)
const verifyFor = ref<{ event: Event; participant: string } | null>(null)
const lastToast = ref<string | null>(null)
let toastTimer: ReturnType<typeof setTimeout> | null = null

function flashToast(msg: string) {
  lastToast.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => (lastToast.value = null), 3500)
}

type OrgTab = 'all' | 'kollab' | 'bhi' | 'payrex'
const orgTab = ref<OrgTab>('kollab')

type RoleFilter = 'all' | 'organizer' | 'attendee'
const roleFilter = ref<RoleFilter>('all')

const rosterSearch = ref('')

type Role = 'organizer' | 'attendee'
type Participant = {
  initials: string
  tone: string
  name: string
  role: string
  org: Exclude<OrgTab, 'all'>
  status: Role
}

const roster: Participant[] = [
  { initials: 'SJ', tone: 'bg-amber-400', name: 'Dr. Sarah Johnson', role: 'CTO, Kinetic Systems', org: 'kollab', status: 'organizer' },
  { initials: 'MT', tone: 'bg-sky-400', name: 'Marcus Thorne', role: 'Senior Developer, Innovate Labs', org: 'kollab', status: 'attendee' },
  { initials: 'ER', tone: 'bg-emerald-400', name: 'Elena Rodriguez', role: 'Product Designer, Visionary', org: 'kollab', status: 'attendee' },
  { initials: 'JC', tone: 'bg-violet-400', name: 'Julian Chen', role: 'Security Lead, ShieldTech', org: 'kollab', status: 'attendee' },
  { initials: 'AO', tone: 'bg-amber-400', name: 'Amara Okoro', role: 'Data Scientist, DeepNode', org: 'kollab', status: 'attendee' },
  { initials: 'MT', tone: 'bg-emerald-400', name: 'Marcus Thorne', role: 'Senior Developer, Innovate Labs', org: 'bhi', status: 'attendee' },
  { initials: 'ER', tone: 'bg-sky-400', name: 'Elena Rodriguez', role: 'Product Designer, Visionary', org: 'bhi', status: 'attendee' },
  { initials: 'JC', tone: 'bg-violet-400', name: 'Julian Chen', role: 'Security Lead, ShieldTech', org: 'bhi', status: 'attendee' },
  { initials: 'MT', tone: 'bg-amber-400', name: 'Marcus Thorne', role: 'Senior Developer, Innovate Labs', org: 'payrex', status: 'attendee' },
  { initials: 'ER', tone: 'bg-emerald-400', name: 'Elena Rodriguez', role: 'Product Designer, Visionary', org: 'payrex', status: 'attendee' },
  { initials: 'JC', tone: 'bg-sky-400', name: 'Julian Chen', role: 'Security Lead, ShieldTech', org: 'payrex', status: 'attendee' },
  { initials: 'AO', tone: 'bg-violet-400', name: 'Amara Okoro', role: 'Data Scientist, DeepNode', org: 'payrex', status: 'attendee' },
]

const filteredRoster = computed(() => {
  const q = rosterSearch.value.trim().toLowerCase()
  return roster.filter((p) => {
    if (orgTab.value !== 'all' && p.org !== orgTab.value) return false
    if (roleFilter.value !== 'all' && p.status !== roleFilter.value) return false
    if (q) {
      return p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q)
    }
    return true
  })
})

const orgTabs: { id: OrgTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'kollab', label: 'Kollab' },
  { id: 'bhi', label: 'BHI' },
  { id: 'payrex', label: 'Payrex' },
]

const roleChipCounts = computed(() => {
  const scoped =
    orgTab.value === 'all'
      ? roster
      : roster.filter((p) => p.org === orgTab.value)
  return {
    all: scoped.length,
    organizer: scoped.filter((p) => p.status === 'organizer').length,
    attendee: scoped.filter((p) => p.status === 'attendee').length,
  }
})

function openVerify(p: Participant) {
  if (rosterFor.value) verifyFor.value = { event: rosterFor.value, participant: p.name }
}

function submitVerify() {
  if (!verifyFor.value) return
  flashToast(`Verified ${verifyFor.value.participant} for ${verifyFor.value.event.name}`)
  verifyFor.value = null
}
</script>

<template>
  <div class="space-y-6">
    <AdminPageHeader title="Live Event Directory" description="Monitor all upcoming events, participation, and reward distribution." />

    <section class="card overflow-hidden p-0">
      <div class="flex flex-wrap items-center gap-3 border-b border-surface-border/60 px-6 py-4">
        <label class="relative flex-1 min-w-[260px]">
          <span class="sr-only">Search events</span>
          <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
            <AppIcon name="search" class="h-4 w-4" />
          </span>
          <input
            v-model="search"
            type="search"
            placeholder="Search by event name, location, or category"
            class="block h-9 w-full rounded-xl border border-surface-border bg-surface-subtle pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
        </label>
        <span class="ml-auto text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
          Filter by category
        </span>
        <div ref="filterRef" class="relative">
          <button
            type="button"
            class="inline-flex w-[180px] items-center justify-between gap-2 rounded-pill border border-surface-border bg-white px-3.5 py-1.5 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink"
            @click="filterOpen = !filterOpen"
          >
            <span class="truncate">{{ filter }}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-3.5 w-3.5 transition-transform"
              :class="filterOpen && 'rotate-180'"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <ul
            v-if="filterOpen"
            class="absolute right-0 top-full z-10 mt-2 w-[200px] overflow-hidden rounded-xl border border-surface-border bg-white py-1 shadow-lg"
          >
            <li
              v-for="c in allCategories"
              :key="c"
              class="cursor-pointer px-3 py-2 text-sm text-ink-subtle hover:bg-surface-subtle hover:text-ink"
              :class="filter === c && 'bg-brand-50/60 text-brand-700'"
              @click="filter = c; filterOpen = false"
            >
              {{ c }}
            </li>
          </ul>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-surface-border/60 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <th class="px-6 py-3">Event Name</th>
              <th class="px-3 py-3">Date</th>
              <th class="px-3 py-3">Category</th>
              <th class="px-3 py-3">Point Type</th>
              <th class="px-3 py-3 text-right">Total Points</th>
              <th class="px-3 py-3">Participants</th>
              <th class="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-border/40">
            <tr v-if="filtered.length === 0">
              <td colspan="7" class="px-6 py-10 text-center text-sm text-ink-faint">
                No events match "{{ search }}"<span v-if="filter !== 'All Categories'"> in {{ filter }}</span>.
              </td>
            </tr>
            <tr v-for="ev in filtered" :key="ev.id" class="hover:bg-surface-subtle/60">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface-subtle text-ink-subtle">
                    <AppIcon name="dumbbell" class="h-4 w-4" />
                  </span>
                  <div class="min-w-0">
                    <p class="truncate font-semibold text-ink">{{ ev.name }}</p>
                    <p class="truncate text-xs text-ink-faint">{{ ev.location }}</p>
                  </div>
                </div>
              </td>
              <td class="px-3 py-4 text-ink-subtle">{{ ev.date }}</td>
              <td class="px-3 py-4">
                <span
                  :class="['rounded-pill px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]', categoryStyles[ev.category]]"
                >
                  {{ ev.category }}
                </span>
              </td>
              <td class="px-3 py-4">
                <span
                  :class="[
                    'rounded-pill px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]',
                    ev.pointType === 'LP' ? 'bg-brand-100 text-brand-700' : 'bg-emerald-100 text-emerald-700',
                  ]"
                >
                  {{ ev.pointType }}
                </span>
              </td>
              <td class="px-3 py-4 text-right font-semibold text-ink">{{ ev.totalPoints.toLocaleString() }}</td>
              <td class="px-3 py-4">
                <div class="flex flex-col gap-1">
                  <span class="text-sm font-semibold text-ink">{{ ev.participants.toLocaleString() }}</span>
                  <div class="h-1 w-full overflow-hidden rounded-full bg-surface-muted">
                    <div
                      class="h-full bg-brand-400"
                      :style="{ width: `${Math.min(100, (ev.participants / ev.capacity) * 100)}%` }"
                    />
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 text-right">
                <button
                  type="button"
                  class="rounded-pill bg-brand-900 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-white hover:bg-brand-700"
                  @click="rosterFor = ev"
                >
                  View Roster
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdminPagination
        :showing="filtered.length"
        :total="events.length"
        unit="events"
        :pages="[1, 2, 3, '…', 8]"
        :active-page="1"
      />
    </section>

    <AdminDrawer :open="!!rosterFor" labelled-by="roster-title" @close="rosterFor = null">
      <div v-if="rosterFor" class="flex h-full flex-col">
        <header class="flex items-start justify-between gap-3 border-b border-surface-border/60 px-5 py-4">
          <div class="min-w-0">
            <h2 id="roster-title" class="truncate text-xl font-semibold leading-tight text-ink">
              [KIN] {{ rosterFor.name }}
            </h2>
            <p class="mt-0.5 truncate text-xs text-ink-faint">Manage System Node Access</p>
          </div>
          <button
            type="button"
            class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="rosterFor = null"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>

        <div class="space-y-3 border-b border-surface-border/60 px-5 py-4">
          <label class="relative block">
            <span class="sr-only">Filter participants</span>
            <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
              <AppIcon name="search" class="h-4 w-4" />
            </span>
            <input
              v-model="rosterSearch"
              type="search"
              placeholder="Filter by Name or Role..."
              class="block h-9 w-full rounded-pill border border-surface-border bg-surface-subtle pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <nav class="-mb-px grid grid-cols-4 border-b border-surface-border/60">
            <button
              v-for="t in orgTabs"
              :key="t.id"
              type="button"
              class="border-b-2 py-2 text-center text-sm font-semibold transition-colors"
              :class="orgTab === t.id ? 'border-brand-400 text-brand-700' : 'border-transparent text-ink-subtle hover:text-ink'"
              @click="orgTab = t.id"
            >
              {{ t.label }}
            </button>
          </nav>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="rounded-pill px-3 py-1 text-xs font-semibold transition-colors"
              :class="roleFilter === 'all' ? 'bg-brand-400 text-white' : 'bg-surface-muted text-ink-subtle hover:bg-surface-border'"
              @click="roleFilter = 'all'"
            >
              All ({{ roleChipCounts.all }})
            </button>
            <button
              type="button"
              class="rounded-pill px-3 py-1 text-xs font-semibold transition-colors"
              :class="roleFilter === 'organizer' ? 'bg-brand-400 text-white' : 'bg-surface-muted text-ink-subtle hover:bg-surface-border'"
              @click="roleFilter = 'organizer'"
            >
              Organizer ({{ roleChipCounts.organizer }})
            </button>
            <button
              type="button"
              class="rounded-pill px-3 py-1 text-xs font-semibold transition-colors"
              :class="roleFilter === 'attendee' ? 'bg-brand-400 text-white' : 'bg-surface-muted text-ink-subtle hover:bg-surface-border'"
              @click="roleFilter = 'attendee'"
            >
              Attendee ({{ roleChipCounts.attendee }})
            </button>
          </div>
        </div>

        <ul class="flex-1 overflow-y-auto px-2.5 py-2">
          <li v-for="(p, i) in filteredRoster" :key="i">
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left hover:bg-surface-subtle"
              :class="i === 0 && roleFilter === 'all' && orgTab === 'kollab' && 'bg-brand-50/60'"
              @click="openVerify(p)"
            >
              <span :class="[p.tone, 'grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-semibold text-white']">
                {{ p.initials }}
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-semibold leading-tight text-ink">{{ p.name }}</p>
                <p class="mt-0.5 truncate text-xs text-ink-faint">{{ p.role }}</p>
              </div>
              <span
                :class="[
                  'shrink-0 rounded-pill px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]',
                  p.status === 'organizer'
                    ? 'bg-brand-400 text-white'
                    : 'bg-brand-100 text-brand-700',
                ]"
              >
                {{ p.status === 'organizer' ? 'Organizer' : 'Attended' }}
              </span>
            </button>
          </li>
          <li v-if="filteredRoster.length === 0" class="px-2.5 py-6 text-center text-xs text-ink-faint">
            No participants match these filters.
          </li>
        </ul>

        <footer class="border-t border-surface-border/60 bg-white px-5 py-4">
          <button
            type="button"
            class="inline-flex w-full items-center justify-center rounded-pill bg-brand-400 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500"
            @click="filteredRoster[0] && openVerify(filteredRoster[0])"
          >
            Validate
          </button>
        </footer>
      </div>
    </AdminDrawer>

    <BaseModal :open="!!verifyFor" labelled-by="verify-title" @close="verifyFor = null">
      <form class="flex flex-col" @submit.prevent="submitVerify">
        <header class="flex items-start justify-between gap-4 px-7 pt-7">
          <div>
            <h2 id="verify-title" class="text-xl font-semibold text-ink">Verify Event Participation</h2>
            <p v-if="verifyFor" class="mt-1 text-sm text-ink-subtle">
              {{ verifyFor.participant }} · {{ verifyFor.event.name }}
            </p>
          </div>
          <button
            type="button"
            class="grid h-9 w-9 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="verifyFor = null"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>
        <div class="space-y-4 px-7 py-5">
          <div>
            <p class="mb-1.5 text-xs font-semibold text-ink-subtle">Group Photo</p>
            <label class="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-surface-border bg-surface-subtle/50 px-4 py-6 text-center hover:border-brand-200 hover:bg-brand-50/40">
              <span class="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-brand-500">
                <AppIcon name="plus" class="h-4 w-4" />
              </span>
              <span class="text-sm font-medium text-ink">Drag and drop or click to upload</span>
              <span class="text-xs text-ink-faint">PNG, JPG up to 8MB</span>
              <input type="file" accept="image/*" class="sr-only" />
            </label>
          </div>
          <div>
            <p class="mb-1.5 text-xs font-semibold text-ink-subtle">Receipt</p>
            <label class="flex cursor-pointer items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
              <AppIcon name="plus" class="h-4 w-4" />
              Upload payment receipt
              <input type="file" accept="image/*,application/pdf" class="sr-only" />
            </label>
          </div>
          <div>
            <p class="mb-1.5 text-xs font-semibold text-ink-subtle">Optional Note</p>
            <textarea
              rows="3"
              class="block w-full resize-none rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              placeholder="Anything else we should know?"
            />
          </div>
        </div>
        <footer class="flex items-center justify-end gap-3 border-t border-surface-border/70 bg-surface-subtle/50 px-7 py-4">
          <button
            type="button"
            class="rounded-pill border border-surface-border bg-white px-5 py-2 text-sm font-semibold text-ink-subtle hover:border-ink/30 hover:text-ink"
            @click="verifyFor = null"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="rounded-pill bg-brand-400 px-5 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500"
          >
            Submit Proof
          </button>
        </footer>
      </form>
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
