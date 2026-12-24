/** The words of a translation laid over the English ones, leaf by leaf: what the translation does not name stays English. */
export function over<T>(base: T, patch: unknown): T {
  if (patch === undefined || patch === null) return base
  if (Array.isArray(base)) return base.map((x, i) => over(x, (patch as unknown[])[i])) as T
  if (base && typeof base === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
    for (const [k, v] of Object.entries(patch as Record<string, unknown>)) out[k] = over(out[k], v)
    return out as T
  }
  return patch as T
}
