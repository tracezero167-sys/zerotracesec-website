/** Resolve a public-folder asset for the current Vite base URL. */
export function publicUrl(path: string): string {
  const asset = path.startsWith('/') ? path.slice(1) : path
  return `${import.meta.env.BASE_URL}${asset}`
}
