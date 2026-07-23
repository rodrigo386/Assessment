import type { MaturityLevel, MaturityLevelId, Pillar, ScoreOption } from '@/types/assessment';

// Escala única de resposta — inspirada nos modelos de maturidade de
// Gartner, Microsoft, IBM, FGV e ANIA: inexistente → ocasional → definido → integrado.
export const SCORE_OPTIONS: ScoreOption[] = [
  { value: 0, label: 'Inexistente', description: 'Isso não acontece na empresa hoje' },
  { value: 1, label: 'Ocasional',   description: 'Acontece às vezes, por iniciativa isolada' },
  { value: 2, label: 'Definido',    description: 'Existe prática ou regra definida, aplicada em parte' },
  { value: 3, label: 'Integrado',   description: 'Totalmente integrado ao dia a dia da organização' },
];

export const MATURITY_LEVELS: Record<MaturityLevelId, MaturityLevel> = {
  inicial: {
    id: 'inicial',
    label: 'INICIAL',
    color: '#ef4444',
    percentageMin: 0,
    percentageMaxExclusive: 30,
    headline: 'A IA ainda depende de iniciativas isoladas',
    description:
      'A adoção de IA é feita por pessoas isoladas, sem regras claras nem apoio estruturado. ' +
      'O primeiro passo é dar visibilidade ao que já acontece e criar uma direção comum.',
  },
  emergente: {
    id: 'emergente',
    label: 'EMERGENTE',
    color: '#f59e0b',
    percentageMin: 30,
    percentageMaxExclusive: 55,
    headline: 'Já existem sucessos, mas ainda em silos',
    description:
      'Há casos de uso funcionando, mas dados e equipes trabalham de forma separada e a governança é frágil. ' +
      'É o momento de padronizar práticas e conectar as iniciativas ao negócio.',
  },
  estruturado: {
    id: 'estruturado',
    label: 'ESTRUTURADO',
    color: '#00aeef',
    percentageMin: 55,
    percentageMaxExclusive: 85,
    headline: 'A IA é uma prioridade com método',
    description:
      'A IA é tratada como prioridade: existem políticas, equipes multidisciplinares e processos definidos. ' +
      'O desafio agora é escalar com governança e provar retorno de forma sistemática.',
  },
  lider: {
    id: 'lider',
    label: 'LÍDER',
    color: '#a855f7',
    percentageMin: 85,
    percentageMaxExclusive: Infinity,
    headline: 'Cultura AI First em ação',
    description:
      'A IA faz parte da cultura da organização e os dados são o motor principal das decisões. ' +
      'O foco passa a ser melhoria contínua, inovação e vantagem competitiva sustentável.',
  },
};

export const ASSESSMENT_DATA: Pillar[] = [
  {
    id: 'lideranca',
    number: 1,
    name: 'Visão e Apoio da Liderança',
    shortName: 'Estratégia',
    icon: '🎯',
    description: 'Avalia se a liderança patrocina a IA como estratégia de negócio',
    recommendation:
      'Leve para a liderança casos de uso com retorno claro e formalize orçamento, patrocínio e metas para as iniciativas de IA.',
    questions: [
      {
        id: '1.1',
        pillarId: 'lideranca',
        text: 'Os líderes da empresa falam abertamente sobre como a IA vai ajudar o negócio no futuro?',
      },
      {
        id: '1.2',
        pillarId: 'lideranca',
        text: 'Existe orçamento e pessoas dedicadas especificamente para projetos de IA?',
        hint: 'Ou os projetos competem com outras tarefas do dia a dia?',
      },
      {
        id: '1.3',
        pillarId: 'lideranca',
        text: 'A liderança ajuda a remover barreiras (burocracia, falta de ferramentas) para que a IA avance?',
      },
      {
        id: '1.4',
        pillarId: 'lideranca',
        text: 'A IA é vista como ferramenta para resolver problemas reais de negócio?',
        hint: 'E não apenas como uma experiência tecnológica passageira',
      },
    ],
  },
  {
    id: 'dados',
    number: 2,
    name: 'Preparação e Uso dos Dados',
    shortName: 'Dados',
    icon: '🗄️',
    description: 'Avalia se os dados estão acessíveis, confiáveis e prontos para IA',
    recommendation:
      'Comece catalogando e limpando as bases mais usadas — dado confiável e acessível é o coração de qualquer iniciativa de IA.',
    questions: [
      {
        id: '2.1',
        pillarId: 'dados',
        text: 'As pessoas conseguem encontrar e acessar facilmente os dados de que precisam para trabalhar?',
        hint: 'Sem pedir permissões complexas a cada necessidade',
      },
      {
        id: '2.2',
        pillarId: 'dados',
        text: 'Os dados da empresa são confiáveis e bem organizados, como uma biblioteca catalogada?',
      },
      {
        id: '2.3',
        pillarId: 'dados',
        text: 'A empresa investe tempo limpando e preparando os dados antes de usá-los em IA?',
      },
      {
        id: '2.4',
        pillarId: 'dados',
        text: 'Os dados são tratados como um ativo valioso que acelera decisões melhores?',
      },
    ],
  },
  {
    id: 'pessoas',
    number: 3,
    name: 'Pessoas, Cultura e Trabalho em Equipe',
    shortName: 'Pessoas & Cultura',
    icon: '🤝',
    description: 'Avalia formação, colaboração e segurança psicológica para inovar',
    recommendation:
      'Crie trilhas de formação em IA para áreas técnicas e não técnicas e monte squads multidisciplinares para os primeiros casos de uso.',
    questions: [
      {
        id: '3.1',
        pillarId: 'pessoas',
        text: 'A empresa oferece cursos ou treinamentos sobre IA para todos, técnicos ou não?',
      },
      {
        id: '3.2',
        pillarId: 'pessoas',
        text: 'Equipes de diferentes áreas (negócio, TI, jurídico) trabalham juntas para criar soluções de IA?',
      },
      {
        id: '3.3',
        pillarId: 'pessoas',
        text: 'As pessoas se sentem seguras para testar ferramentas de IA e aprender com as falhas?',
        hint: 'Ou existe medo de errar?',
      },
      {
        id: '3.4',
        pillarId: 'pessoas',
        text: 'Os departamentos falam a mesma "língua" quando discutem IA?',
        hint: 'Ou existem silos onde ninguém se entende?',
      },
    ],
  },
  {
    id: 'etica',
    number: 4,
    name: 'Responsabilidade, Segurança e Ética',
    shortName: 'Ética & Segurança',
    icon: '🛡️',
    description: 'Avalia governança, privacidade e uso responsável de IA',
    recommendation:
      'Defina uma política mínima de uso de IA: o que pode, o que não pode, quem responde por cada uso e como reportar problemas.',
    questions: [
      {
        id: '4.1',
        pillarId: 'etica',
        text: 'Existem regras claras sobre o que se pode ou não fazer com IA?',
        hint: 'Por exemplo, proteger a privacidade dos clientes',
      },
      {
        id: '4.2',
        pillarId: 'etica',
        text: 'A empresa verifica se a IA está sendo justa, sem criar vieses ou erros graves, antes de lançá-la?',
      },
      {
        id: '4.3',
        pillarId: 'etica',
        text: 'Vocês sabem explicar como uma IA chegou a uma determinada decisão ou resposta?',
      },
      {
        id: '4.4',
        pillarId: 'etica',
        text: 'Existem formas simples de reportar um erro ou comportamento estranho de uma IA?',
      },
    ],
  },
  {
    id: 'processos',
    number: 5,
    name: 'Processos e Colocação em Prática',
    shortName: 'Processos',
    icon: '⚙️',
    description: 'Avalia integração da IA na operação e capacidade de sustentá-la',
    recommendation:
      'Tire a IA do piloto: integre-a nas ferramentas do dia a dia, com manutenção regular, monitoramento e infraestrutura que escale.',
    questions: [
      {
        id: '5.1',
        pillarId: 'processos',
        text: 'A IA já está integrada nas ferramentas do dia a dia para automatizar tarefas repetitivas?',
      },
      {
        id: '5.2',
        pillarId: 'processos',
        text: 'Existe um processo organizado para manter a IA funcionando bem depois de implantada?',
        hint: 'Como uma manutenção regular',
      },
      {
        id: '5.3',
        pillarId: 'processos',
        text: 'A infraestrutura tecnológica aguenta o aumento do uso de IA sem ficar lenta ou falhar?',
      },
      {
        id: '5.4',
        pillarId: 'processos',
        text: 'Vocês usam sistemas de IA capazes de tomar decisões sozinhos ou orquestrar tarefas complexas de várias etapas?',
        hint: 'Agentes de IA e automações multi-etapas',
      },
    ],
  },
  {
    id: 'valor',
    number: 6,
    name: 'Medição do Sucesso',
    shortName: 'Valor Gerado',
    icon: '📈',
    description: 'Avalia se o retorno da IA é medido e usado para evoluir',
    recommendation:
      'Defina KPIs para cada iniciativa de IA e meça, de forma recorrente, as horas e o dinheiro que ela economiza para o negócio.',
    questions: [
      {
        id: '6.1',
        pillarId: 'valor',
        text: 'A empresa mede de forma concreta o tempo ou o dinheiro que a IA está economizando?',
      },
      {
        id: '6.2',
        pillarId: 'valor',
        text: 'Existem objetivos claros (KPIs) para cada projeto de IA?',
        hint: 'Ou apenas se espera que ela funcione?',
      },
      {
        id: '6.3',
        pillarId: 'valor',
        text: 'O feedback dos usuários é usado para melhorar as ferramentas de IA de forma contínua?',
      },
      {
        id: '6.4',
        pillarId: 'valor',
        text: 'A IA já provou ser um diferencial que torna a empresa mais competitiva que os concorrentes?',
      },
    ],
  },
];

// Flattened ordered list of the 24 questions — used by the wizard for index navigation
export const ALL_QUESTIONS = ASSESSMENT_DATA.flatMap(p => p.questions);

export const MAX_SCORE_PER_QUESTION = 3;
export const PILLAR_MAX = 4 * MAX_SCORE_PER_QUESTION; // 12
export const TOTAL_MAX = ALL_QUESTIONS.length * MAX_SCORE_PER_QUESTION; // 72

export const PILLAR_IDS = ASSESSMENT_DATA.map(p => p.id);

export function getPillarById(id: string): Pillar | undefined {
  return ASSESSMENT_DATA.find(p => p.id === id);
}

export function getQuestionByIndex(index: number) {
  return ALL_QUESTIONS[index];
}
