export const COURSE_KEYS = {
  kapitaenkurs: 'captain',
  hafenmanoever: 'harbor',
  frauenkurs: 'womenSolo',
} as const;
export type CourseId = keyof typeof COURSE_KEYS;
export const isCourseId = (value: unknown): value is CourseId =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(COURSE_KEYS, value);

// New public inquiries only. Keep historical courses available to participant intake.
export const PUBLIC_COURSE_IDS = ['kapitaenkurs', 'hafenmanoever'] as const satisfies readonly CourseId[];
export type PublicCourseId = (typeof PUBLIC_COURSE_IDS)[number];
export const isPublicCourseId = (value: unknown): value is PublicCourseId =>
  PUBLIC_COURSE_IDS.some(id => id === value);
