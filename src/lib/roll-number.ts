/**
 * JNTUH hall ticket: year(2) college(2, alphanumeric) entry type(1) course(1) branch(2) serial(2, alphanumeric).
 * e.g. 20J25A0501, 22WJ1A05C7
 */
export const ROLL_NUMBER_RE = /^\d{2}[A-Z0-9]{2}\d[A-Z]\d{2}[A-Z0-9]{2}$/;

export const normalizeRollNumber = (value: string | null | undefined) => (value ?? '').trim().toUpperCase();

/** Strip hall ticket numbers from any string before it goes to analytics. */
export const redactRollNumbers = (text: string) =>
  text.replace(/(?<![A-Z0-9])\d{2}[A-Z0-9]{2}\d[A-Z]\d{2}[A-Z0-9]{2}(?![A-Z0-9])/gi, 'REDACTED');
