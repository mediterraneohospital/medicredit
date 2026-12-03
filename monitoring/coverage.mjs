// Reconcile this contract against both Supabase accounts before changing it.
export const expectedRefs = ['odtbtugzilxsfqxlpofq','mquukxuoqmcfxpaaxurc','htlifrjwigbeqijsqzxn'];
export function completeCoverage(items) {
  return Array.isArray(items) && items.length === expectedRefs.length &&
    new Set(items.map(p=>p.ref)).size === expectedRefs.length &&
    expectedRefs.every(ref=>items.some(p=>p.ref===ref));
}
