import { describe, it, expect } from 'vitest';
import {
  calculatePillarScore,
  calculateTotalScore,
  calculateTotalPercentage,
  getMaturityLevel,
  computeResult,
} from './calculations';
import { ALL_QUESTIONS, MATURITY_LEVELS, PILLAR_IDS, TOTAL_MAX } from '@/data/assessment-data';
import type { Answer, ScoreValue } from '@/types/assessment';

function answer(id: string, score: ScoreValue): Answer {
  return { questionId: id, score };
}

function answerMap(entries: Answer[]): Record<string, Answer> {
  return Object.fromEntries(entries.map(a => [a.questionId, a]));
}

function allAnswers(score: ScoreValue): Record<string, Answer> {
  return answerMap(ALL_QUESTIONS.map(q => answer(q.id, score)));
}

describe('assessment structure', () => {
  it('has 24 questions across 6 pillars', () => {
    expect(ALL_QUESTIONS).toHaveLength(24);
    expect(PILLAR_IDS).toHaveLength(6);
    expect(TOTAL_MAX).toBe(72);
  });
});

describe('calculatePillarScore', () => {
  it('returns 0 when no answers', () => {
    expect(calculatePillarScore('dados', {})).toEqual({ score: 0, max: 12, percentage: 0 });
  });

  it('sums the 4 answers of the pillar', () => {
    const answers = answerMap([
      answer('2.1', 3),
      answer('2.2', 2),
      answer('2.3', 1),
      answer('2.4', 0),
    ]);
    expect(calculatePillarScore('dados', answers)).toEqual({ score: 6, max: 12, percentage: 50 });
  });

  it('ignores answers from other pillars', () => {
    const answers = answerMap([answer('1.1', 3), answer('2.1', 2)]);
    expect(calculatePillarScore('dados', answers).score).toBe(2);
  });
});

describe('totals', () => {
  it('sums all answers and computes percentage over 72', () => {
    const answers = allAnswers(3);
    const total = calculateTotalScore(answers);
    expect(total).toBe(72);
    expect(calculateTotalPercentage(total)).toBe(100);
  });

  it('rounds percentage to 1 decimal', () => {
    expect(calculateTotalPercentage(1)).toBe(1.4); // 1/72
  });
});

describe('getMaturityLevel', () => {
  it('maps "todos não" to Inicial', () => {
    expect(getMaturityLevel(0).id).toBe('inicial');
    expect(getMaturityLevel(29.9).id).toBe('inicial');
  });

  it('maps "às vezes" (33%) to Emergente', () => {
    expect(getMaturityLevel(30).id).toBe('emergente');
    expect(getMaturityLevel(33.3).id).toBe('emergente');
    expect(getMaturityLevel(54.9).id).toBe('emergente');
  });

  it('maps "definido" (66.7%) to Estruturado', () => {
    expect(getMaturityLevel(55).id).toBe('estruturado');
    expect(getMaturityLevel(66.7).id).toBe('estruturado');
    expect(getMaturityLevel(84.9).id).toBe('estruturado');
  });

  it('maps "sempre/integrado" to Líder', () => {
    expect(getMaturityLevel(85).id).toBe('lider');
    expect(getMaturityLevel(100).id).toBe('lider');
  });
});

describe('computeResult', () => {
  it('uniform "ocasional" answers produce Emergente with all pillars at 33.3%', () => {
    const result = computeResult(allAnswers(1));
    expect(result.totalScore).toBe(24);
    expect(result.totalPercentage).toBe(33.3);
    expect(result.level).toBe(MATURITY_LEVELS.emergente);
    for (const id of PILLAR_IDS) {
      expect(result.pillarScores[id].percentage).toBe(33.3);
    }
  });

  it('uniform "integrado" answers produce Líder', () => {
    const result = computeResult(allAnswers(3));
    expect(result.level).toBe(MATURITY_LEVELS.lider);
    expect(result.totalPercentage).toBe(100);
  });

  it('lists the 3 weakest pillars, lowest first', () => {
    const answers = allAnswers(3);
    // Enfraquece "valor" (0%) e "etica" (~8.3%)
    for (const q of ALL_QUESTIONS.filter(q => q.pillarId === 'valor')) {
      answers[q.id] = answer(q.id, 0);
    }
    for (const q of ALL_QUESTIONS.filter(q => q.pillarId === 'etica')) {
      answers[q.id] = answer(q.id, 1);
    }
    const result = computeResult(answers);
    expect(result.weakestPillars).toHaveLength(3);
    expect(result.weakestPillars[0]).toBe('valor');
    expect(result.weakestPillars[1]).toBe('etica');
  });

  it('handles empty answers as Inicial', () => {
    const result = computeResult({});
    expect(result.totalScore).toBe(0);
    expect(result.level).toBe(MATURITY_LEVELS.inicial);
  });
});
