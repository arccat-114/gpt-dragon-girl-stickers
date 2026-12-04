/**
 * Pick from already context- and tone-matched sticker IDs. No I/O or stored
 * history. recentIds is the known history from this conversation, oldest first.
 * counts may be omitted; a missing count is never treated as zero.
 */
export function pickSticker(manifest, {
  eligibleIds = [], requestedId, allowTease = false,
  recentIds = [], counts, random = Math.random,
} = {}) {
  const items = Array.isArray(manifest?.stickers) ? manifest.stickers : [];
  const byId = new Map(items.filter(item => typeof item?.id === 'string')
    .map(item => [item.id, item]));
  // Only pass requestedId for the current user's explicit request for this sticker.
  if (typeof requestedId === 'string' && byId.has(requestedId)) return byId.get(requestedId);

  let fit = [...new Set(Array.isArray(eligibleIds) ? eligibleIds : [])]
    .map(id => byId.get(id))
    .filter(item => item && (item.variant !== 'tease' || allowTease === true));
  if (fit.length < 2) return fit[0] ?? null;

  const limit = manifest?.selection_policy?.history?.recent_stickers ?? 3;
  const recent = new Set(Array.isArray(recentIds) && Number.isSafeInteger(limit) && limit > 0
    ? recentIds.slice(-limit) : []);
  const fresh = fit.filter(item => !recent.has(item.id));
  if (fresh.length) fit = fresh;

  const hasCount = (id) => counts != null && Object.hasOwn(counts, id)
    && Number.isSafeInteger(counts[id]) && counts[id] >= 0;
  if (fit.length > 1 && fit.every(item => hasCount(item.id))) {
    const lowest = Math.min(...fit.map(item => counts[item.id]));
    fit = fit.filter(item => counts[item.id] === lowest);
  }
  if (fit.length === 1) return fit[0];
  const roll = typeof random === 'function' ? random() : Number.NaN;
  const index = Number.isFinite(roll) && roll >= 0 && roll < 1 ? Math.floor(roll * fit.length) : 0;
  return fit[index];
}
