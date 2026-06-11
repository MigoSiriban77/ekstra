<script setup lang="ts">
const search = defineModel<string>('search', { default: '' })
const category = defineModel<string>('category', { default: 'Select Category...' })
const sort = defineModel<string>('sort', { default: 'Sort by Points' })
const availability = defineModel<string>('availability', { default: 'Date Added' })

const categories = [
  'All',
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

const sorts = ['Sort by Points', 'Low to High', 'High to Low', 'Newest', 'Most Popular']
const availabilities = ['Date Added', 'In Stock', 'Limited', 'Pre-order']

const openMenu = ref<'category' | 'sort' | 'availability' | null>(null)

function toggle(menu: typeof openMenu.value) {
  openMenu.value = openMenu.value === menu ? null : menu
}
function pick(menu: 'category' | 'sort' | 'availability', value: string) {
  if (menu === 'category') category.value = value
  if (menu === 'sort') sort.value = value
  if (menu === 'availability') availability.value = value
  openMenu.value = null
}

const wrapperRef = ref<HTMLElement | null>(null)
function onDocClick(e: MouseEvent) {
  if (
    wrapperRef.value &&
    e.target instanceof Node &&
    !wrapperRef.value.contains(e.target)
  ) {
    openMenu.value = null
  }
}
onMounted(() => document.addEventListener('click', onDocClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocClick))
</script>

<template>
  <div
    ref="wrapperRef"
    class="card flex flex-wrap items-center gap-3 p-3"
  >
    <label class="relative flex-1 min-w-[200px]">
      <span class="sr-only">Search catalog</span>
      <span
        class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint"
      >
        <AppIcon name="search" class="h-4 w-4" />
      </span>
      <input
        v-model="search"
        type="search"
        placeholder="Search"
        class="block w-full rounded-xl border border-surface-border bg-surface-subtle py-2 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
      />
    </label>

    <div class="relative">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink min-w-[180px] justify-between"
        @click="toggle('category')"
      >
        {{ category }}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <ul
        v-if="openMenu === 'category'"
        class="absolute left-0 top-full z-20 mt-2 w-full min-w-[180px] overflow-hidden rounded-xl border border-surface-border bg-white py-1 shadow-lg"
      >
        <li
          v-for="c in categories"
          :key="c"
          class="cursor-pointer px-3 py-2 text-sm text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink"
          @click="pick('category', c)"
        >
          {{ c }}
        </li>
      </ul>
    </div>

    <div class="relative">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink min-w-[160px] justify-between"
        @click="toggle('sort')"
      >
        {{ sort }}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <ul
        v-if="openMenu === 'sort'"
        class="absolute left-0 top-full z-20 mt-2 w-full min-w-[160px] overflow-hidden rounded-xl border border-surface-border bg-white py-1 shadow-lg"
      >
        <li
          v-for="s in sorts"
          :key="s"
          class="cursor-pointer px-3 py-2 text-sm text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink"
          @click="pick('sort', s)"
        >
          {{ s }}
        </li>
      </ul>
    </div>

    <div class="relative">
      <button
        type="button"
        class="inline-flex items-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2 text-sm font-medium text-ink-subtle hover:border-brand-200 hover:text-ink min-w-[140px] justify-between"
        @click="toggle('availability')"
      >
        {{ availability }}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <ul
        v-if="openMenu === 'availability'"
        class="absolute right-0 top-full z-20 mt-2 w-full min-w-[140px] overflow-hidden rounded-xl border border-surface-border bg-white py-1 shadow-lg"
      >
        <li
          v-for="a in availabilities"
          :key="a"
          class="cursor-pointer px-3 py-2 text-sm text-ink-subtle transition-colors hover:bg-surface-subtle hover:text-ink"
          @click="pick('availability', a)"
        >
          {{ a }}
        </li>
      </ul>
    </div>
  </div>
</template>
