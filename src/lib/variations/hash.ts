// Hash utility functions for variation selection
export function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

export function getCompoundHash(domain: string, salt: string): number {
  return hashString(domain + '::' + salt);
}

// Select from array using compound hash for uniqueness
export function selectVariation<T>(arr: T[], domain: string, salt: string): T {
  const hash = getCompoundHash(domain, salt);
  return arr[hash % arr.length];
}
