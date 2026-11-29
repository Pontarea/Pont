export const COURSE_KEYS = {
  kapitaenkurs: 'captain',
  hafenmanoever: 'harbor',
  frauenkurs: 'womenSolo',
} as const;
export type CourseId = keyof typeof COURSE_KEYS;
export const isCourseId = (value: unknown): value is CourseId =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(COURSE_KEYS, value);
