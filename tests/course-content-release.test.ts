import { describe, expect, it } from 'vitest';
import legacy from '../preview/cms-snapshot.json';
import { upgradeLegacyCourseContent } from '../preview/content';

describe('course CMS release compatibility', () => {
  it('upgrades published legacy values and preserves unrelated content', () => {
    const updated = upgradeLegacyCourseContent(legacy) as typeof legacy;

    expect(updated.translations.de.courses.womenSolo.dates).toBe('Termin auf Anfrage');
    expect(updated.translations.ru.courses.womenSolo.dates).toBe('Дата по запросу');
    expect(updated.translations.de.faq.a5).toContain('Unterschrift beider Seiten');
    expect(updated.translations.de.agb.section4Items.join(' ')).not.toContain('€42');
    expect(updated.content).toEqual(legacy.content);
    expect(legacy.translations.de.courses.womenSolo.dates).toBe('01.05.2027');
  });

  it('keeps later CMS edits and lets absent keys use the site defaults', () => {
    const current = { translations: { de: { courses: { womenSolo: { dates: '05.06.2027' } } } } };

    expect(upgradeLegacyCourseContent(current)).toEqual(current);
  });
});
