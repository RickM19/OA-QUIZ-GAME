import type { MinigameMessage, Position, RobotState } from "./minigame1";

export type { MinigameMessage, Position, RobotState };

export type MoveDirection = 0 | 1 | 2 | 3;

export type AccessPointId = "node-1" | "node-2";

export interface AccessPointChallenge {
  id: AccessPointId;
  shortLabel: string;
  name: string;
  topic: string;
  position: Position;
  description: string;
  expectedOutput: string;
  linesBefore: string[];
  linesAfter: string[];
  indentSpaces: number;
  placeholder: string;
  hint: string;
  successMessage: string;
}

export interface CodeValidationResult {
  isValid: boolean;
  message: string;
  simulatedOutput?: string;
}

export interface MoveAttemptResult {
  robot: RobotState;
  outcome:
    | "moved"
    | "blocked"
    | "firewall_locked"
    | "access_point"
    | "repaired_point"
    | "goal";
  accessPointId?: AccessPointId;
}

export interface CircuitEdge {
  from: Position;
  to: Position;
  isFirewallEdge: boolean;
}
