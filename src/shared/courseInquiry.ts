export const COURSE_KEYS = {
  kapitaenkurs: 'captain',
  hafenmanoever: 'harbor',
  frauenkurs: 'womenSolo',
} as const;
export type CourseId = keyof typeof COURSE_KEYS;
export const isCourseId = (value: unknown): value is CourseId =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(COURSE_KEYS, value);

/** Validate requests on the server as well as in the browser. No booking is made. */
export function validateCourseInquiry(body: Record<string, unknown>): boolean {
  return isCourseId(body.courseId)
    && typeof body.name === 'string' && body.name.trim().length > 0 && body.name.length <= 120
    && typeof body.email === 'string' && body.email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
    && Number.isInteger(body.participants) && Number(body.participants) >= 1 && Number(body.participants) <= 6
    && typeof body.dateId === 'string'
    && (body.dateId === 'flexibel' || new RegExp(`^${body.courseId}-\\d{2}\\.\\d{2}\\.\\d{4}$`).test(body.dateId))
    && typeof body.date === 'string' && body.date.length > 0 && body.date.length <= 200
    && typeof body.course === 'string' && body.course.length > 0 && body.course.length <= 200
    && (body.lang === 'de' || body.lang === 'ru');
}
