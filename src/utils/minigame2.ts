import { DIRECTIONS, GRID_SIZE } from "../data/minigame1Data";
import {
  ACCESS_POINTS,
  FIREWALL_POSITION,
  GOAL_POSITION,
  OBSTACLES,
} from "../data/minigame2Data";
import type {
  AccessPointChallenge,
  AccessPointId,
  CircuitEdge,
  CodeValidationResult,
  MoveAttemptResult,
  MoveDirection,
  Position,
  RobotState,
} from "../types/minigame2";
import { isInsideGrid, isSamePosition } from "./minigame1";

export function positionKey(position: Position): string {
  return `${position.x}-${position.y}`;
}

export function edgeKey(a: Position, b: Position): string {
  const first = positionKey(a);
  const second = positionKey(b);
  return first < second ? `${first}_${second}` : `${second}_${first}`;
}

export function isMinigame2Obstacle(position: Position): boolean {
  return OBSTACLES.some((obstacle) => isSamePosition(obstacle, position));
}

export function isFirewallPosition(position: Position): boolean {
  return isSamePosition(position, FIREWALL_POSITION);
}

export function isGoalPosition(position: Position): boolean {
  return isSamePosition(position, GOAL_POSITION);
}

export function getAccessPointAt(
  position: Position,
): AccessPointChallenge | undefined {
  return ACCESS_POINTS.find((node) => isSamePosition(node.position, position));
}

export function isFirewallUnlocked(repairedNodes: AccessPointId[]): boolean {
  return ACCESS_POINTS.every((node) => repairedNodes.includes(node.id));
}

export function getDirectionBetween(
  from: Position,
  to: Position,
): MoveDirection | null {
  const dx = to.x - from.x;
  const dy = to.y - from.y;

  if (dx === 0 && dy === -1) return 0;
  if (dx === 1 && dy === 0) return 1;
  if (dx === 0 && dy === 1) return 2;
  if (dx === -1 && dy === 0) return 3;

  return null;
}

export function buildCircuitEdges(): CircuitEdge[] {
  const edges: CircuitEdge[] = [];

  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      const from: Position = { x, y };
      if (isMinigame2Obstacle(from)) continue;

      const neighbors: Position[] = [
        { x: x + 1, y },
        { x, y: y + 1 },
      ];

      for (const to of neighbors) {
        if (!isInsideGrid(to) || isMinigame2Obstacle(to)) continue;

        edges.push({
          from,
          to,
          isFirewallEdge: isFirewallPosition(from) || isFirewallPosition(to),
        });
      }
    }
  }

  return edges;
}

export function attemptMove(
  robot: RobotState,
  direction: MoveDirection,
  repairedNodes: AccessPointId[],
): MoveAttemptResult {
  const delta = DIRECTIONS[direction];
  const nextPosition: Position = {
    x: robot.position.x + delta.x,
    y: robot.position.y + delta.y,
  };

  const rotatedRobot: RobotState = {
    position: { ...robot.position },
    direction,
  };

  if (!isInsideGrid(nextPosition) || isMinigame2Obstacle(nextPosition)) {
    return {
      robot: rotatedRobot,
      outcome: "blocked",
    };
  }

  if (isFirewallPosition(nextPosition) && !isFirewallUnlocked(repairedNodes)) {
    return {
      robot: rotatedRobot,
      outcome: "firewall_locked",
    };
  }

  const movedRobot: RobotState = {
    position: nextPosition,
    direction,
  };

  if (isGoalPosition(nextPosition)) {
    return {
      robot: movedRobot,
      outcome: "goal",
    };
  }

  const accessPoint = getAccessPointAt(nextPosition);
  if (accessPoint) {
    const alreadyRepaired = repairedNodes.includes(accessPoint.id);
    return {
      robot: movedRobot,
      outcome: alreadyRepaired ? "repaired_point" : "access_point",
      accessPointId: accessPoint.id,
    };
  }

  return {
    robot: movedRobot,
    outcome: "moved",
  };
}

function normalizeCodeLine(rawInput: string): string {
  return rawInput.trim().replace(/;+$/, "").toLowerCase().replace(/\s+/g, "");
}

export function validateAccessPointCode(
  nodeId: AccessPointId,
  rawInput: string,
): CodeValidationResult {
  const compact = normalizeCodeLine(rawInput);

  if (!compact) {
    return {
      isValid: false,
      message: "Digite a linha de código que falta antes de executar o reparo.",
    };
  }

  if (nodeId === "node-1") {
    if (compact === "chave=chaves[2]") {
      return {
        isValid: true,
        simulatedOutput: "delta",
        message:
          'Perfeito! chaves[2] acessa o terceiro elemento do array ("delta") e o guarda em chave.',
      };
    }

    if (compact === "chave=chaves[3]") {
      return {
        isValid: false,
        simulatedOutput: "indefinido (índice fora do limite)",
        message:
          'Quase! Em arrays, a contagem começa em 0: "alfa" é 0, "beta" é 1 e "delta" fica no índice 2 (o índice 3 não existe).',
      };
    }

    if (compact === "chave=chaves[0]") {
      return {
        isValid: false,
        simulatedOutput: "alfa",
        message:
          'O índice 0 retorna "alfa", mas precisamos de "delta". Avance na contagem começando do 0!',
      };
    }

    if (compact === "chave=chaves[1]") {
      return {
        isValid: false,
        simulatedOutput: "beta",
        message:
          'O índice 1 retorna "beta", mas precisamos de "delta". Qual índice vem logo depois do 1?',
      };
    }

    if (compact === 'chave="delta"' || compact === "chave='delta'") {
      return {
        isValid: false,
        simulatedOutput: "delta (valor fixo)",
        message:
          "Você escreveu o texto direto! Para reparar este módulo, busque o valor dentro do array usando chaves[indice].",
      };
    }

    if (compact.startsWith("mostrar(")) {
      return {
        isValid: false,
        message:
          "A linha mostrar(chave) já está na linha 3! Na linha 2, basta atribuir o item do array à variável chave.",
      };
    }

    return {
      isValid: false,
      message:
        'A linha ainda não recuperou "delta" do array. Use o formato: chave = chaves[indice].',
    };
  }

  // node-2: laço de repetição (energia = energia + 25)
  if (
    compact === "energia=energia+25" ||
    compact === "energia=25+energia" ||
    compact === "energia+=25"
  ) {
    return {
      isValid: true,
      simulatedOutput: "100",
      message:
        "Excelente! A cada uma das 4 voltas, energia soma 25 (25 → 50 → 75 → 100).",
    };
  }

  if (compact === "energia=25") {
    return {
      isValid: false,
      simulatedOutput: "25",
      message:
        "Quase! Escrever energia = 25 apenas substitui o valor por 25 em toda volta, sem acumular. Some 25 ao valor atual de energia.",
    };
  }

  if (compact === "energia=100") {
    return {
      isValid: false,
      simulatedOutput: "100 (sem acumular)",
      message:
        "Assim o laço apenas sobrescreve 100 em todas as voltas sem somar! Use o acumulador para somar 25 a cada ciclo.",
    };
  }

  const addMatch =
    compact.match(/^energia=energia\+(\d+)$/) ??
    compact.match(/^energia=(\d+)\+energia$/) ??
    compact.match(/^energia\+=(\d+)$/);

  if (addMatch) {
    const step = Number(addMatch[1]);
    const total = step * 4;
    return {
      isValid: false,
      simulatedOutput: String(total),
      message: `Somando ${step} em cada uma das 4 voltas, o resultado final seria ${total} — precisamos de 100!`,
    };
  }

  if (compact.includes("energia-")) {
    return {
      isValid: false,
      message:
        "Com subtração, a energia fica negativa em vez de subir até 100. Use o operador de soma (+).",
    };
  }

  if (compact.startsWith("mostrar(")) {
    return {
      isValid: false,
      message:
        "A instrução mostrar(energia) já está na linha 4! Dentro do laço, atualize a variável energia somando 25.",
    };
  }

  return {
    isValid: false,
    message:
      "A saída ainda não chegou a 100. Some 25 ao valor atual de energia usando o formato: energia = energia + 25.",
  };
}
