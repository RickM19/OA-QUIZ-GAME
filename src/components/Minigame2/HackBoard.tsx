import { useMemo } from "react";
import { Check, Cpu, Terminal } from "lucide-react";
import { GRID_SIZE } from "../../data/minigame1Data";
import {
  ACCESS_POINTS,
  FIREWALL_POSITION,
  START_POSITION,
} from "../../data/minigame2Data";
import type {
  AccessPointId,
  Position,
  RobotState,
} from "../../types/minigame2";
import { isSamePosition } from "../../utils/minigame1";
import {
  buildCircuitEdges,
  edgeKey,
  getAccessPointAt,
  getDirectionBetween,
  isFirewallPosition,
  isGoalPosition,
  isMinigame2Obstacle,
  positionKey,
} from "../../utils/minigame2";
import LabRobot from "../Minigame1/LabRobot";

interface HackBoardProps {
  robot: RobotState;
  activeTrailNodeKeys: string[];
  activeTrailEdgeKeys: string[];
  repairedNodes: AccessPointId[];
  firewallUnlocked: boolean;
  disabled: boolean;
  onCellClick: (position: Position) => void;
}

function HackBoard({
  robot,
  activeTrailNodeKeys,
  activeTrailEdgeKeys,
  repairedNodes,
  firewallUnlocked,
  disabled,
  onCellClick,
}: HackBoardProps) {
  const circuitEdges = useMemo(() => buildCircuitEdges(), []);

  const robotLeft = `${((robot.position.x + 0.5) / GRID_SIZE) * 100}%`;
  const robotTop = `${((robot.position.y + 0.5) / GRID_SIZE) * 100}%`;

  const boardAriaLabel = `Circuito de hack cinco por cinco com pontos conectados por linhas. LAB está na coluna ${
    robot.position.x + 1
  }, linha ${robot.position.y + 1}. ${repairedNodes.length} de ${
    ACCESS_POINTS.length
  } nós solucionados. Ponte de acesso ${
    firewallUnlocked ? "abaixada e liberada" : "levantada"
  }.`;

  // Coordenadas em SVG (viewBox 500x500) dos pilares da ponte na célula (3, 0)
  const bridgeCenterY = FIREWALL_POSITION.y * 100 + 50;
  const bridgeLeftApproachStart = (FIREWALL_POSITION.x - 1) * 100 + 50;
  const bridgeLeftPierX = FIREWALL_POSITION.x * 100 + 6;
  const bridgeRightPierX = (FIREWALL_POSITION.x + 1) * 100 - 6;
  const bridgeRightApproachEnd = (FIREWALL_POSITION.x + 1) * 100 + 50;

  return (
    <div className="border-light-border rounded-xl border bg-white p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-deep-purple font-bold">
            Circuito de desbloqueio
          </h3>

          <span
            className={`font-reference rounded-md px-2 py-0.5 text-xs font-bold ${
              firewallUnlocked
                ? "bg-success-surface text-success-accent"
                : "bg-soft-yellow text-deep-purple"
            }`}
          >
            {firewallUnlocked ? "Ponte abaixada" : "Ponte levantada"}
          </span>
        </div>

        <span className="font-reference text-secondary-text text-xs">
          Grade {GRID_SIZE} × {GRID_SIZE} · {repairedNodes.length}/
          {ACCESS_POINTS.length} nós
        </span>
      </div>

      <div
        role="img"
        aria-label={boardAriaLabel}
        className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#160f26] p-3 shadow-inner sm:p-4"
      >
        <div className="relative h-full w-full">
          {/* Camada de linhas conectando os pontos (estilo Dispatch) */}
          <svg
            viewBox="0 0 500 500"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            {circuitEdges
              .filter((edge) => !edge.isFirewallEdge)
              .map((edge) => {
                const key = edgeKey(edge.from, edge.to);
                const isTrailActive = activeTrailEdgeKeys.includes(key);

                const x1 = edge.from.x * 100 + 50;
                const y1 = edge.from.y * 100 + 50;
                const x2 = edge.to.x * 100 + 50;
                const y2 = edge.to.y * 100 + 50;

                return (
                  <g key={key}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke="#4b396e"
                      strokeWidth={4}
                      strokeLinecap="round"
                    />

                    <g
                      className={`transition-opacity ease-out ${
                        isTrailActive
                          ? "opacity-100 duration-150"
                          : "opacity-0 duration-[1200ms]"
                      }`}
                    >
                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="rgba(167, 134, 255, 0.38)"
                        strokeWidth={14}
                        strokeLinecap="round"
                      />

                      <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#a786ff"
                        strokeWidth={5}
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                );
              })}

            {/* Conexões dos pilares da ponte (entre coluna 2 -> ponte -> terminal final) */}
            <line
              x1={bridgeLeftApproachStart}
              y1={bridgeCenterY}
              x2={bridgeLeftPierX}
              y2={bridgeCenterY}
              stroke={firewallUnlocked ? "#34d399" : "#7862a3"}
              strokeWidth={firewallUnlocked ? 5 : 4}
              strokeLinecap="round"
            />

            <line
              x1={bridgeRightPierX}
              y1={bridgeCenterY}
              x2={bridgeRightApproachEnd}
              y2={bridgeCenterY}
              stroke={firewallUnlocked ? "#34d399" : "#7862a3"}
              strokeWidth={firewallUnlocked ? 5 : 4}
              strokeLinecap="round"
            />
          </svg>

          {/* Grade 5x5 de pontos/nós */}
          <div className="relative z-10 grid h-full w-full grid-cols-5 grid-rows-5">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
              const position: Position = {
                x: index % GRID_SIZE,
                y: Math.floor(index / GRID_SIZE),
              };
              const key = positionKey(position);
              const isObstacle = isMinigame2Obstacle(position);
              const isStart = isSamePosition(position, START_POSITION);
              const isBridge = isFirewallPosition(position);
              const isGoal = isGoalPosition(position);
              const accessPoint = getAccessPointAt(position);
              const isNodeRepaired =
                accessPoint !== undefined &&
                repairedNodes.includes(accessPoint.id);
              const isTrailActive = activeTrailNodeKeys.includes(key);
              const isAdjacent =
                !disabled &&
                !isObstacle &&
                getDirectionBetween(robot.position, position) !== null;

              // Espaços sem circuito: apenas um ponto de fundo bem discreto
              if (isObstacle) {
                return (
                  <div
                    key={key}
                    aria-hidden="true"
                    className="flex items-center justify-center"
                  >
                    <span className="size-1 rounded-full bg-white/10" />
                  </div>
                );
              }

              // Célula da Ponte Levantada -> Abaixada
              if (isBridge) {
                return (
                  <div
                    key={key}
                    className="relative flex items-center justify-center"
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      disabled={!isAdjacent}
                      onClick={() => onCellClick(position)}
                      aria-label={
                        firewallUnlocked
                          ? "Ponte abaixada, passagem liberada"
                          : "Ponte levantada, passagem bloqueada"
                      }
                      className={`group relative flex h-full w-full items-center justify-center ${
                        isAdjacent ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      {/* Pilares laterais da ponte */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 left-0.5 h-5 w-1.5 -translate-y-1/2 rounded-full transition-colors duration-300 ${
                          firewallUnlocked ? "bg-emerald-400" : "bg-amber-300"
                        }`}
                      />

                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 right-0.5 h-5 w-1.5 -translate-y-1/2 rounded-full transition-colors duration-300 ${
                          firewallUnlocked ? "bg-emerald-400" : "bg-amber-300"
                        }`}
                      />

                      {/* Vão pontilhado visível apenas enquanto a ponte está levantada */}
                      {!firewallUnlocked && (
                        <span
                          aria-hidden="true"
                          className="w-[68%] border-t-2 border-dashed border-amber-300/35"
                        />
                      )}

                      {/* Folha esquerda da ponte (pivota para cima quando levantada e baixa para 0deg) */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 left-1.5 h-1.5 w-[44%] origin-left -translate-y-1/2 rounded-full transition-all duration-500 ease-out ${
                          firewallUnlocked
                            ? "rotate-0 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]"
                            : "-rotate-45 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                        }`}
                      />

                      {/* Folha direita da ponte (pivota para cima quando levantada e baixa para 0deg) */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 right-1.5 h-1.5 w-[44%] origin-right -translate-y-1/2 rounded-full transition-all duration-500 ease-out ${
                          firewallUnlocked
                            ? "rotate-0 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.75)]"
                            : "rotate-45 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.5)]"
                        }`}
                      />

                      {/* Ponto central da ponte quando abaixada */}
                      <span
                        aria-hidden="true"
                        className={`relative z-10 size-3.5 rounded-full border-2 transition-all duration-500 ${
                          firewallUnlocked
                            ? "scale-100 border-emerald-300 bg-emerald-500 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
                            : "scale-0 border-transparent bg-transparent"
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              // Nó de Ponto de Acesso (Vermelho = pendente -> Verde = solucionado)
              if (accessPoint) {
                return (
                  <div
                    key={key}
                    className="relative flex items-center justify-center"
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      disabled={!isAdjacent}
                      onClick={() => onCellClick(position)}
                      aria-label={`${accessPoint.shortLabel}: ${
                        accessPoint.name
                      }, ${isNodeRepaired ? "solucionado" : "pendente"}`}
                      className={`font-reference flex size-11 flex-col items-center justify-center rounded-full border-2 text-[10px] font-bold transition-all sm:size-13 sm:text-xs ${
                        isNodeRepaired
                          ? "border-emerald-400 bg-emerald-950/90 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.55)]"
                          : "border-red-400 bg-red-950/90 text-red-200 shadow-[0_0_18px_rgba(239,68,68,0.6)]"
                      } ${
                        isAdjacent
                          ? "cursor-pointer hover:scale-110"
                          : "cursor-default"
                      }`}
                    >
                      {isNodeRepaired ? (
                        <Check className="size-4 sm:size-5" strokeWidth={3} />
                      ) : (
                        <>
                          <Terminal className="size-3.5 sm:size-4" />
                          <span className="mt-0.5 leading-none">
                            {accessPoint.shortLabel.replace("NÓ ", "")}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                );
              }

              // Terminal Final
              if (isGoal) {
                return (
                  <div
                    key={key}
                    className="relative flex items-center justify-center"
                  >
                    <button
                      type="button"
                      tabIndex={-1}
                      disabled={!isAdjacent}
                      onClick={() => onCellClick(position)}
                      aria-label="Terminal Final"
                      className={`font-reference flex size-11 flex-col items-center justify-center rounded-full border-2 text-[10px] font-bold transition-all sm:size-13 sm:text-xs ${
                        firewallUnlocked
                          ? "border-mission-yellow text-mission-yellow bg-[#332710] shadow-[0_0_20px_rgba(255,227,107,0.55)]"
                          : "border-mission-yellow/35 text-mission-yellow/45 bg-[#23193b]"
                      } ${
                        isAdjacent
                          ? "cursor-pointer hover:scale-110"
                          : "cursor-default"
                      }`}
                    >
                      <Cpu className="size-3.5 sm:size-4" />
                      <span className="mt-0.5 leading-none">FIM</span>
                    </button>
                  </div>
                );
              }

              // Ponto comum do circuito (ou ponto de início)
              return (
                <div
                  key={key}
                  className="relative flex items-center justify-center"
                >
                  <button
                    type="button"
                    tabIndex={-1}
                    disabled={!isAdjacent}
                    onClick={() => onCellClick(position)}
                    aria-label={
                      isStart
                        ? "Ponto inicial"
                        : `Ponto coluna ${position.x + 1}, linha ${
                            position.y + 1
                          }`
                    }
                    className={`group flex h-full w-full flex-col items-center justify-center ${
                      isAdjacent ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <span
                      className={`relative flex items-center justify-center rounded-full border-2 transition-all ease-out ${
                        isTrailActive ? "duration-150" : "duration-[1200ms]"
                      } ${
                        isStart
                          ? isTrailActive
                            ? "border-highlight-lilac bg-primary-violet/45 size-7 shadow-[0_0_16px_rgba(167,134,255,0.65)] sm:size-8"
                            : "border-highlight-lilac/70 size-7 bg-[#2e1e52] sm:size-8"
                          : isTrailActive
                            ? "border-highlight-lilac bg-primary-violet/45 size-5 shadow-[0_0_14px_rgba(167,134,255,0.65)] sm:size-6"
                            : "border-highlight-lilac/45 size-5 bg-[#24183d] sm:size-6"
                      } ${
                        isAdjacent
                          ? "group-hover:border-mission-yellow group-hover:scale-125"
                          : ""
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full transition-colors ease-out ${
                          isTrailActive ? "duration-150" : "duration-[1200ms]"
                        } ${
                          isTrailActive || isStart
                            ? "bg-highlight-lilac"
                            : "bg-highlight-lilac/40"
                        }`}
                      />
                    </span>

                    {isStart && (
                      <span className="font-reference text-highlight-lilac/90 mt-1 text-[9px] font-bold tracking-wider">
                        INÍCIO
                      </span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Robô LAB reutilizado do Minigame 1 em camada independente */}
          <div
            className="pointer-events-none absolute z-20 flex aspect-square w-1/5 items-center justify-center"
            style={{
              left: robotLeft,
              top: robotTop,
              transform: "translate(-50%, -50%)",
              transition: "left 180ms ease-out, top 180ms ease-out",
            }}
          >
            <LabRobot
              direction={robot.direction}
              className="h-3/4 w-3/4 drop-shadow-[0_4px_10px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="bg-primary-violet size-3 rounded-full" />
          LAB
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="size-3 rounded-full border-2 border-red-500 bg-red-500/30" />
          Nó pendente
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="size-3 rounded-full border-2 border-emerald-500 bg-emerald-500/30" />
          Nó solucionado
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span
            className={`h-1.5 w-4 rounded-full ${
              firewallUnlocked ? "bg-emerald-500" : "bg-amber-400"
            }`}
          />
          {firewallUnlocked ? "Ponte abaixada" : "Ponte levantada"}
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="bg-mission-yellow size-3 rounded-full" />
          Terminal final
        </span>
      </div>
    </div>
  );
}

export default HackBoard;
