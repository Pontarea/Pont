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

type ContentFields = Record<string, unknown>;

function isContentFields(value: unknown): value is ContentFields {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

// Upgrade only previously reviewed CMS values. Entries edited since the snapshot,
// and all unrelated CMS content, keep their current values.
function replaceLegacyFields(current: ContentFields, legacy: ContentFields, changes: ContentFields): ContentFields {
  const result = { ...current };
  for (const [key, next] of Object.entries(changes)) {
    if (!Object.prototype.hasOwnProperty.call(current, key) || !Object.prototype.hasOwnProperty.call(legacy, key)) continue;
    const existing = current[key];
    const previous = legacy[key];
    if (isContentFields(next) && isContentFields(existing) && isContentFields(previous)) {
      result[key] = replaceLegacyFields(existing, previous, next);
    } else if (JSON.stringify(existing) === JSON.stringify(previous)) {
      result[key] = next;
    }
  }
  return result;
}

export function upgradeLegacyCourseContent(current: ContentFields): ContentFields {
  return replaceLegacyFields(current, snapshot, patch);
}
