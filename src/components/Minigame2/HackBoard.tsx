import { useMemo } from "react";
import { Check, Cpu, Lock, LockOpen, Terminal } from "lucide-react";
import { GRID_SIZE } from "../../data/minigame1Data";
import { ACCESS_POINTS, START_POSITION } from "../../data/minigame2Data";
import type {
  AccessPointId,
  Position,
  RobotState,
} from "../../types/minigame2";
import { isSamePosition } from "../../utils/minigame1";
import {
  buildCircuitEdges,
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
  visitedKeys: string[];
  repairedNodes: AccessPointId[];
  firewallUnlocked: boolean;
  disabled: boolean;
  onCellClick: (position: Position) => void;
}

function HackBoard({
  robot,
  visitedKeys,
  repairedNodes,
  firewallUnlocked,
  disabled,
  onCellClick,
}: HackBoardProps) {
  const circuitEdges = useMemo(() => buildCircuitEdges(), []);

  const robotLeft = `${((robot.position.x + 0.5) / GRID_SIZE) * 100}%`;
  const robotTop = `${((robot.position.y + 0.5) / GRID_SIZE) * 100}%`;

  const boardAriaLabel = `Circuito de hack cinco por cinco. LAB está na coluna ${
    robot.position.x + 1
  }, linha ${robot.position.y + 1}. ${repairedNodes.length} de ${
    ACCESS_POINTS.length
  } pontos de acesso reparados. Firewall ${
    firewallUnlocked ? "desativado" : "ativo"
  }.`;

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
                : "bg-error-surface text-error-accent"
            }`}
          >
            {firewallUnlocked ? "Firewall aberto" : "Firewall ativo"}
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
        className="bg-deep-purple relative mx-auto aspect-square w-full max-w-md rounded-xl p-2.5 shadow-inner sm:p-3.5"
      >
        <div className="relative h-full w-full">
          {/* Camada de trilhas do circuito (estilo Dispatch) */}
          <svg
            viewBox="0 0 500 500"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          >
            {circuitEdges.map((edge) => {
              const fromKey = positionKey(edge.from);
              const toKey = positionKey(edge.to);
              const isEnergized =
                visitedKeys.includes(fromKey) && visitedKeys.includes(toKey);

              let stroke = "#4b386b";
              let strokeWidth = 6;
              let dashArray: string | undefined;

              if (edge.isFirewallEdge) {
                if (firewallUnlocked) {
                  stroke = "#2e8b57";
                  strokeWidth = 8;
                } else {
                  stroke = "#c53030";
                  strokeWidth = 6;
                  dashArray = "10 8";
                }
              } else if (isEnergized) {
                stroke = "#a786ff";
                strokeWidth = 8;
              }

              return (
                <line
                  key={`${fromKey}_${toKey}`}
                  x1={edge.from.x * 100 + 50}
                  y1={edge.from.y * 100 + 50}
                  x2={edge.to.x * 100 + 50}
                  y2={edge.to.y * 100 + 50}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={dashArray}
                />
              );
            })}
          </svg>

          {/* Grade 5x5 de nós */}
          <div className="relative z-10 grid h-full w-full grid-cols-5 grid-rows-5">
            {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
              const position: Position = {
                x: index % GRID_SIZE,
                y: Math.floor(index / GRID_SIZE),
              };
              const key = positionKey(position);
              const isObstacle = isMinigame2Obstacle(position);
              const isStart = isSamePosition(position, START_POSITION);
              const isFirewall = isFirewallPosition(position);
              const isGoal = isGoalPosition(position);
              const accessPoint = getAccessPointAt(position);
              const isNodeRepaired =
                accessPoint !== undefined &&
                repairedNodes.includes(accessPoint.id);
              const isVisited = visitedKeys.includes(key);
              const isRobotHere = isSamePosition(position, robot.position);
              const isAdjacent =
                !disabled &&
                !isObstacle &&
                getDirectionBetween(robot.position, position) !== null;

              if (isObstacle) {
                return (
                  <div key={key} className="p-1 sm:p-1.5">
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full items-center justify-center rounded-lg border border-white/5 bg-[#160f26]/85"
                    >
                      <span className="size-1.5 rounded-full bg-white/10" />
                    </div>
                  </div>
                );
              }

              let cellStyle =
                "border-white/20 bg-frame-purple text-white/80 hover:border-highlight-lilac";

              if (accessPoint) {
                cellStyle = isNodeRepaired
                  ? "border-2 border-success-border bg-success-accent/25 text-emerald-300"
                  : "border-2 border-mission-yellow bg-[#312154] text-mission-yellow shadow-[0_0_14px_rgba(255,227,107,0.28)]";
              } else if (isFirewall) {
                cellStyle = firewallUnlocked
                  ? "border-2 border-success-border bg-success-accent/25 text-emerald-300"
                  : "border-2 border-error-border bg-error-accent/30 text-red-300";
              } else if (isGoal) {
                cellStyle = firewallUnlocked
                  ? "border-2 border-mission-yellow bg-mission-yellow/20 text-mission-yellow shadow-[0_0_16px_rgba(255,227,107,0.38)]"
                  : "border border-mission-yellow/35 bg-frame-purple/90 text-mission-yellow/50";
              } else if (isVisited) {
                cellStyle =
                  "border-highlight-lilac/70 bg-[#3a285c] text-highlight-lilac";
              }

              return (
                <div key={key} className="p-1 sm:p-1.5">
                  <button
                    type="button"
                    tabIndex={-1}
                    disabled={!isAdjacent}
                    onClick={() => onCellClick(position)}
                    aria-label={
                      accessPoint
                        ? `${accessPoint.shortLabel}: ${accessPoint.name}`
                        : isFirewall
                          ? firewallUnlocked
                            ? "Firewall aberto"
                            : "Firewall bloqueado"
                          : isGoal
                            ? "Terminal Final"
                            : `Casa coluna ${position.x + 1}, linha ${
                                position.y + 1
                              }`
                    }
                    className={`font-reference flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-lg border text-[10px] font-bold transition-all sm:text-xs ${cellStyle} ${
                      isAdjacent
                        ? "cursor-pointer ring-1 ring-white/25 hover:scale-[1.04]"
                        : "cursor-default"
                    } ${isRobotHere ? "opacity-90" : ""}`}
                  >
                    {accessPoint ? (
                      <>
                        {isNodeRepaired ? (
                          <Check className="size-4" strokeWidth={3} />
                        ) : (
                          <Terminal className="size-3.5 sm:size-4" />
                        )}
                        <span className="leading-none">
                          {isNodeRepaired ? "OK" : accessPoint.shortLabel}
                        </span>
                      </>
                    ) : isFirewall ? (
                      <>
                        {firewallUnlocked ? (
                          <LockOpen className="size-4" />
                        ) : (
                          <Lock className="size-4" />
                        )}
                        <span className="hidden leading-none sm:inline">
                          {firewallUnlocked ? "LIVRE" : "TRAVA"}
                        </span>
                      </>
                    ) : isGoal ? (
                      <>
                        <Cpu className="size-4" />
                        <span className="leading-none">FIM</span>
                      </>
                    ) : isStart ? (
                      <span className="text-[9px] tracking-wide sm:text-[10px]">
                        INÍCIO
                      </span>
                    ) : (
                      <span
                        className={`size-2 rounded-full ${
                          isVisited ? "bg-highlight-lilac" : "bg-white/25"
                        }`}
                      />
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
              className="h-4/5 w-4/5 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>

      {/* Legenda */}
      <div className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="bg-primary-violet size-3 rounded-sm" />
          LAB
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="border-mission-yellow bg-deep-purple size-3 rounded-sm border-2" />
          Ponto de acesso
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span
            className={`size-3 rounded-sm ${
              firewallUnlocked ? "bg-success-border" : "bg-error-border"
            }`}
          />
          {firewallUnlocked ? "Firewall aberto" : "Firewall"}
        </span>

        <span className="text-secondary-text flex items-center gap-1.5 text-xs">
          <span className="bg-mission-yellow size-3 rounded-sm" />
          Terminal final
        </span>
      </div>
    </div>
  );
}

export default HackBoard;
