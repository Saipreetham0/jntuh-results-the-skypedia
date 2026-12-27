// Figures from the JNTUH R22 and R18 B.Tech academic regulations (PDFs linked below).
export const REGULATION_PDFS = {
  R18: 'https://jntuh.ac.in/uploads/academics/R18B.TECHAcademicRegulations2.pdf',
  R22: 'https://jntuh.ac.in/uploads/academics/R22B.Tech.ModifiedAcademicRegulations1.pdf',
  R25: 'https://jntuh.ac.in/uploads/bulletins/R25B.Tech.AcademicRegulations.pdf',
};

export const MARKS_SCHEME: Record<string, { split: string; pass: string; source: string } | undefined> = {
  r22: {
    split: '40 internal and 60 external marks',
    pass: 'at least 14 out of 40 in internals, 21 out of 60 in the external exam, and 40 out of 100 in total',
    source: REGULATION_PDFS.R22,
  },
  r18: {
    split: '25 internal and 75 external marks',
    pass: 'at least 26 out of 75 in the external exam and 40 out of 100 in total',
    source: REGULATION_PDFS.R18,
  },
};

// Credits needed, out of the credits offered so far, to enter the next year
const YEAR_GATE: Record<string, Record<string, [number, number]>> = {
  r22: { '1-2': [20, 40], '2-2': [48, 80], '3-2': [72, 120] },
  r18: { '1-2': [18, 37], '2-2': [47, 79], '3-2': [73, 123] },
};

/** What a student needs after this semester, or undefined for regulations we have not checked. */
export function promotionRule(regulation: string, sem: string): string | undefined {
  const gates = YEAR_GATE[regulation];
  if (!gates) return undefined;
  if (sem === '4-2') return 'the degree needs all 160 credits and a CGPA of at least 5.0, within 8 academic years of joining.';

  const year = Number(sem[0]);
  const [need, total] = gates[`${year}-2`] ?? [];
  if (sem.endsWith('-2')) return `you need at least ${need} of the ${total} credits offered so far to move to year ${year + 1}.`;
  return need
    ? `there is no credit cut-off for ${year}-2. The next one comes after ${year}-2, when you need ${need} of ${total} credits to move to year ${year + 1}.`
    : `there is no credit cut-off for ${year}-2. After it, the degree needs all 160 credits and a CGPA of at least 5.0.`;
}
