// Small helpers for loading the static JSON catalog and resolving packages.

export async function loadDomesticIndex() {
  return (await import('../data/domestic/index.json')).default
}

export async function loadDomesticState(stateId) {
  return (await import(`../data/domestic/${stateId}.json`)).default
}

export async function loadInternationalIndex() {
  return (await import('../data/international/index.json')).default
}

export async function loadInternationalCountry(countryId) {
  return (await import(`../data/international/${countryId}.json`)).default
}

/**
 * Find a package inside a state/country file.
 * @param {{priceRanges: object}} regionFile
 * @param {string} packageId
 * @returns {{package: object, rangeLabel: string, rangeKey: string}|null}
 */
export function findPackage(regionFile, packageId) {
  for (const [rangeKey, range] of Object.entries(regionFile.priceRanges || {})) {
    const pkg = (range.packages || []).find((p) => p.id === packageId)
    if (pkg) return { package: pkg, rangeLabel: range.label, rangeKey }
  }
  return null
}
