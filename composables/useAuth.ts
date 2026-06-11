type Session = {
  email: string
  name: string
  initials: string
}

export function useAuth() {
  const session = useCookie<Session | null>('ekstra-session', {
    default: () => null,
    maxAge: 60 * 60 * 24 * 30,
    sameSite: 'lax',
  })

  const isAuthenticated = computed(() => session.value !== null)

  async function signIn(email: string, password: string) {
    await new Promise((r) => setTimeout(r, 400))

    const normalized = email.trim().toLowerCase()
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.')
    }
    if (normalized === 'demo@ekstra.app' && password !== 'ekstra123') {
      throw new Error('Wrong password. Try ekstra123 for the demo account.')
    }

    const name =
      normalized === 'demo@ekstra.app'
        ? 'Alex Rivera'
        : normalized
            .split('@')[0]!
            .split(/[._-]+/)
            .map((s) => s[0]!.toUpperCase() + s.slice(1))
            .join(' ')

    const initials = name
      .split(' ')
      .map((s) => s[0]!)
      .slice(0, 2)
      .join('')
      .toUpperCase()

    session.value = { email: normalized, name, initials }
  }

  function signOut() {
    session.value = null
    return navigateTo('/login')
  }

  return { session, isAuthenticated, signIn, signOut }
}
