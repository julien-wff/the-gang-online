export function getConvexUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL
  if (!url) return null

  try {
    const { protocol, hostname } = new URL(url)
    if (protocol === 'https:') return url

    const isLoopback = ['localhost', '127.0.0.1', '[::1]'].includes(hostname)
    if (protocol === 'http:' && isLoopback) return url
  } catch {
    return null
  }

  return null
}
