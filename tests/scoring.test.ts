import { describe, it, expect } from 'vitest';
import { calculateLeadershipScores, SCORING_MAP } from '../src/utils/scoring';
import { validateContactNumber, validateEmail, validateFullName, validateOrganisation } from '../src/utils/validation';
import type { OptionKey, QuestionNumber } from '../src/data/questions';

describe('ANTARDRISTI Scoring Engine', () => {
  it('handles all 6 mandatory specification test cases', () => {
    // 1. A B D B A -> The Listener — 5
    const case1 = calculateLeadershipScores({ 1: 'A', 2: 'B', 3: 'D', 4: 'B', 5: 'A' });
    expect(case1.scores).toEqual({ listener: 5, clarifier: 0, connector: 0, mobiliser: 0 });
    expect(case1.resultNames).toEqual(['The Listener']);
    expect(case1.isTie).toBe(false);

    // 2. B C C A D -> The Clarifier — 5
    const case2 = calculateLeadershipScores({ 1: 'B', 2: 'C', 3: 'C', 4: 'A', 5: 'D' });
    expect(case2.scores).toEqual({ listener: 0, clarifier: 5, connector: 0, mobiliser: 0 });
    expect(case2.resultNames).toEqual(['The Clarifier']);
    expect(case2.isTie).toBe(false);

    // 3. C D A D B -> The Connector — 5
    const case3 = calculateLeadershipScores({ 1: 'C', 2: 'D', 3: 'A', 4: 'D', 5: 'B' });
    expect(case3.scores).toEqual({ listener: 0, clarifier: 0, connector: 5, mobiliser: 0 });
    expect(case3.resultNames).toEqual(['The Connector']);
    expect(case3.isTie).toBe(false);

    // 4. D A B C C -> The Mobiliser — 5
    const case4 = calculateLeadershipScores({ 1: 'D', 2: 'A', 3: 'B', 4: 'C', 5: 'C' });
    expect(case4.scores).toEqual({ listener: 0, clarifier: 0, connector: 0, mobiliser: 5 });
    expect(case4.resultNames).toEqual(['The Mobiliser']);
    expect(case4.isTie).toBe(false);

    // 5. A B C A C -> The Listener & The Clarifier — 2 each
    const case5 = calculateLeadershipScores({ 1: 'A', 2: 'B', 3: 'C', 4: 'A', 5: 'C' });
    expect(case5.scores).toEqual({ listener: 2, clarifier: 2, connector: 0, mobiliser: 1 });
    expect(case5.resultNames).toEqual(['The Listener', 'The Clarifier']);
    expect(case5.isTie).toBe(true);

    // 6. B C A C B -> The Clarifier & The Connector — 2 each
    const case6 = calculateLeadershipScores({ 1: 'B', 2: 'C', 3: 'A', 4: 'C', 5: 'B' });
    expect(case6.scores).toEqual({ listener: 0, clarifier: 2, connector: 2, mobiliser: 1 });
    expect(case6.resultNames).toEqual(['The Clarifier', 'The Connector']);
    expect(case6.isTie).toBe(true);
  });

  it('exhaustively verifies all 1,024 possible answer combinations', () => {
    const options: OptionKey[] = ['A', 'B', 'C', 'D'];
    let count = 0;

    for (const q1 of options) {
      for (const q2 of options) {
        for (const q3 of options) {
          for (const q4 of options) {
            for (const q5 of options) {
              const answers: Record<QuestionNumber, OptionKey> = {
                1: q1,
                2: q2,
                3: q3,
                4: q4,
                5: q5,
              };
              const res = calculateLeadershipScores(answers);
              const total =
                res.scores.listener +
                res.scores.clarifier +
                res.scores.connector +
                res.scores.mobiliser;

              expect(total).toBe(5);

              // Verify each question contributed 1 point to its mapped identity
              const expected = { listener: 0, clarifier: 0, connector: 0, mobiliser: 0 };
              expected[SCORING_MAP[1][q1]] += 1;
              expected[SCORING_MAP[2][q2]] += 1;
              expected[SCORING_MAP[3][q3]] += 1;
              expected[SCORING_MAP[4][q4]] += 1;
              expected[SCORING_MAP[5][q5]] += 1;
              expect(res.scores).toEqual(expected);

              const maxScore = Math.max(...Object.values(res.scores));
              expect(res.topKeys.length).toBeGreaterThanOrEqual(1);
              for (const k of res.topKeys) {
                expect(res.scores[k]).toBe(maxScore);
              }
              expect(res.isTie).toBe(res.topKeys.length > 1);

              count += 1;
            }
          }
        }
      }
    }

    expect(count).toBe(1024);
  });
});

describe('Participant Validation', () => {
  it('validates names with spaces, initials, hyphens, and apostrophes', () => {
    expect(validateFullName("  Dr. A. K. O'Connor-Rao  ").valid).toBe(true);
    expect(validateFullName("  Dr. A. K. O'Connor-Rao  ").normalised).toBe("Dr. A. K. O'Connor-Rao");
    expect(validateFullName('   ').valid).toBe(false);
  });

  it('normalises valid emails to lowercase', () => {
    const res = validateEmail('  Leader.Name@BDA.Gov.In ');
    expect(res.valid).toBe(true);
    expect(res.normalised).toBe('leader.name@bda.gov.in');
    expect(validateEmail('invalid-email').valid).toBe(false);
  });

  it('validates Indian mobile numbers and international numbers', () => {
    expect(validateContactNumber('9876543210')).toEqual({ valid: true, normalised: '+919876543210' });
    expect(validateContactNumber('+91 98765 43210')).toEqual({ valid: true, normalised: '+919876543210' });
    expect(validateContactNumber('+44 7911 123456')).toEqual({ valid: true, normalised: '+447911123456' });
    expect(validateContactNumber('+911234567890').valid).toBe(false);
    expect(validateContactNumber('12345').valid).toBe(false);
  });

  it('validates organisation names', () => {
    expect(validateOrganisation('  Bangalore Development Authority ').normalised).toBe(
      'Bangalore Development Authority'
    );
    expect(validateOrganisation('').valid).toBe(false);
  });
});
