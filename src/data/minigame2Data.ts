import type {
  AccessPointChallenge,
  MinigameMessage,
  Position,
  RobotState,
} from "../types/minigame2";

export const START_POSITION: Position = {
  x: 0,
  y: 4,
};

export const FIREWALL_POSITION: Position = {
  x: 3,
  y: 0,
};

export const GOAL_POSITION: Position = {
  x: 4,
  y: 0,
};

export const OBSTACLES: Position[] = [
  { x: 1, y: 1 },
  { x: 3, y: 1 },
  { x: 4, y: 1 },
  { x: 0, y: 3 },
  { x: 1, y: 3 },
  { x: 3, y: 3 },
  { x: 3, y: 4 },
];

export const INITIAL_ROBOT: RobotState = {
  position: START_POSITION,
  direction: 1,
};

export const ACCESS_POINTS: AccessPointChallenge[] = [
  {
    id: "node-1",
    shortLabel: "NÓ 01",
    name: "Módulo de Chaves",
    topic: "Arrays e índices",
    position: { x: 0, y: 0 },
    description:
      'Complete a linha 2 para guardar o valor "delta" do array chaves na variável chave.',
    expectedOutput: "delta",
    linesBefore: ['chaves = ["alfa", "beta", "delta"]'],
    linesAfter: ["mostrar(chave)"],
    indentSpaces: 0,
    placeholder: "ex.: chave = chaves[...]",
    hint: 'Lembre-se de que os índices de um array começam em 0 ("alfa" = 0, "beta" = 1...). Use chave = chaves[indice].',
    successMessage:
      'Módulo de Chaves restaurado! Como os índices começam em 0, chaves[2] recuperou exatamente "delta".',
  },
  {
    id: "node-2",
    shortLabel: "NÓ 02",
    name: "Módulo de Energia",
    topic: "Laços de repetição",
    position: { x: 4, y: 4 },
    description:
      "Complete a linha 3 dentro do laço para somar 25 à variável energia em cada uma das 4 voltas.",
    expectedOutput: "100",
    linesBefore: ["energia = 0", "para ciclo de 1 até 4 faça:"],
    linesAfter: ["mostrar(energia)"],
    indentSpaces: 4,
    placeholder: "ex.: energia = ...",
    hint: "Para acumular o valor a cada volta do laço, some 25 ao valor que já está guardado em energia.",
    successMessage:
      "Módulo de Energia restaurado! Somando 25 em cada uma das 4 repetições, a energia acumulou até 100.",
  },
];

export const INITIAL_MESSAGE: MinigameMessage = {
  title: "Diário do LAB · Invasão de recuperação",
  message:
    "Chegamos ao núcleo do sistema! Percorra as trilhas até os 2 nós vermelhos (NÓ 01 e NÓ 02) e solucione o código de cada um para baixar a ponte de acesso.",
};

export const FIREWALL_UNLOCKED_MESSAGE: MinigameMessage = {
  title: "Ponte abaixada!",
  message:
    "Os 2 nós foram solucionados e a ponte baixou! Agora guie o LAB pela passagem liberada até o Terminal Final para concluir a recuperação.",
};

export const VICTORY_MESSAGE: MinigameMessage = {
  title: "Núcleo desbloqueado! +100 pontos",
  message:
    "Incrível! Você percorreu o circuito, solucionou os módulos de arrays e repetição, baixou a ponte e liberou o Terminal Final do sistema.",
};

export const MINIGAME2_POINTS = 100;
