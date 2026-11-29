import type { ShopUser } from '~/types/shop'

interface AuthResponse {
  jwt: string
  user: ShopUser
}

export const useAuth = () => {
  const { public: { strapiUrl } } = useRuntimeConfig()
  const token = useCookie<string | null>('shop-jwt', {
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax',
    default: () => null,
  })
  const user = useState<ShopUser | null>('shop-user', () => null)
  const isAuthenticated = computed(() => Boolean(token.value))

  const storeSession = (response: AuthResponse) => {
    token.value = response.jwt
    user.value = response.user
  }

  const login = async (identifier: string, password: string) => {
    const response = await $fetch<AuthResponse>(`${strapiUrl}/auth/local`, {
      method: 'POST',
      body: { identifier, password },
    })
    storeSession(response)
  }

  const register = async (username: string, email: string, password: string) => {
    const response = await $fetch<AuthResponse>(`${strapiUrl}/auth/local/register`, {
      method: 'POST',
      body: { username, email, password },
    })
    storeSession(response)
  }

  const logout = () => {
    token.value = null
    user.value = null
  }

  const fetchMe = async (): Promise<ShopUser | null> => {
    if (!token.value) return null
    try {
      user.value = await $fetch<ShopUser>(`${strapiUrl}/users/me`, {
        headers: { Authorization: `Bearer ${token.value}` },
      })
    } catch (error) {
      if ((error as { statusCode?: number })?.statusCode === 401) logout()
      return null
    }
    return user.value
  }

  return { token, user, isAuthenticated, login, register, logout, fetchMe }
}
