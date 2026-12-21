import {
  DIRECTIONS,
  GRID_SIZE,
  GOAL_POSITION,
  OBSTACLES,
} from "../data/minigame1Data";

import type { Command, Position, RobotState } from "../types/minigame1";

export type MovementResult = "wall" | "success" | "incomplete";

export function isSamePosition(a: Position, b: Position): boolean {
  return a.x === b.x && a.y === b.y;
}

export function isObstacle(position: Position): boolean {
  return OBSTACLES.some((obstacle) => isSamePosition(obstacle, position));
}

export function isInsideGrid(position: Position): boolean {
  return (
    position.x >= 0 &&
    position.x < GRID_SIZE &&
    position.y >= 0 &&
    position.y < GRID_SIZE
  );
}

export function executeCommand(
  robot: RobotState,
  command: Command,
): { robot: RobotState; result: MovementResult } {
  const nextRobot: RobotState = {
    position: { ...robot.position },
    direction: robot.direction,
  };

  if (command === "left") {
    nextRobot.direction = (nextRobot.direction + 3) % 4;

    return { robot: nextRobot, result: "incomplete" };
  }

  if (command === "right") {
    nextRobot.direction = (nextRobot.direction + 1) % 4;

    return { robot: nextRobot, result: "incomplete" };
  }

  const movement = DIRECTIONS[nextRobot.direction];

  const nextPosition = {
    x: nextRobot.position.x + movement.x,
    y: nextRobot.position.y + movement.y,
  };

  if (!isInsideGrid(nextPosition) || isObstacle(nextPosition)) {
    return { robot: nextRobot, result: "wall" };
  }

  nextRobot.position = nextPosition;

  return {
    robot: nextRobot,
    result: isSamePosition(nextPosition, GOAL_POSITION)
      ? "success"
      : "incomplete",
  };
}
