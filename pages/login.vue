<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Sign in · eKstra' })

const { signIn } = useAuth()

const email = ref('')
const password = ref('')
const remember = ref(true)
const showPassword = ref(false)
const submitting = ref(false)
const error = ref<string | null>(null)

const emailValid = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))
const canSubmit = computed(
  () => emailValid.value && password.value.length >= 6 && !submitting.value
)

async function onSubmit() {
  if (!canSubmit.value) return
  submitting.value = true
  error.value = null
  try {
    await signIn(email.value, password.value)
    await navigateTo('/')
  } catch (e: unknown) {
    error.value = e instanceof Error ? e.message : 'Unable to sign in. Try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-canvas">
    <main class="flex flex-1 items-center justify-center px-6 py-12">
      <div class="w-full max-w-md">
        <div class="flex flex-col items-center text-center">
          <LogoLockup orientation="stacked" size="xl" />
          <h1 class="mt-8 text-3xl font-extrabold tracking-tight text-ink" style="letter-spacing: -0.02em;">
            Welcome to eKstra
          </h1>
          <p class="mt-2 text-sm text-ink-faint">
            Sign in to continue tracking your activities and rewards.
          </p>
        </div>

        <form
          class="mt-8 space-y-5 rounded-2xl bg-surface-card p-7 shadow-card"
          @submit.prevent="onSubmit"
        >
          <div
            v-if="error"
            class="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700"
            role="alert"
          >
            <AppIcon name="alert-triangle" class="mt-0.5 h-4 w-4 shrink-0" />
            <p>{{ error }}</p>
          </div>

          <FormField label="Email" required>
            <label class="relative block">
              <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
              </span>
              <input
                v-model.trim="email"
                type="email"
                autocomplete="email"
                required
                placeholder="you@company.com"
                class="block w-full rounded-xl border border-surface-border bg-white py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
            </label>
          </FormField>

          <div>
            <div class="mb-1.5 flex items-center justify-between gap-2">
              <span class="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                Password
                <span class="text-brand-400" aria-hidden="true">*</span>
              </span>
              <NuxtLink
                to="/forgot-password"
                class="text-xs font-semibold text-brand-500 hover:text-brand-700"
              >
                Forgot password?
              </NuxtLink>
            </div>
            <label class="relative block">
              <span class="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-ink-faint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V8a4 4 0 018 0v3" />
                </svg>
              </span>
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="current-password"
                required
                minlength="6"
                placeholder="Enter your password"
                class="block w-full rounded-xl border border-surface-border bg-white py-2.5 pl-9 pr-10 text-sm text-ink placeholder:text-ink-faint focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
              />
              <button
                type="button"
                class="absolute inset-y-0 right-2 grid w-7 place-items-center rounded-md text-ink-faint hover:text-ink"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                <svg v-if="showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true">
                  <path d="M3 3l18 18" />
                  <path d="M10.6 6.1A10.4 10.4 0 0112 6c5 0 9 4 10 6a13.2 13.2 0 01-4.1 4.6" />
                  <path d="M6.1 10.6A13.2 13.2 0 002 12c1 2 5 6 10 6 1.2 0 2.3-.2 3.3-.6" />
                  <path d="M14.1 14.1a3 3 0 01-4.2-4.2" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4" aria-hidden="true">
                  <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            </label>
          </div>

          <label class="inline-flex cursor-pointer items-center gap-2 text-sm text-ink-subtle">
            <input
              v-model="remember"
              type="checkbox"
              class="h-4 w-4 rounded border-surface-border text-brand-400 focus:ring-brand-200"
            />
            Remember me for 30 days
          </label>

          <button
            type="submit"
            :disabled="!canSubmit"
            class="inline-flex w-full items-center justify-center gap-2 rounded-pill bg-brand-400 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,170,212,0.3)] transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:bg-ink-faint disabled:shadow-none"
          >
            <span v-if="submitting" class="inline-block h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
            {{ submitting ? 'Signing in…' : 'Sign in' }}
          </button>

          <p class="rounded-xl bg-brand-50/70 px-3.5 py-2.5 text-center text-xs text-ink-subtle">
            Demo account:
            <span class="font-semibold text-ink">demo@ekstra.app</span> /
            <span class="font-semibold text-ink">ekstra123</span>
          </p>
        </form>

        <p class="mt-6 text-center text-sm text-ink-subtle">
          Don't have an account?
          <NuxtLink to="/signup" class="font-semibold text-brand-500 hover:text-brand-700">
            Request access
          </NuxtLink>
        </p>
      </div>
    </main>

    <footer class="border-t border-surface-border/70 bg-white/70 px-6 py-4 text-center text-xs text-ink-faint">
      © {{ new Date().getFullYear() }} eKstra · All rights reserved
    </footer>
  </div>
</template>
