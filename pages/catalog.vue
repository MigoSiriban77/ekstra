<script setup lang="ts">
useHead({
  title: 'Catalog · eKstra',
})

type Product = {
  id: string
  name: string
  description: string
  points: number
  badge?: 'NEW ARRIVAL' | 'BEST SELLER' | 'LIMITED EDITION'
  kind: 'backpack' | 'watch' | 'shoes' | 'shirt' | 'cookset' | 'canteen'
  tone: string
}

const products: Product[] = [
  {
    id: 'summit-pro',
    name: 'Summit Pro Hiking Pack',
    description:
      'Lightweight and durable for long hauls. Features advanced airflow back panel and 45L capacity with modular attachments.',
    points: 2500,
    badge: 'NEW ARRIVAL',
    kind: 'backpack',
    tone: 'bg-gradient-to-br from-slate-700 to-slate-900 text-slate-200',
  },
  {
    id: 'velo-pulse',
    name: 'Velo-Pulse Sport Watch',
    description:
      'Track your metrics with precision. GPS enabled with heart rate monitoring, VO2 max estimation and 7-day battery.',
    points: 4800,
    kind: 'watch',
    tone: 'bg-gradient-to-br from-zinc-800 to-zinc-900 text-zinc-200',
  },
  {
    id: 'trailblazer',
    name: 'Trailblazer Running Shoes',
    description:
      'Engineered for speed and comfort on any terrain. Breathable mesh and reactive foam cushioning for peak performance.',
    points: 3200,
    badge: 'BEST SELLER',
    kind: 'shoes',
    tone: 'bg-gradient-to-br from-emerald-700 to-emerald-900 text-emerald-100',
  },
  {
    id: 'aero-dry',
    name: 'Aero-Dry Fitness Tee',
    description:
      'Moisture-wicking technology keeps you cool and focused. Ergonomic seams for completely unrestricted movement.',
    points: 850,
    kind: 'shirt',
    tone: 'bg-gradient-to-br from-brand-500 to-brand-700 text-brand-100',
  },
  {
    id: 'titanium-cookset',
    name: 'Titanium Camping Cookset',
    description:
      'Ultra-lightweight titanium for the minimalist camper. Includes pot, pan, and collapsible titanium spork.',
    points: 5500,
    badge: 'LIMITED EDITION',
    kind: 'cookset',
    tone: 'bg-gradient-to-br from-stone-500 to-stone-700 text-stone-100',
  },
  {
    id: 'hydro-guard',
    name: 'Hydro-Guard 1L Canteen',
    description:
      'Double-wall vacuum insulation. Keeps drinks cold for 24 hours or hot for 12 hours. Rugged powder coat finish.',
    points: 1200,
    kind: 'canteen',
    tone: 'bg-gradient-to-br from-teal-700 to-teal-900 text-teal-100',
  },
]

const search = ref('')
const category = ref('Select Category...')
const sort = ref('Sort by Points')
const availability = ref('Date Added')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  let list = products
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    )
  }
  if (sort.value === 'Low to High') list = [...list].sort((a, b) => a.points - b.points)
  if (sort.value === 'High to Low') list = [...list].sort((a, b) => b.points - a.points)
  return list
})

const balance = 12450
const activeProduct = ref<Product | null>(null)
const lastRedeemed = ref<string | null>(null)
const showSuggest = ref(false)
const lastSuggested = ref<string | null>(null)

function openRedeem(p: Product) {
  activeProduct.value = p
}

function closeRedeem() {
  activeProduct.value = null
}

function onRedeem(_selected: string[]) {
  if (activeProduct.value) {
    lastRedeemed.value = activeProduct.value.name
    setTimeout(() => (lastRedeemed.value = null), 4000)
  }
  closeRedeem()
}

function onSuggested({ productLink }: { productLink: string; reason: string }) {
  showSuggest.value = false
  try {
    lastSuggested.value = new URL(productLink).hostname
  } catch {
    lastSuggested.value = 'Your suggestion'
  }
  setTimeout(() => (lastSuggested.value = null), 4000)
}
</script>

<template>
  <div class="space-y-6">
    <header class="flex flex-wrap items-start justify-between gap-4">
      <div class="max-w-2xl">
        <h1 class="text-2xl font-bold text-ink">Rewards Catalog</h1>
        <p class="mt-2 text-sm text-ink-subtle">
          Redeem your hard-earned Kinetic Points for premium gear and exclusive
          experiences curated for your active lifestyle.
        </p>
      </div>
      <div
        class="card flex items-center gap-3 px-4 py-2.5"
      >
        <span
          class="grid h-9 w-9 place-items-center rounded-full bg-brand-50 text-brand-500"
        >
          <AppIcon name="lightning" class="h-4 w-4" />
        </span>
        <div class="text-right">
          <p class="text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-faint">
            Your Balance
          </p>
          <p class="text-lg font-bold leading-none text-ink">
            {{ balance.toLocaleString() }}
            <span class="text-xs font-semibold text-ink-faint">PTS</span>
          </p>
        </div>
      </div>
    </header>

    <div class="flex flex-wrap items-center gap-3">
      <div class="flex-1 min-w-0">
        <CatalogFilters
          v-model:search="search"
          v-model:category="category"
          v-model:sort="sort"
          v-model:availability="availability"
        />
      </div>
      <button
        type="button"
        class="inline-flex shrink-0 items-center gap-2 rounded-pill bg-brand-400 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(24,163,236,0.3)] transition-colors hover:bg-brand-500"
        @click="showSuggest = true"
      >
        <AppIcon name="plus" class="h-3.5 w-3.5" />
        Suggest an Item
      </button>
    </div>

    <div
      v-if="filtered.length"
      class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <CatalogProductCard
        v-for="product in filtered"
        :key="product.id"
        :name="product.name"
        :description="product.description"
        :points="product.points"
        :badge="product.badge ?? null"
        :kind="product.kind"
        :tone="product.tone"
        @redeem="openRedeem(product)"
      />
    </div>

    <div
      v-else
      class="card grid place-items-center p-10 text-center"
    >
      <p class="text-sm text-ink-subtle">
        No rewards match your search. Try a different keyword.
      </p>
    </div>

    <ChoosePointsModal
      :open="!!activeProduct"
      :product-name="activeProduct?.name ?? ''"
      :points-required="activeProduct?.points ?? 0"
      @close="closeRedeem"
      @submit="onRedeem"
    />

    <SuggestItemModal
      :open="showSuggest"
      @close="showSuggest = false"
      @submit="onSuggested"
    />

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="lastRedeemed || lastSuggested"
        class="fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg"
      >
        <span
          class="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-emerald-600"
        >
          <AppIcon name="check" class="h-4 w-4" />
        </span>
        <div class="text-sm">
          <template v-if="lastRedeemed">
            <p class="font-semibold text-ink">Redeemed</p>
            <p class="text-ink-subtle">"{{ lastRedeemed }}" is on its way.</p>
          </template>
          <template v-else>
            <p class="font-semibold text-ink">Suggestion received</p>
            <p class="text-ink-subtle">
              Thanks — we'll review {{ lastSuggested }} shortly.
            </p>
          </template>
        </div>
      </div>
    </Transition>
  </div>
</template>
