import type {
  Answer,
  AssessmentResult,
  MaturityLevel,
  PillarId,
  PillarScore,
} from '@/types/assessment';
import {
  ASSESSMENT_DATA,
  MATURITY_LEVELS,
  PILLAR_IDS,
  PILLAR_MAX,
  TOTAL_MAX,
} from '@/data/assessment-data';

function round1(value: number): number {
  return Number(value.toFixed(1));
}

export function calculatePillarScore(
  pillarId: PillarId,
  answers: Record<string, Answer>,
): PillarScore {
  const pillar = ASSESSMENT_DATA.find(p => p.id === pillarId);
  if (!pillar) return { score: 0, max: PILLAR_MAX, percentage: 0 };
  const score = pillar.questions.reduce((acc, q) => acc + (answers[q.id]?.score ?? 0), 0);
  return { score, max: PILLAR_MAX, percentage: round1((score / PILLAR_MAX) * 100) };
}

export function calculateTotalScore(answers: Record<string, Answer>): number {
  return Object.values(answers).reduce((acc, a) => acc + (a?.score ?? 0), 0);
}

export function calculateTotalPercentage(totalScore: number): number {
  return round1((totalScore / TOTAL_MAX) * 100);
}

export function getMaturityLevel(percentage: number): MaturityLevel {
  if (percentage < MATURITY_LEVELS.emergente.percentageMin) return MATURITY_LEVELS.inicial;
  if (percentage < MATURITY_LEVELS.estruturado.percentageMin) return MATURITY_LEVELS.emergente;
  if (percentage < MATURITY_LEVELS.lider.percentageMin) return MATURITY_LEVELS.estruturado;
  return MATURITY_LEVELS.lider;
}

export function computeResult(answers: Record<string, Answer>): AssessmentResult {
  const totalScore = calculateTotalScore(answers);
  const totalPercentage = calculateTotalPercentage(totalScore);
  const level = getMaturityLevel(totalPercentage);
  const pillarScores = PILLAR_IDS.reduce(
    (acc, id) => {
      acc[id] = calculatePillarScore(id, answers);
      return acc;
    },
    {} as Record<PillarId, PillarScore>,
  );
  const weakestPillars = [...PILLAR_IDS]
    .sort((a, b) => pillarScores[a].percentage - pillarScores[b].percentage)
    .slice(0, 3);
  return { totalScore, totalMax: TOTAL_MAX, totalPercentage, level, pillarScores, weakestPillars };
}
