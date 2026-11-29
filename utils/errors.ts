// Traduit une erreur renvoyée par Strapi ou le réseau en message lisible par l'utilisateur.
export const authErrorMessage = (error: unknown): string => {
  const failure = error as { statusCode?: number, data?: { error?: { message?: string } } }
  const message = failure?.data?.error?.message ?? ''

  if (message.includes('already taken')) return 'Cet email ou ce nom d\'utilisateur est déjà utilisé.'
  if (message.includes('Invalid identifier') || message.includes('Invalid credentials')) return 'Email ou mot de passe incorrect.'
  if (message.includes('Password')) return 'Le mot de passe ne respecte pas les règles de sécurité.'
  if (!failure?.statusCode) return 'Impossible de joindre le serveur. Vérifiez que Strapi est lancé.'
  return 'Une erreur est survenue. Veuillez réessayer.'
}
