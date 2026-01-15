export interface Student {
  id: string;
  name: string;
  level: string;
  hours: number;
  avatar: string;
}

export enum LessonType {
  MEMORIZATION = 'حفظ',
  REVISION = 'مراجعة',
  TAJWEED = 'تجويد'
}

export interface Stats {
  students: number;
  hours: number;
  lessons: number;
  dues: number;
}