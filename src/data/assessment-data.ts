import type { MaturityLevel, MaturityLevelId, Pillar, ScoreOption } from '@/types/assessment';

// Escala única de resposta — inspirada nos modelos de maturidade de
// Gartner, Microsoft, IBM, FGV e ANIA: inexistente → ocasional → definido → integrado.
export const SCORE_LABELS: Record<0 | 1 | 2 | 3, string> = {
  0: 'Inexistente',
  1: 'Ocasional',
  2: 'Definido',
  3: 'Integrado',
};

// Constrói as 4 opções de uma pergunta com descrições específicas por nível
function opts(d0: string, d1: string, d2: string, d3: string): ScoreOption[] {
  return [
    { value: 0, label: SCORE_LABELS[0], description: d0 },
    { value: 1, label: SCORE_LABELS[1], description: d1 },
    { value: 2, label: SCORE_LABELS[2], description: d2 },
    { value: 3, label: SCORE_LABELS[3], description: d3 },
  ];
}

export const SCORE_OPTIONS: ScoreOption[] = opts(
  'Isso não acontece na empresa hoje',
  'Acontece às vezes, por iniciativa isolada',
  'Existe prática ou regra definida, aplicada em parte',
  'Totalmente integrado ao dia a dia da organização',
);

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
    color: '#1463ff',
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
    color: '#7214ff',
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
    icon: 'target',
    description: 'Avalia se a liderança patrocina a IA como estratégia de negócio',
    recommendation:
      'Leve para a liderança casos de uso com retorno claro e formalize orçamento, patrocínio e metas para as iniciativas de IA.',
    questions: [
      {
        id: '1.1',
        pillarId: 'lideranca',
        text: 'Os líderes da empresa falam abertamente sobre como a IA vai ajudar o negócio no futuro?',
        options: opts(
          'O tema IA não aparece em reuniões, metas nem comunicados da empresa',
          'Um ou outro líder menciona IA de vez em quando, mas sem direção clara',
          'A liderança comunica uma visão de IA, ainda restrita a algumas áreas',
          'IA está na estratégia oficial e é tema recorrente da liderança com os times',
        ),
      },
      {
        id: '1.2',
        pillarId: 'lideranca',
        text: 'Existe orçamento e pessoas dedicadas especificamente para projetos de IA?',
        hint: 'Ou os projetos competem com outras tarefas do dia a dia?',
        options: opts(
          'Não há verba nem pessoas alocadas para IA',
          'Projetos acontecem "nas horas vagas", disputando tempo com a rotina',
          'Existe orçamento aprovado, mas o time ainda se divide com outras funções',
          'Há verba anual e time dedicado exclusivamente às iniciativas de IA',
        ),
      },
      {
        id: '1.3',
        pillarId: 'lideranca',
        text: 'A liderança ajuda a remover barreiras (burocracia, falta de ferramentas) para que a IA avance?',
        options: opts(
          'Iniciativas de IA travam em burocracia e ninguém desbloqueia',
          'Barreiras só caem quando alguém insiste muito ou escala o assunto',
          'Há patrocínio para desbloquear compras, acessos e aprovações na maioria dos casos',
          'A liderança antecipa e remove obstáculos: ferramentas, verba e prioridade',
        ),
      },
      {
        id: '1.4',
        pillarId: 'lideranca',
        text: 'A IA é vista como ferramenta para resolver problemas reais de negócio?',
        hint: 'E não apenas como uma experiência tecnológica passageira',
        options: opts(
          'IA é tratada como moda ou assunto distante do nosso negócio',
          'Existem testes, mas mais por curiosidade do que por necessidade real',
          'Projetos de IA nascem de problemas reais do negócio, ainda que pontuais',
          'Toda iniciativa de IA parte de um problema de negócio, com dono e meta',
        ),
      },
    ],
  },
  {
    id: 'dados',
    number: 2,
    name: 'Preparação e Uso dos Dados',
    shortName: 'Dados',
    icon: 'database',
    description: 'Avalia se os dados estão acessíveis, confiáveis e prontos para IA',
    recommendation:
      'Comece catalogando e limpando as bases mais usadas — dado confiável e acessível é o coração de qualquer iniciativa de IA.',
    questions: [
      {
        id: '2.1',
        pillarId: 'dados',
        text: 'As pessoas conseguem encontrar e acessar facilmente os dados de que precisam para trabalhar?',
        hint: 'Sem pedir permissões complexas a cada necessidade',
        options: opts(
          'Ninguém sabe onde os dados estão, ou o acesso é praticamente impossível',
          'Consigo dados pedindo a colegas ou exportando planilhas manualmente',
          'Há sistemas e permissões definidas, mas o processo ainda é lento',
          'Dados disponíveis em portais e dashboards, com acesso simples e controlado',
        ),
      },
      {
        id: '2.2',
        pillarId: 'dados',
        text: 'Os dados da empresa são confiáveis e bem organizados, como uma biblioteca catalogada?',
        options: opts(
          'Cada área tem sua planilha e os números nunca batem entre si',
          'Algumas bases são boas, mas há duplicidades e versões conflitantes',
          'As principais bases são catalogadas e têm responsáveis definidos',
          'Catálogo de dados unificado, com qualidade monitorada continuamente',
        ),
      },
      {
        id: '2.3',
        pillarId: 'dados',
        text: 'A empresa investe tempo limpando e preparando os dados antes de usá-los em IA?',
        options: opts(
          'Os dados são usados como estão, sem nenhuma preparação',
          'A limpeza acontece só quando um projeto exige, de forma manual',
          'Há rotinas de tratamento de dados nos projetos mais importantes',
          'Pipelines de preparação de dados automatizados e padronizados',
        ),
      },
      {
        id: '2.4',
        pillarId: 'dados',
        text: 'Os dados são tratados como um ativo valioso que acelera decisões melhores?',
        options: opts(
          'Decisões são tomadas na intuição; dados quase não entram na conversa',
          'Relatórios existem, mas são consultados só de vez em quando',
          'Indicadores embasam boa parte das decisões dos gestores',
          'Dados guiam decisões em todos os níveis, do operacional ao board',
        ),
      },
    ],
  },
  {
    id: 'pessoas',
    number: 3,
    name: 'Pessoas, Cultura e Trabalho em Equipe',
    shortName: 'Pessoas & Cultura',
    icon: 'users',
    description: 'Avalia formação, colaboração e segurança psicológica para inovar',
    recommendation:
      'Crie trilhas de formação em IA para áreas técnicas e não técnicas e monte squads multidisciplinares para os primeiros casos de uso.',
    questions: [
      {
        id: '3.1',
        pillarId: 'pessoas',
        text: 'A empresa oferece cursos ou treinamentos sobre IA para todos, técnicos ou não?',
        options: opts(
          'Nunca houve treinamento de IA na empresa',
          'Houve palestras ou cursos isolados, para poucas pessoas',
          'Há trilhas de capacitação, ainda focadas em algumas áreas',
          'Programa contínuo de formação em IA para técnicos e não técnicos',
        ),
      },
      {
        id: '3.2',
        pillarId: 'pessoas',
        text: 'Equipes de diferentes áreas (negócio, TI, jurídico) trabalham juntas para criar soluções de IA?',
        options: opts(
          'Cada área trabalha isolada; IA é vista como "assunto da TI"',
          'Áreas se juntam pontualmente, quando um projeto obriga',
          'Projetos de IA já nascem com negócio, TI e jurídico na mesma mesa',
          'Squads multidisciplinares são o padrão para qualquer solução de IA',
        ),
      },
      {
        id: '3.3',
        pillarId: 'pessoas',
        text: 'As pessoas se sentem seguras para testar ferramentas de IA e aprender com as falhas?',
        hint: 'Ou existe medo de errar?',
        options: opts(
          'Usar IA é malvisto ou proibido; errar traz punição',
          'Algumas pessoas testam por conta própria, sem contar para ninguém',
          'Testes são incentivados em pilotos, com espaço para aprender com erros',
          'Experimentar faz parte da cultura: erros viram aprendizado compartilhado',
        ),
      },
      {
        id: '3.4',
        pillarId: 'pessoas',
        text: 'Os departamentos falam a mesma "língua" quando discutem IA?',
        hint: 'Ou existem silos onde ninguém se entende?',
        options: opts(
          'Termos como "agente" ou "prompt" geram confusão total entre as áreas',
          'Poucas pessoas dominam o vocabulário e precisam "traduzir" para o resto',
          'Os conceitos básicos de IA são compartilhados entre os departamentos',
          'Negócio e tecnologia discutem IA com fluidez, sem intermediários',
        ),
      },
    ],
  },
  {
    id: 'etica',
    number: 4,
    name: 'Responsabilidade, Segurança e Ética',
    shortName: 'Ética & Segurança',
    icon: 'shield',
    description: 'Avalia governança, privacidade e uso responsável de IA',
    recommendation:
      'Defina uma política mínima de uso de IA: o que pode, o que não pode, quem responde por cada uso e como reportar problemas.',
    questions: [
      {
        id: '4.1',
        pillarId: 'etica',
        text: 'Existem regras claras sobre o que se pode ou não fazer com IA?',
        hint: 'Por exemplo, proteger a privacidade dos clientes',
        options: opts(
          'Não existe nenhuma orientação sobre uso de IA',
          'Há recomendações informais, tipo "cuidado com dados de clientes"',
          'Existe política escrita de uso de IA, conhecida por parte do time',
          'Política oficial divulgada e aplicada a todos, com revisão periódica',
        ),
      },
      {
        id: '4.2',
        pillarId: 'etica',
        text: 'A empresa verifica se a IA está sendo justa, sem criar vieses ou erros graves, antes de lançá-la?',
        options: opts(
          'Ferramentas entram em uso sem nenhuma validação',
          'Alguém revisa os resultados apenas quando desconfia de algo estranho',
          'Projetos críticos passam por testes de viés e qualidade antes do lançamento',
          'Avaliar justiça e riscos é etapa obrigatória de todo projeto de IA',
        ),
      },
      {
        id: '4.3',
        pillarId: 'etica',
        text: 'Vocês sabem explicar como uma IA chegou a uma determinada decisão ou resposta?',
        options: opts(
          'Ninguém sabe dizer por que a IA respondeu o que respondeu',
          'Só quem construiu a solução consegue dar alguma explicação',
          'Decisões importantes têm justificativa documentada e rastreável',
          'Explicabilidade é requisito: qualquer resposta pode ser auditada',
        ),
      },
      {
        id: '4.4',
        pillarId: 'etica',
        text: 'Existem formas simples de reportar um erro ou comportamento estranho de uma IA?',
        options: opts(
          'Erros de IA não têm canal: cada um resolve (ou ignora) sozinho',
          'Problemas são comentados informalmente com colegas ou com a TI',
          'Há um canal definido para reportar, mesmo que pouco divulgado',
          'Canal conhecido por todos, com tratamento e resposta rápidos',
        ),
      },
    ],
  },
  {
    id: 'processos',
    number: 5,
    name: 'Processos e Colocação em Prática',
    shortName: 'Processos',
    icon: 'cog',
    description: 'Avalia integração da IA na operação e capacidade de sustentá-la',
    recommendation:
      'Tire a IA do piloto: integre-a nas ferramentas do dia a dia, com manutenção regular, monitoramento e infraestrutura que escale.',
    questions: [
      {
        id: '5.1',
        pillarId: 'processos',
        text: 'A IA já está integrada nas ferramentas do dia a dia para automatizar tarefas repetitivas?',
        options: opts(
          'Nenhuma tarefa do dia a dia usa IA',
          'Algumas pessoas usam ChatGPT ou similares por iniciativa própria',
          'IA está embutida em processos de algumas áreas (ex.: atendimento, relatórios)',
          'IA integrada aos sistemas corporativos, automatizando rotinas em escala',
        ),
      },
      {
        id: '5.2',
        pillarId: 'processos',
        text: 'Existe um processo organizado para manter a IA funcionando bem depois de implantada?',
        hint: 'Como uma manutenção regular',
        options: opts(
          'Depois de lançada, ninguém acompanha se a IA continua funcionando',
          'Ajustes acontecem só quando algo quebra e alguém reclama',
          'Há responsáveis e revisões periódicas para as soluções principais',
          'Monitoramento contínuo com indicadores, alertas e evolução planejada',
        ),
      },
      {
        id: '5.3',
        pillarId: 'processos',
        text: 'A infraestrutura tecnológica aguenta o aumento do uso de IA sem ficar lenta ou falhar?',
        options: opts(
          'Os sistemas já ficam lentos hoje; IA nem entra na conta',
          'A estrutura aguenta testes pequenos, mas trava quando o uso cresce',
          'Nuvem e servidores comportam o uso atual com folga razoável',
          'Infraestrutura escalável, planejada para o crescimento do uso de IA',
        ),
      },
      {
        id: '5.4',
        pillarId: 'processos',
        text: 'Vocês usam sistemas de IA capazes de tomar decisões sozinhos ou orquestrar tarefas complexas de várias etapas?',
        hint: 'Agentes de IA e automações multi-etapas',
        options: opts(
          'Não usamos nada além de consultas simples a chatbots',
          'Há testes isolados de automações com IA em tarefas pequenas',
          'Agentes de IA executam fluxos definidos em algumas operações',
          'Agentes orquestram processos de várias etapas, com supervisão humana',
        ),
      },
    ],
  },
  {
    id: 'valor',
    number: 6,
    name: 'Medição do Sucesso',
    shortName: 'Valor Gerado',
    icon: 'trending-up',
    description: 'Avalia se o retorno da IA é medido e usado para evoluir',
    recommendation:
      'Defina KPIs para cada iniciativa de IA e meça, de forma recorrente, as horas e o dinheiro que ela economiza para o negócio.',
    questions: [
      {
        id: '6.1',
        pillarId: 'valor',
        text: 'A empresa mede de forma concreta o tempo ou o dinheiro que a IA está economizando?',
        options: opts(
          'Ninguém sabe dizer quanto a IA economiza',
          'Há estimativas soltas, sem método ("acho que ganho 1h por dia")',
          'Os projetos principais têm ganhos medidos e reportados',
          'Economia de tempo e dinheiro consolidada em relatórios executivos',
        ),
      },
      {
        id: '6.2',
        pillarId: 'valor',
        text: 'Existem objetivos claros (KPIs) para cada projeto de IA?',
        hint: 'Ou apenas se espera que ela funcione?',
        options: opts(
          'Projetos de IA não têm metas definidas',
          'Alguns projetos definem metas, mas ninguém acompanha depois',
          'KPIs definidos e acompanhados nos projetos mais relevantes',
          'Todo projeto nasce com KPIs e é cobrado pelo resultado',
        ),
      },
      {
        id: '6.3',
        pillarId: 'valor',
        text: 'O feedback dos usuários é usado para melhorar as ferramentas de IA de forma contínua?',
        options: opts(
          'Os usuários não têm como opinar sobre as ferramentas de IA',
          'Reclamações chegam informalmente e raramente viram melhoria',
          'Feedback é coletado e priorizado em ciclos de melhoria',
          'Melhoria contínua estruturada: cada ciclo incorpora o feedback',
        ),
      },
      {
        id: '6.4',
        pillarId: 'valor',
        text: 'A IA já provou ser um diferencial que torna a empresa mais competitiva que os concorrentes?',
        options: opts(
          'A IA ainda não gerou nenhum resultado visível',
          'Há ganhos internos pontuais, sem impacto percebido no mercado',
          'IA já melhora prazo, custo ou qualidade em frentes importantes',
          'IA é reconhecida como vantagem competitiva frente aos concorrentes',
        ),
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
