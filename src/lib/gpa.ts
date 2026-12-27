export const GRADE_POINTS: Record<string, number> = {
  O: 10, 'A+': 9, A: 8, 'B+': 7, B: 6, C: 5, D: 4, P: 4, F: 0, Ab: 0,
};

interface GradedSubject {
  subjectCode: string;
  grades: string;
  credits: number;
}

export const isPassed = (grade: string) => (GRADE_POINTS[grade] ?? 0) > 0;

/** Best attempt per subject; on a tie the later exam wins. */
export function bestAttempts<T extends GradedSubject>(exams: { subjects?: T[] }[] | undefined): T[] {
  const best = new Map<string, T>();
  for (const exam of exams ?? []) {
    for (const subject of exam.subjects ?? []) {
      const current = best.get(subject.subjectCode);
      if (!current || (GRADE_POINTS[subject.grades] ?? 0) >= (GRADE_POINTS[current.grades] ?? 0)) {
        best.set(subject.subjectCode, subject);
      }
    }
  }
  return [...best.values()];
}

/** Credit-weighted GPA. Failed and absent subjects count as 0 points, so they lower the result. */
export function calcGPA(subjects: GradedSubject[]): number {
  let points = 0;
  let credits = 0;
  for (const s of subjects) {
    if (!(s.credits > 0)) continue;
    points += (GRADE_POINTS[s.grades] ?? 0) * s.credits;
    credits += s.credits;
  }
  return credits ? points / credits : 0;
}

export const earnedCredits = (subjects: GradedSubject[]) =>
  subjects.reduce((sum, s) => sum + (s.credits > 0 && isPassed(s.grades) ? s.credits : 0), 0);

/** JNTUH (10-point): (CGPA - 0.5) x 10. Other scales are proportional. */
export const cgpaToPercentage = (cgpa: number, scaleMax = 10) =>
  scaleMax === 10 ? Math.max(0, (cgpa - 0.5) * 10) : (cgpa / scaleMax) * 100;

export const percentageToCgpa = (percentage: number, scaleMax = 10) =>
  scaleMax === 10 ? Math.min(10, percentage / 10 + 0.5) : (percentage / 100) * scaleMax;
