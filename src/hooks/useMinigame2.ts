import { useCallback, useEffect, useRef, useState } from "react";
import {
  ACCESS_POINTS,
  FIREWALL_UNLOCKED_MESSAGE,
  INITIAL_MESSAGE,
  INITIAL_ROBOT,
  VICTORY_MESSAGE,
} from "../data/minigame2Data";
import type {
  AccessPointChallenge,
  AccessPointId,
  CodeValidationResult,
  MinigameMessage,
  MoveDirection,
  Position,
  RobotState,
} from "../types/minigame2";
import {
  attemptMove,
  edgeKey,
  getAccessPointAt,
  getDirectionBetween,
  isFirewallUnlocked,
  positionKey,
  validateAccessPointCode,
} from "../utils/minigame2";

const TRAIL_HOLD_MS = 1200;

function useMinigame2() {
  const [robot, setRobot] = useState<RobotState>(INITIAL_ROBOT);
  const [activeTrailNodeKeys, setActiveTrailNodeKeys] = useState<string[]>([]);
  const [activeTrailEdgeKeys, setActiveTrailEdgeKeys] = useState<string[]>([]);
  const [repairedNodes, setRepairedNodes] = useState<AccessPointId[]>([]);
  const [activeNodeId, setActiveNodeId] = useState<AccessPointId | null>(null);
  const [codeInput, setCodeInput] = useState("");
  const [validation, setValidation] = useState<CodeValidationResult | null>(
    null,
  );
  const [showHint, setShowHint] = useState(false);
  const [labMessage, setLabMessage] =
    useState<MinigameMessage>(INITIAL_MESSAGE);
  const [isCompleted, setIsCompleted] = useState(false);

  const nodeTimersRef = useRef<Map<string, number>>(new Map());
  const edgeTimersRef = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const nodeTimers = nodeTimersRef.current;
    const edgeTimers = edgeTimersRef.current;

    return () => {
      nodeTimers.forEach((timerId) => window.clearTimeout(timerId));
      nodeTimers.clear();
      edgeTimers.forEach((timerId) => window.clearTimeout(timerId));
      edgeTimers.clear();
    };
  }, []);

  const flashTrailNode = useCallback((key: string) => {
    const existingTimer = nodeTimersRef.current.get(key);
    if (existingTimer !== undefined) {
      window.clearTimeout(existingTimer);
    }

    setActiveTrailNodeKeys((previous) =>
      previous.includes(key) ? previous : [...previous, key],
    );

    const timerId = window.setTimeout(() => {
      nodeTimersRef.current.delete(key);
      setActiveTrailNodeKeys((previous) =>
        previous.filter((item) => item !== key),
      );
    }, TRAIL_HOLD_MS);

    nodeTimersRef.current.set(key, timerId);
  }, []);

  const flashTrailEdge = useCallback((key: string) => {
    const existingTimer = edgeTimersRef.current.get(key);
    if (existingTimer !== undefined) {
      window.clearTimeout(existingTimer);
    }

    setActiveTrailEdgeKeys((previous) =>
      previous.includes(key) ? previous : [...previous, key],
    );

    const timerId = window.setTimeout(() => {
      edgeTimersRef.current.delete(key);
      setActiveTrailEdgeKeys((previous) =>
        previous.filter((item) => item !== key),
      );
    }, TRAIL_HOLD_MS);

    edgeTimersRef.current.set(key, timerId);
  }, []);

  const firewallUnlocked = isFirewallUnlocked(repairedNodes);

  const activeNode: AccessPointChallenge | null =
    ACCESS_POINTS.find((node) => node.id === activeNodeId) ?? null;

  const isActiveNodeRepaired =
    activeNodeId !== null && repairedNodes.includes(activeNodeId);

  const standingUnrepairedNode = (() => {
    const node = getAccessPointAt(robot.position);
    if (!node || repairedNodes.includes(node.id)) return null;
    return node;
  })();

  const openNodeTerminal = useCallback((nodeId: AccessPointId) => {
    const node = ACCESS_POINTS.find((item) => item.id === nodeId);
    if (!node) return;

    setActiveNodeId(nodeId);
    setCodeInput("");
    setValidation(null);
    setShowHint(false);
    setLabMessage({
      title: `${node.shortLabel} · ${node.name}`,
      message: `Acesso aberto! Complete a linha de código que falta para gerar a saída "${node.expectedOutput}".`,
    });
  }, []);

  const closeTerminal = useCallback(() => {
    setActiveNodeId(null);
    setCodeInput("");
    setValidation(null);
    setShowHint(false);
  }, []);

  const move = useCallback(
    (direction: MoveDirection) => {
      if (activeNodeId !== null || isCompleted) return;

      const attempt = attemptMove(robot, direction, repairedNodes);
      setRobot(attempt.robot);

      if (attempt.outcome === "blocked") {
        setLabMessage({
          title: "Trilha bloqueada",
          message:
            "Não há conexão de circuito nessa direção. Siga as linhas iluminadas do mapa.",
        });
        return;
      }

      if (attempt.outcome === "firewall_locked") {
        const remaining = ACCESS_POINTS.length - repairedNodes.length;
        setLabMessage({
          title: "Ponte levantada!",
          message: `A ponte para o Terminal Final ainda está levantada. Solucione ${
            remaining === 1
              ? "o nó vermelho restante"
              : `os ${remaining} nós vermelhos`
          } para baixar a passagem.`,
        });
        return;
      }

      flashTrailNode(positionKey(robot.position));
      flashTrailNode(positionKey(attempt.robot.position));
      flashTrailEdge(edgeKey(robot.position, attempt.robot.position));

      if (attempt.outcome === "access_point" && attempt.accessPointId) {
        openNodeTerminal(attempt.accessPointId);
        return;
      }

      if (attempt.outcome === "repaired_point") {
        setLabMessage({
          title: "Nó já solucionado",
          message: firewallUnlocked
            ? "Este nó já está verde e ativo! Atravesse a ponte abaixada até o Terminal Final."
            : "Este nó já foi solucionado! Siga pelas trilhas até o outro nó vermelho.",
        });
        return;
      }

      if (attempt.outcome === "goal") {
        setIsCompleted(true);
        setLabMessage(VICTORY_MESSAGE);
        return;
      }

      if (firewallUnlocked) {
        setLabMessage({
          title: "Ponte liberada!",
          message:
            "A ponte de acesso já está abaixada no topo direito. Atravesse para alcançar o Terminal Final.",
        });
      }
    },
    [
      activeNodeId,
      firewallUnlocked,
      flashTrailEdge,
      flashTrailNode,
      isCompleted,
      openNodeTerminal,
      repairedNodes,
      robot,
    ],
  );

  const moveToPosition = useCallback(
    (target: Position) => {
      if (activeNodeId !== null || isCompleted) return;

      const direction = getDirectionBetween(robot.position, target);
      if (direction === null) return;

      move(direction);
    },
    [activeNodeId, isCompleted, move, robot.position],
  );

  function updateCodeInput(value: string) {
    setCodeInput(value);
    if (validation && !validation.isValid) {
      setValidation(null);
    }
  }

  function toggleHint() {
    setShowHint((previous) => !previous);
  }

  function submitCode() {
    if (!activeNodeId || isActiveNodeRepaired) return;

    const result = validateAccessPointCode(activeNodeId, codeInput);
    setValidation(result);

    if (!result.isValid) {
      setLabMessage({
        title: "Erro na execução do módulo",
        message: result.message,
      });
      return;
    }

    const updatedRepaired = repairedNodes.includes(activeNodeId)
      ? repairedNodes
      : [...repairedNodes, activeNodeId];

    setRepairedNodes(updatedRepaired);
    setShowHint(false);

    if (isFirewallUnlocked(updatedRepaired)) {
      setLabMessage(FIREWALL_UNLOCKED_MESSAGE);
    } else {
      const node = ACCESS_POINTS.find((item) => item.id === activeNodeId);
      setLabMessage({
        title: `${node?.shortLabel ?? "Módulo"} reparado!`,
        message:
          node?.successMessage ??
          "Módulo reparado com sucesso! Agora siga para o próximo ponto de acesso.",
      });
    }
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (isCompleted) return;

      if (activeNodeId !== null) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeTerminal();
        }
        return;
      }

      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName;
      if (
        tagName === "INPUT" ||
        tagName === "TEXTAREA" ||
        tagName === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      let direction: MoveDirection | null = null;

      if (event.key === "ArrowUp" || key === "w") direction = 0;
      else if (event.key === "ArrowRight" || key === "d") direction = 1;
      else if (event.key === "ArrowDown" || key === "s") direction = 2;
      else if (event.key === "ArrowLeft" || key === "a") direction = 3;

      if (direction !== null) {
        if (event.key.startsWith("Arrow")) {
          event.preventDefault();
        }
        move(direction);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeNodeId, closeTerminal, isCompleted, move]);

  return {
    robot,
    activeTrailNodeKeys,
    activeTrailEdgeKeys,
    repairedNodes,
    firewallUnlocked,
    activeNode,
    isActiveNodeRepaired,
    standingUnrepairedNode,
    codeInput,
    validation,
    showHint,
    labMessage,
    isCompleted,
    move,
    moveToPosition,
    openNodeTerminal,
    closeTerminal,
    updateCodeInput,
    toggleHint,
    submitCode,
  };
}

export default useMinigame2;
