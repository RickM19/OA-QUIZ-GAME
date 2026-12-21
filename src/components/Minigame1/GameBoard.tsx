import {
  GOAL_POSITION,
  GRID_SIZE,
  OBSTACLES,
  START_POSITION,
} from "../../data/minigame1Data";

import type { Position, RobotState } from "../../types/minigame1";

import { isSamePosition } from "../../utils/minigame1";
import LabRobot from "./LabRobot";

interface GameBoardProps {
  robot: RobotState;
}

function GameBoard({ robot }: GameBoardProps) {
  function getCellContent(position: Position) {
    if (isSamePosition(position, GOAL_POSITION)) {
      return "⌑";
    }

    if (OBSTACLES.some((obstacle) => isSamePosition(obstacle, position))) {
      return "■";
    }

    if (isSamePosition(position, START_POSITION)) {
      return "INÍCIO";
    }

    return null;
  }

  const robotLeft = `${((robot.position.x + 0.5) / GRID_SIZE) * 100}%`;
  const robotTop = `${((robot.position.y + 0.5) / GRID_SIZE) * 100}%`;

  return (
    <div className="border-light-border rounded-xl border p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-deep-purple font-bold">
          Área de navegação
        </h3>

        <span className="font-reference text-secondary-text text-xs">
          Grade {GRID_SIZE} × {GRID_SIZE}
        </span>
      </div>

      <div
        role="img"
        aria-label="Tabuleiro de cinco por cinco casas. O LAB começa no canto inferior esquerdo, olhando para cima. O terminal fica no canto superior direito."
        className="bg-soft-surface relative mx-auto aspect-square w-full max-w-sm rounded-lg p-2"
      >
        <div className="grid h-full grid-cols-5 grid-rows-5 gap-1.5">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => {
            const position = {
              x: index % GRID_SIZE,
              y: Math.floor(index / GRID_SIZE),
            };

            const isGoal = isSamePosition(position, GOAL_POSITION);
            const isStart = isSamePosition(position, START_POSITION);
            const isBlocked = OBSTACLES.some((obstacle) =>
              isSamePosition(obstacle, position),
            );

            return (
              <div
                key={`${position.x}-${position.y}`}
                className={`flex min-w-0 items-center justify-center rounded-md text-xs font-bold transition-colors ${
                  isBlocked
                    ? "bg-frame-purple text-white"
                    : isGoal
                      ? "bg-soft-yellow text-deep-purple text-2xl"
                      : isStart
                        ? "bg-lavender text-primary-violet"
                        : "border-light-border border bg-white"
                }`}
              >
                {getCellContent(position)}
              </div>
            );
          })}
        </div>

        {/* Robô em uma camada independente */}
        <div
          className="pointer-events-none absolute z-10 flex aspect-square w-1/5 items-center justify-center"
          style={{
            left: robotLeft,
            top: robotTop,
            transform: "translate(-50%, -50%)",
            transition: "left 450ms ease-in-out, top 450ms ease-in-out",
          }}
        >
          <LabRobot
            direction={robot.direction}
            className="h-4/5 w-4/5 drop-shadow-md"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-4">
        <span className="text-secondary-text flex items-center gap-2 text-xs">
          <span className="bg-primary-violet size-3 rounded-sm" />
          LAB
        </span>

        <span className="text-secondary-text flex items-center gap-2 text-xs">
          <span className="bg-soft-yellow size-3 rounded-sm" />
          Terminal
        </span>

        <span className="text-secondary-text flex items-center gap-2 text-xs">
          <span className="bg-frame-purple size-3 rounded-sm" />
          Obstáculo
        </span>
      </div>
    </div>
  );
}

export default GameBoard;
