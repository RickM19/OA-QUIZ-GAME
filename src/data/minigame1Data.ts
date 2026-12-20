import type {
  Command,
  MinigameCommand,
  MinigameMessage,
  Position,
  RobotState,
} from "../types/minigame1";

export const GRID_SIZE = 5;
export const MAX_COMMANDS = 12;

export const START_POSITION: Position = {
  x: 0,
  y: 4,
};

export const GOAL_POSITION: Position = {
  x: 4,
  y: 0,
};

// Direções: 0 = cima, 1 = direita, 2 = baixo, 3 = esquerda.
export const DIRECTIONS: Position[] = [
  { x: 0, y: -1 },
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
];

export const OBSTACLES: Position[] = [
  { x: 1, y: 3 },
  { x: 2, y: 3 },
  { x: 3, y: 3 },
  { x: 1, y: 1 },
  { x: 2, y: 1 },
  { x: 3, y: 1 },
];

export const INITIAL_ROBOT: RobotState = {
  position: START_POSITION,
  direction: 0,
};

export const COMMANDS: MinigameCommand[] = [
  {
    id: "forward",
    label: "Avançar",
    description: "Move o robô uma casa para frente.",
    symbol: "↑",
  },
  {
    id: "left",
    label: "Virar à esquerda",
    description: "Gira o robô 90° para a esquerda.",
    symbol: "↶",
  },
  {
    id: "right",
    label: "Virar à direita",
    description: "Gira o robô 90° para a direita.",
    symbol: "↷",
  },
];

export const INITIAL_MESSAGE: MinigameMessage = {
  title: "Diário do LAB · Rota bloqueada",
  message:
    "Consegui localizar o terminal de recuperação, mas o caminho está cheio de obstáculos. Preciso que você programe meus movimentos!",
};

export const FEEDBACK: Record<
  "wall" | "incomplete" | "success",
  MinigameMessage
> = {
  wall: {
    title: "Ops! Caminho bloqueado.",
    message:
      "O LAB tentou avançar, mas encontrou um obstáculo ou saiu da área permitida. Revise a sequência e pense em uma rota diferente.",
  },
  incomplete: {
    title: "Ainda não chegamos lá!",
    message:
      "O LAB executou todos os comandos, mas não alcançou o terminal. Talvez faltem instruções ou a sequência precise de ajustes.",
  },
  success: {
    title: "Rota concluída!",
    message:
      "Excelente! Você organizou as instruções na ordem correta e guiou o LAB até o terminal. Isso é um algoritmo: uma sequência ordenada de passos para alcançar um objetivo.",
  },
};

export const DIRECTION_SYMBOLS = ["↑", "→", "↓", "←"];

export function getCommandLabel(command: Command): string {
  return COMMANDS.find((item) => item.id === command)?.label ?? command;
}
