<script setup lang="ts">
useHead({ title: 'Global Leaderboard · Admin · eKstra' })

type User = {
  rank: number
  initials: string
  tone: string
  name: string
  lp: number
  gil: number
  xp: number
  totalPoints: number
}

const users: User[] = [
  { rank: 1, initials: 'AS', tone: 'bg-amber-400', name: 'Alex M. Sterling', lp: 4200, gil: 12500, xp: 3100, totalPoints: 19800 },
  { rank: 2, initials: 'SV', tone: 'bg-sky-400', name: 'Sarah Vance', lp: 3950, gil: 11200, xp: 3800, totalPoints: 18950 },
  { rank: 3, initials: 'DK', tone: 'bg-violet-400', name: 'David Kim', lp: 4100, gil: 10800, xp: 2900, totalPoints: 17800 },
  { rank: 4, initials: 'ER', tone: 'bg-emerald-400', name: 'Elena Rodriguez', lp: 3400, gil: 9900, xp: 4200, totalPoints: 17500 },
  { rank: 5, initials: 'JT', tone: 'bg-sky-400', name: 'Jordan Thyme', lp: 3100, gil: 10100, xp: 3600, totalPoints: 16800 },
  { rank: 6, initials: 'NP', tone: 'bg-amber-400', name: 'Nina Patel', lp: 4500, gil: 13000, xp: 3400, totalPoints: 20900 },
  { rank: 7, initials: 'ML', tone: 'bg-violet-400', name: 'Marcus Lee', lp: 3700, gil: 11500, xp: 3200, totalPoints: 18400 },
  { rank: 8, initials: 'LC', tone: 'bg-emerald-400', name: 'Leila Chen', lp: 4000, gil: 12300, xp: 3700, totalPoints: 19000 },
  { rank: 9, initials: 'OM', tone: 'bg-sky-400', name: 'Oscar Martinez', lp: 3600, gil: 10700, xp: 4000, totalPoints: 17200 },
  { rank: 10, initials: 'ZF', tone: 'bg-violet-400', name: 'Zara W. Finch', lp: 4200, gil: 11800, xp: 3900, totalPoints: 19600 },
  { rank: 11, initials: 'KS', tone: 'bg-amber-400', name: 'Kevin J. Smith', lp: 3750, gil: 10900, xp: 3300, totalPoints: 18100 },
  { rank: 12, initials: 'TW', tone: 'bg-emerald-400', name: 'Tina Wong', lp: 4300, gil: 12500, xp: 3800, totalPoints: 19300 },
]

const rangeWeekly = ref<'weekly' | 'all-time'>('all-time')
const auditing = ref<User | null>(null)

type Currency = 'LP' | 'MP' | 'GIL' | 'Mana'
const currency = ref<Currency>('MP')
const currencies: Currency[] = ['LP', 'MP', 'GIL', 'Mana']

const auditSearch = ref('')
const auditRange = ref('Last 30 Days')
const auditCategory = ref('All Categories')

type TxnIcon = 'trophy' | 'sparkles' | 'gift' | 'shopping-bag' | 'lightning'
type Txn = {
  id: string
  icon: TxnIcon
  tone: string
  title: string
  meta: string
  amount: number
  date: string
}
const txns: Txn[] = [
  { id: '1', icon: 'trophy', tone: 'bg-emerald-100 text-emerald-600', title: 'Skill Badge', meta: 'Athletic Navigator awarded', amount: 250, date: 'Oct 14 · 09:42' },
  { id: '2', icon: 'sparkles', tone: 'bg-brand-100 text-brand-600', title: 'Challenge Completion', meta: 'Velocity Pacer · weekly', amount: 420, date: 'Oct 13 · 18:05' },
  { id: '3', icon: 'gift', tone: 'bg-violet-100 text-violet-600', title: 'Daily Quest', meta: 'Streak +5 · evening run', amount: 60, date: 'Oct 12 · 21:30' },
  { id: '4', icon: 'shopping-bag', tone: 'bg-rose-100 text-rose-600', title: 'Marketplace Purchase', meta: 'Hydro-Guard 1L Canteen', amount: -150, date: 'Oct 11 · 14:18' },
  { id: '5', icon: 'gift', tone: 'bg-violet-100 text-violet-600', title: 'Daily Quest', meta: 'Streak +4 · breakwork', amount: 60, date: 'Oct 10 · 07:11' },
]

const totalByCurrency: Record<Currency, number> = { LP: 18420, MP: 24850, GIL: 41200, Mana: 9120 }
const trendByCurrency: Record<Currency, number> = { LP: 4.2, MP: 5.6, GIL: 1.1, Mana: -1.4 }

const filteredTxns = computed(() => {
  const q = auditSearch.value.trim().toLowerCase()
  if (!q) return txns
  return txns.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.meta.toLowerCase().includes(q)
  )
})
</script>

<template>
  <div class="space-y-6">
    <AdminPageHeader
      title="Global Leaderboard"
      crumb="Leaderboard"
      description="Track the highest-performing participants across all activities and points programs."
    />

    <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Total Participants</p>
          <p class="mt-2 text-3xl font-bold text-ink">12,482</p>
          <p class="mt-1 text-xs text-emerald-600">+5.2%</p>
        </div>
      </article>
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">GIL Distributed</p>
          <p class="mt-2 text-3xl font-bold text-ink">4.2M</p>
          <p class="mt-1 text-xs text-ink-faint">Across all events</p>
        </div>
      </article>
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Avg. Mana Points</p>
          <p class="mt-2 text-3xl font-bold text-ink">842</p>
          <p class="mt-1 text-xs text-ink-faint">Per active user</p>
        </div>
      </article>
      <article class="card flex items-start justify-between p-5">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Active Challenges</p>
          <p class="mt-2 text-3xl font-bold text-ink">24</p>
          <p class="mt-1 text-xs text-emerald-600">Trending</p>
        </div>
      </article>
    </section>

    <section class="card overflow-hidden p-0">
      <div class="flex flex-wrap items-center gap-3 border-b border-surface-border/60 px-6 py-4">
        <h2 class="text-lg font-semibold text-ink">Global Leaderboard</h2>
        <label class="relative ml-auto w-72">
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
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Select Category...
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Sort by Points
        </button>
        <button class="rounded-xl border border-surface-border bg-white px-3.5 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink">
          Date Added
        </button>
        <div class="inline-flex items-center rounded-pill bg-surface-muted p-1 text-sm font-medium text-ink-subtle">
          <button
            type="button"
            class="rounded-pill px-3 py-1 transition-colors"
            :class="rangeWeekly === 'weekly' ? 'bg-white text-ink shadow-sm' : 'hover:text-ink'"
            @click="rangeWeekly = 'weekly'"
          >
            Weekly
          </button>
          <button
            type="button"
            class="rounded-pill px-3 py-1 transition-colors"
            :class="rangeWeekly === 'all-time' ? 'bg-white text-ink shadow-sm' : 'hover:text-ink'"
            @click="rangeWeekly = 'all-time'"
          >
            All Time
          </button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-surface-border/60 text-left text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
              <th class="px-6 py-3">Rank</th>
              <th class="px-3 py-3">User Name</th>
              <th class="px-3 py-3 text-right">LP</th>
              <th class="px-3 py-3 text-right">GIL</th>
              <th class="px-3 py-3 text-right">XP</th>
              <th class="px-6 py-3 text-right">Total Points</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-surface-border/40">
            <tr v-for="u in users" :key="u.rank" class="cursor-pointer hover:bg-surface-subtle/60" @click="auditing = u">
              <td class="px-6 py-3">
                <span
                  class="grid h-7 w-7 place-items-center rounded-full text-xs font-bold"
                  :class="
                    u.rank === 1 ? 'bg-amber-100 text-amber-700' :
                    u.rank === 2 ? 'bg-slate-200 text-slate-700' :
                    u.rank === 3 ? 'bg-orange-100 text-orange-700' :
                    'bg-surface-muted text-ink-subtle'
                  "
                >
                  {{ u.rank }}
                </span>
              </td>
              <td class="px-3 py-3">
                <div class="flex items-center gap-2.5">
                  <span :class="[u.tone, 'grid h-8 w-8 place-items-center rounded-full text-[10px] font-semibold text-white']">
                    {{ u.initials }}
                  </span>
                  <p class="font-semibold text-ink">{{ u.name }}</p>
                </div>
              </td>
              <td class="px-3 py-3 text-right text-ink-subtle">{{ u.lp.toLocaleString() }}</td>
              <td class="px-3 py-3 text-right text-ink-subtle">{{ u.gil.toLocaleString() }}</td>
              <td class="px-3 py-3 text-right text-ink-subtle">{{ u.xp.toLocaleString() }}</td>
              <td class="px-6 py-3 text-right font-bold text-brand-700">{{ u.totalPoints.toLocaleString() }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <AdminPagination
        :showing="users.length"
        :total="12489"
        unit="participants"
        :pages="[1, 2, 3, '…', 1041]"
        :active-page="1"
      />
    </section>

    <AdminDrawer :open="!!auditing" labelled-by="audit-title" @close="auditing = null">
      <div v-if="auditing" class="flex h-full flex-col">
        <header class="flex items-center gap-3 border-b border-surface-border/60 px-5 py-4">
          <span :class="[auditing.tone, 'grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-semibold text-white']">
            {{ auditing.initials }}
          </span>
          <div class="min-w-0 flex-1">
            <h2 id="audit-title" class="truncate text-[15px] font-semibold leading-tight text-ink">
              {{ auditing.name }}
            </h2>
            <p class="truncate text-xs text-ink-faint">Points breakdown &amp; history</p>
          </div>
          <button
            type="button"
            class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-subtle hover:bg-surface-muted hover:text-ink"
            aria-label="Close"
            @click="auditing = null"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-4 w-4"><path d="M6 6l12 12" /><path d="M18 6L6 18" /></svg>
          </button>
        </header>

        <div class="space-y-3 border-b border-surface-border/60 px-5 py-4">
          <label class="relative block">
            <span class="sr-only">Search transactions</span>
            <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
              <AppIcon name="search" class="h-4 w-4" />
            </span>
            <input
              v-model="auditSearch"
              type="search"
              placeholder="Search transactions..."
              class="block h-9 w-full rounded-pill border border-surface-border bg-surface-subtle pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </label>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-pill border border-surface-border bg-white px-3 py-1 text-xs font-medium text-ink-subtle hover:border-brand-200 hover:text-ink"
            >
              <AppIcon name="calendar" class="h-3 w-3" />
              {{ auditRange }}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-3 w-3"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-pill border border-surface-border bg-white px-3 py-1 text-xs font-medium text-ink-subtle hover:border-brand-200 hover:text-ink"
            >
              {{ auditCategory }}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="h-3 w-3"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </div>

          <div class="grid grid-cols-4 gap-1 rounded-pill bg-surface-muted p-1">
            <button
              v-for="c in currencies"
              :key="c"
              type="button"
              class="rounded-pill px-2 py-1.5 text-xs font-semibold transition-colors"
              :class="
                currency === c
                  ? 'bg-white text-ink shadow-sm'
                  : 'text-ink-subtle hover:text-ink'
              "
              @click="currency = c"
            >
              {{ c }}
            </button>
          </div>
        </div>

        <div class="border-b border-surface-border/60 px-5 py-4">
          <div class="rounded-2xl bg-brand-50/70 px-4 py-3">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <p class="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-700/70">
                  Total {{ currency }} Earned
                </p>
                <p class="mt-1 text-3xl font-bold leading-none text-ink">
                  {{ totalByCurrency[currency].toLocaleString() }}
                </p>
              </div>
              <span
                class="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-1 text-[11px] font-bold"
                :class="trendByCurrency[currency] >= 0 ? 'text-emerald-600' : 'text-rose-600'"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="h-3 w-3"
                  :class="trendByCurrency[currency] < 0 && 'rotate-180'"
                >
                  <polyline points="6 15 12 9 18 15" />
                </svg>
                {{ Math.abs(trendByCurrency[currency]).toFixed(1) }}%
              </span>
            </div>
          </div>
        </div>

        <p class="px-5 pb-2 pt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">
          Recent Transactions
        </p>
        <ul class="flex-1 overflow-y-auto px-2.5">
          <li v-for="t in filteredTxns" :key="t.id">
            <div class="flex items-center gap-3 rounded-xl px-2.5 py-2.5 hover:bg-surface-subtle">
              <span
                :class="[t.tone, 'grid h-9 w-9 shrink-0 place-items-center rounded-xl']"
              >
                <AppIcon :name="t.icon" class="h-4 w-4" />
              </span>
              <div class="min-w-0 flex-1">
                <p class="truncate text-sm font-semibold leading-tight text-ink">
                  {{ t.title }}
                </p>
                <p class="mt-0.5 truncate text-xs text-ink-faint">{{ t.meta }}</p>
              </div>
              <div class="text-right">
                <p
                  class="text-sm font-bold leading-tight"
                  :class="t.amount >= 0 ? 'text-emerald-600' : 'text-rose-600'"
                >
                  {{ t.amount >= 0 ? '+' : '' }}{{ t.amount.toLocaleString() }} {{ currency }}
                </p>
                <p class="mt-0.5 text-[10px] text-ink-faint">{{ t.date }}</p>
              </div>
            </div>
          </li>
          <li v-if="filteredTxns.length === 0" class="px-2.5 py-6 text-center text-xs text-ink-faint">
            No transactions match "{{ auditSearch }}"
          </li>
        </ul>

        <footer class="border-t border-surface-border/60 bg-white px-5 py-4">
          <button
            type="button"
            class="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-brand-400 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] hover:bg-brand-500"
          >
            <AppIcon name="arrow-up-right" class="h-3.5 w-3.5" />
            Export Audit Log
          </button>
        </footer>
      </div>
    </AdminDrawer>
  </div>
</template>
