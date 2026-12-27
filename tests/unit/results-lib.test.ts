import { describe, expect, it } from 'vitest'
import collegeCodes from '../../src/data/college_codes.json'
import { bestAttempts, calcGPA, cgpaToPercentage, percentageToCgpa } from '../../src/lib/gpa'
import { ROLL_NUMBER_RE, redactRollNumbers } from '../../src/lib/roll-number'

describe('roll numbers', () => {
  it('accepts every two-character college code we list', () => {
    const codes = collegeCodes.map(c => c.Code.trim().toUpperCase()).filter(c => /^[A-Z0-9]{2}$/.test(c))
    expect(codes.length).toBeGreaterThan(500)
    expect(codes.filter(c => !ROLL_NUMBER_RE.test(`22${c}1A05A1`))).toEqual([])
  })

  it('rejects malformed values', () => {
    for (const bad of ['', '20J25A050', '20J25A05011', '20J25A0501&a=1']) expect(ROLL_NUMBER_RE.test(bad)).toBe(false)
  })

  it('redacts roll numbers from analytics strings', () => {
    expect(redactRollNumbers('/latest-results/22wj1a05c7?rollNumber=20J25A0501')).toBe('/latest-results/REDACTED?rollNumber=REDACTED')
    expect(redactRollNumbers('/results/r22/1-1')).toBe('/results/r22/1-1')
  })
})

describe('gpa', () => {
  it('keeps the best attempt', () => {
    const s = (grades: string) => ({ subjectCode: 'A', grades, credits: 3 })
    expect(calcGPA(bestAttempts([{ subjects: [s('F')] }, { subjects: [s('B')] }, { subjects: [s('Ab')] }]))).toBe(6)
  })

  it('converts with the JNTUH formula both ways', () => {
    expect(cgpaToPercentage(8)).toBe(75)
    expect(percentageToCgpa(75)).toBe(8)
    expect(cgpaToPercentage(0)).toBe(0)
    expect(cgpaToPercentage(4, 4)).toBe(100)
  })
})
