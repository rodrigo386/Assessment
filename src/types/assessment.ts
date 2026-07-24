export type ScoreValue = 0 | 1 | 2 | 3;

export type PillarId =
  | 'lideranca'
  | 'dados'
  | 'pessoas'
  | 'etica'
  | 'processos'
  | 'valor';

export type MaturityLevelId = 'inicial' | 'emergente' | 'estruturado' | 'lider';

export interface ScoreOption {
  value: ScoreValue;
  label: string;
  description: string;
}

export interface Question {
  id: string;
  pillarId: PillarId;
  text: string;
  hint?: string;
  options: ScoreOption[];
}

export interface Pillar {
  id: PillarId;
  number: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  shortName: string;
  icon: import('@/components/Icon').IconName;
  description: string;
  recommendation: string;
  questions: Question[];
}

export interface Lead {
  name: string;
  email: string;
  company: string;
  role: string;
  consent: boolean;
  capturedAt: string; // ISO timestamp
}

export interface Answer {
  questionId: string;
  score: ScoreValue;
}

export interface MaturityLevel {
  id: MaturityLevelId;
  label: string;
  color: string;
  percentageMin: number;          // inclusive
  percentageMaxExclusive: number; // exclusive (the next bucket starts here, or Infinity for top)
  headline: string;
  description: string;
}

export interface PillarScore {
  score: number;
  max: number;
  percentage: number;
}

export interface AssessmentResult {
  totalScore: number;
  totalMax: number;
  totalPercentage: number;
  level: MaturityLevel;
  pillarScores: Record<PillarId, PillarScore>;
  weakestPillars: PillarId[]; // up to 3, lowest percentage first
}
