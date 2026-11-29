import snapshot from './cms-snapshot.json';
import patch from './content-2027-patch.json';

/** Reviewed snapshot plus the 2027 migration; never writes to the live Blob. */
export function mergeContent(base: any, changes: any): any {
  const result = { ...base };
  for (const [key, value] of Object.entries(changes)) {
    result[key] = value && typeof value === 'object' && !Array.isArray(value)
      ? mergeContent(base?.[key] || {}, value) : value;
  }
  return result;
}

export const previewContent = { ...mergeContent(snapshot, patch), configured: true, preview: true };
