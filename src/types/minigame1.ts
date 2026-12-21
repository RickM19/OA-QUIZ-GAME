export type Command = "forward" | "left" | "right";

export type GameStage = "quiz" | "minigame";

export type GameResultType = "success" | "error";

export interface Position {
  x: number;
  y: number;
}

export interface RobotState {
  position: Position;
  direction: number;
}

export interface GameResult {
  type: GameResultType;
  title: string;
  message: string;
}

export interface MinigameCommand {
  id: Command;
  label: string;
  description: string;
  symbol: string;
}

export interface MinigameMessage {
  title: string;
  message: string;
}

export interface SimulationResult {
  robot: RobotState;
  result: "wall" | "incomplete" | "success";
}
