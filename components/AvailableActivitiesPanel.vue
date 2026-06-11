<script setup lang="ts">
type Category =
  | 'Athletics'
  | 'Wellness'
  | 'Recreation'
  | 'Sports Science'

type Activity = {
  title: string
  category: Category
  date: string
  joiners: number
  icon: 'dumbbell' | 'palette' | 'book-open' | 'lightning'
  iconBg: string
  iconColor: string
  dayIndex: number
}

const activities: Activity[] = [
  {
    title: 'Elite Marathon Training',
    category: 'Athletics',
    date: 'Oct 14',
    joiners: 12,
    icon: 'dumbbell',
    iconBg: 'bg-ink',
    iconColor: 'text-white',
    dayIndex: 0,
  },
  {
    title: 'Advanced Power Yoga',
    category: 'Wellness',
    date: 'Oct 15',
    joiners: 8,
    icon: 'palette',
    iconBg: 'bg-sky-100',
    iconColor: 'text-sky-600',
    dayIndex: 1,
  },
  {
    title: 'Community 5K Fun Run',
    category: 'Recreation',
    date: 'Oct 18',
    joiners: 28,
    icon: 'lightning',
    iconBg: 'bg-ink',
    iconColor: 'text-white',
    dayIndex: 4,
  },
  {
    title: 'Sports Recovery & Biohacking Seminar',
    category: 'Sports Science',
    date: 'Oct 20',
    joiners: 15,
    icon: 'book-open',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    dayIndex: 6,
  },
  {
    title: 'Community 5K Fun Run',
    category: 'Recreation',
    date: 'Oct 22',
    joiners: 9,
    icon: 'lightning',
    iconBg: 'bg-ink',
    iconColor: 'text-white',
    dayIndex: 3,
  },
  {
    title: 'Sports Recovery & Biohacking Seminar',
    category: 'Sports Science',
    date: 'Oct 25',
    joiners: 6,
    icon: 'book-open',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    dayIndex: 5,
  },
]

const categoryClass: Record<Category, string> = {
  Athletics: 'bg-emerald-100 text-emerald-700',
  Wellness: 'bg-violet-100 text-violet-700',
  Recreation: 'bg-amber-100 text-amber-700',
  'Sports Science': 'bg-emerald-100 text-emerald-700',
}

const calendarAccent: Record<Category, string> = {
  Athletics: 'bg-emerald-500',
  Wellness: 'bg-violet-500',
  Recreation: 'bg-amber-500',
  'Sports Science': 'bg-orange-500',
}

const view = ref<'list' | 'calendar'>('list')
const selectedCategory = ref('Select Category...')

const filterCategories = [
  'All Categories',
  'Hiking',
  'Running',
  'Fitness',
  'Water Sports',
  'Accessories',
  'Cycling',
  'Yoga',
  'Climbing',
  'Team Sports',
]

const categoryOpen = ref(false)
const categoryRef = ref<HTMLElement | null>(null)

function pickCategory(value: string) {
  selectedCategory.value = value === 'All Categories' ? 'Select Category...' : value
  categoryOpen.value = false
}

function onDocClick(e: MouseEvent) {
  if (
    categoryRef.value &&
    e.target instanceof Node &&
    !categoryRef.value.contains(e.target)
  ) {
    categoryOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))

const weekDays = [
  { label: 'Mon', date: 14 },
  { label: 'Tue', date: 15 },
  { label: 'Wed', date: 16, today: true },
  { label: 'Thu', date: 17 },
  { label: 'Fri', date: 18 },
  { label: 'Sat', date: 19 },
  { label: 'Sun', date: 20 },
]

const calendarEvents: { dayIndex: number; title: string; category: Category; rsvp?: boolean }[] = [
  { dayIndex: 0, title: 'HIIT Circuit · Peak Intensity', category: 'Athletics', rsvp: true },
  { dayIndex: 1, title: 'Power Yoga & Mobility', category: 'Wellness', rsvp: true },
  { dayIndex: 3, title: 'Social Padel Tournament', category: 'Recreation', rsvp: true },
  { dayIndex: 6, title: 'Tennis Technique Workshop', category: 'Sports Science', rsvp: true },
]

function eventsForDay(i: number) {
  return calendarEvents.filter((e) => e.dayIndex === i)
}

const emit = defineEmits<{
  (e: 'create'): void
  (e: 'flake', title: string): void
}>()
</script>

<template>
  <section class="card p-7">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 class="text-lg font-semibold text-ink">Available Activities</h2>
        <p class="mt-1 text-sm text-ink-subtle">
          Curated based on your professional interests and goals.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <div
          class="inline-flex items-center rounded-pill bg-surface-muted p-1 text-sm font-medium text-ink-subtle"
        >
          <button
            type="button"
            class="rounded-pill px-4 py-1.5 transition-colors"
            :class="
              view === 'list'
                ? 'bg-white text-ink shadow-sm'
                : 'hover:text-ink'
            "
            @click="view = 'list'"
          >
            List
          </button>
          <button
            type="button"
            class="rounded-pill px-4 py-1.5 transition-colors"
            :class="
              view === 'calendar'
                ? 'bg-white text-ink shadow-sm'
                : 'hover:text-ink'
            "
            @click="view = 'calendar'"
          >
            Calendar
          </button>
        </div>

        <div ref="categoryRef" class="relative">
          <button
            type="button"
            class="inline-flex w-[200px] items-center justify-between gap-2 rounded-pill border border-surface-border bg-white px-4 py-2 text-sm font-medium text-ink-subtle transition-colors hover:border-brand-200 hover:text-ink"
            :class="categoryOpen && 'border-brand-200 text-ink'"
            @click="categoryOpen = !categoryOpen"
          >
            <span class="truncate">{{ selectedCategory }}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-3.5 w-3.5 shrink-0 transition-transform"
              :class="categoryOpen && 'rotate-180'"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <ul
            v-if="categoryOpen"
            class="absolute right-0 top-full z-20 mt-2 w-[220px] overflow-hidden rounded-xl border border-surface-border bg-white py-1 shadow-lg"
          >
            <li
              v-for="c in filterCategories"
              :key="c"
              class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink"
              :class="
                (selectedCategory === c || (c === 'All Categories' && selectedCategory === 'Select Category...')) &&
                'bg-brand-50/60 text-brand-700'
              "
              @click="pickCategory(c)"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-current opacity-50" aria-hidden="true" />
              {{ c }}
            </li>
          </ul>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-pill bg-brand-400 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500"
          @click="emit('create')"
        >
          <AppIcon name="plus" class="h-3.5 w-3.5" />
          Create Event
        </button>
      </div>
    </header>

    <ul v-if="view === 'list'" class="mt-6 space-y-3">
      <li
        v-for="(item, i) in activities"
        :key="i"
        class="flex items-center gap-4 rounded-2xl border border-surface-border/60 bg-surface-subtle/40 px-4 py-3.5"
      >
        <span
          :class="[
            'grid h-11 w-11 shrink-0 place-items-center rounded-xl',
            item.iconBg,
            item.iconColor,
          ]"
        >
          <AppIcon :name="item.icon" class="h-5 w-5" />
        </span>

        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-[15px] font-semibold text-ink">{{ item.title }}</h3>
            <span
              :class="[
                'rounded-pill px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em]',
                categoryClass[item.category],
              ]"
            >
              {{ item.category }}
            </span>
          </div>
          <div
            class="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-subtle"
          >
            <span class="inline-flex items-center gap-1">
              <AppIcon name="calendar" class="h-3 w-3" />
              {{ item.date }}
            </span>
            <span>{{ item.joiners }} Joiners</span>
          </div>
        </div>

        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            class="rounded-pill border border-surface-border bg-white px-4 py-1.5 text-xs font-semibold text-ink-subtle transition-colors hover:border-amber-400 hover:text-amber-600"
            @click="emit('flake', item.title)"
          >
            Flake
          </button>
          <button
            type="button"
            class="rounded-pill bg-brand-400 px-5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-500"
          >
            Join
          </button>
        </div>
      </li>
    </ul>

    <div
      v-else
      class="mt-6 overflow-hidden rounded-2xl border border-surface-border/60 bg-surface-subtle/40"
    >
      <div class="grid grid-cols-7 divide-x divide-surface-border/60">
        <div
          v-for="(d, i) in weekDays"
          :key="`h${i}`"
          class="px-3 py-3 text-center"
          :class="d.today ? 'bg-white/70' : ''"
        >
          <p
            class="text-[10px] font-semibold uppercase tracking-[0.12em]"
            :class="d.today ? 'text-brand-500' : 'text-ink-faint'"
          >
            {{ d.label }}
          </p>
          <p
            class="mt-1 text-lg font-semibold"
            :class="d.today ? 'text-brand-500' : 'text-ink'"
          >
            {{ d.date }}
          </p>
        </div>
      </div>
      <div
        class="grid min-h-[260px] grid-cols-7 divide-x divide-surface-border/60 border-t border-surface-border/60"
      >
        <div
          v-for="(d, i) in weekDays"
          :key="`c${i}`"
          class="space-y-2 p-2.5"
          :class="d.today ? 'bg-white/70' : ''"
        >
          <article
            v-for="(ev, j) in eventsForDay(i)"
            :key="`ev-${i}-${j}`"
            class="relative overflow-hidden rounded-xl bg-white p-3 shadow-sm ring-1 ring-surface-border/60"
          >
            <span
              :class="[
                'absolute inset-y-0 left-0 w-1',
                calendarAccent[ev.category],
              ]"
              aria-hidden="true"
            />
            <p
              :class="[
                'inline-block rounded-pill px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em]',
                categoryClass[ev.category],
              ]"
            >
              {{ ev.category }}
            </p>
            <h4 class="mt-2 text-xs font-semibold leading-snug text-ink">
              {{ ev.title }}
            </h4>
            <button
              v-if="ev.rsvp"
              type="button"
              class="mt-2 inline-flex items-center gap-1 rounded-pill bg-brand-50 px-2.5 py-1 text-[10px] font-semibold text-brand-700 transition-colors hover:bg-brand-100"
            >
              <AppIcon name="check" class="h-2.5 w-2.5" />
              RSVP
            </button>
          </article>
          <div
            v-if="d.today && eventsForDay(i).length === 0"
            class="grid h-full min-h-[120px] place-items-center"
          >
            <span
              class="grid h-9 w-9 place-items-center rounded-full bg-white text-ink-faint shadow-sm ring-1 ring-surface-border/60"
              aria-hidden="true"
            >
              <AppIcon name="calendar" class="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
