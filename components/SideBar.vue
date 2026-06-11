<script setup lang="ts">
type IconName =
  | 'home'
  | 'calendar-grid'
  | 'shopping-bag'
  | 'shield'
  | 'calendar'
  | 'check-square'
  | 'package'
  | 'inbox'
  | 'trophy'

type Leaf = { to: string; label: string; icon: IconName }
type Group = { label: string; icon: IconName; children: Leaf[] }

const items: Array<Leaf | Group> = [
  { to: '/', label: 'Homepage', icon: 'home' },
  { to: '/activities', label: 'Activities', icon: 'calendar-grid' },
  { to: '/catalog', label: 'Catalog', icon: 'shopping-bag' },
  {
    label: 'Admin',
    icon: 'shield',
    children: [
      { to: '/admin/events', label: 'Events', icon: 'calendar' },
      { to: '/admin/validations', label: 'Validations', icon: 'check-square' },
      { to: '/admin/inventory', label: 'Inventory', icon: 'package' },
      { to: '/admin/requests', label: 'Requests', icon: 'inbox' },
      { to: '/admin/leaderboard', label: 'Leaderboard', icon: 'trophy' },
    ],
  },
]

const route = useRoute()
const { session, signOut } = useAuth()
const adminOpen = ref(route.path.startsWith('/admin'))
watch(
  () => route.path,
  (p) => {
    if (p.startsWith('/admin')) adminOpen.value = true
  }
)

function isGroup(item: Leaf | Group): item is Group {
  return (item as Group).children !== undefined
}
</script>

<template>
  <aside
    class="sticky top-0 hidden h-screen w-60 shrink-0 flex-col bg-[#0E1525] px-4 py-6 text-slate-300 lg:flex"
  >
    <NuxtLink to="/" class="px-2">
      <LogoLockup size="md" tone="dark" />
    </NuxtLink>

    <nav class="mt-8 flex flex-col gap-1 overflow-y-auto pr-1">
      <template v-for="item in items" :key="isGroup(item) ? item.label : item.to">
        <NuxtLink
          v-if="!isGroup(item)"
          :to="item.to"
          class="group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          active-class="!bg-white/[0.06] !text-brand-400 before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-r-full before:bg-brand-400"
          exact-active-class="!bg-white/[0.06] !text-brand-400 before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-r-full before:bg-brand-400"
        >
          <span class="grid h-5 w-5 place-items-center">
            <SideBarIcon :name="item.icon" />
          </span>
          <span>{{ item.label }}</span>
        </NuxtLink>

        <div v-else class="mt-1">
          <button
            type="button"
            class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            :class="route.path.startsWith('/admin') && 'bg-white/[0.06] text-brand-400'"
            :aria-expanded="adminOpen"
            @click="adminOpen = !adminOpen"
          >
            <span class="grid h-5 w-5 place-items-center">
              <SideBarIcon :name="item.icon" />
            </span>
            <span class="flex-1 text-left">{{ item.label }}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="h-3.5 w-3.5 transition-transform"
              :class="adminOpen && 'rotate-180'"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <Transition
            enter-active-class="transition duration-150 ease-out"
            enter-from-class="opacity-0 -translate-y-1"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0"
          >
            <ul v-if="adminOpen" class="ml-3 mt-1 space-y-1 border-l border-white/10 pl-3">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink
                  :to="child.to"
                  class="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
                  active-class="!bg-white/[0.06] !text-brand-400"
                  exact-active-class="!bg-white/[0.06] !text-brand-400"
                >
                  <span class="grid h-4 w-4 place-items-center text-slate-500 group-[.router-link-active]:text-brand-400">
                    <SideBarIcon :name="child.icon" small />
                  </span>
                  {{ child.label }}
                </NuxtLink>
              </li>
            </ul>
          </Transition>
        </div>
      </template>
    </nav>

    <div class="mt-auto flex items-center gap-2 rounded-xl bg-white/[0.04] p-2.5">
      <div
        class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-semibold text-white"
      >
        {{ session?.initials ?? 'AR' }}
      </div>
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-semibold text-white">
          {{ session?.name ?? 'Alex Rivera' }}
        </p>
        <p class="truncate text-xs text-slate-400">
          {{ session?.email ?? 'Senior Architect' }}
        </p>
      </div>
      <button
        type="button"
        class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-slate-400 transition-colors hover:bg-white/10 hover:text-rose-400"
        aria-label="Log out"
        title="Log out"
        @click="signOut"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true">
          <path d="M9 4H5a2 2 0 00-2 2v12a2 2 0 002 2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      </button>
    </div>
  </aside>
</template>
