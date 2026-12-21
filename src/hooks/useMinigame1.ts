import { useEffect, useRef, useState } from "react";

import { FEEDBACK, INITIAL_ROBOT, MAX_COMMANDS } from "../data/minigame1Data";

import type { Command, GameResult, RobotState } from "../types/minigame1";

import { executeCommand } from "../utils/minigame1";

const MOVEMENT_DELAY = 450;

function useMinigame1() {
  const [program, setProgram] = useState<Command[]>([]);
  const [robot, setRobot] = useState<RobotState>(INITIAL_ROBOT);
  const [result, setResult] = useState<GameResult | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const mounted = useRef(true);
  const cancelled = useRef(false);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      cancelled.current = true;
    };
  }, []);

  const hasExecuted = isRunning || result !== null;
  const isProgramFull = program.length >= MAX_COMMANDS;

  function addCommand(command: Command) {
    if (hasExecuted || isProgramFull) return;

    setProgram((previous) => [...previous, command]);
  }

  function undo() {
    if (hasExecuted) return;

    setProgram((previous) => previous.slice(0, -1));
  }

  function clear() {
    if (hasExecuted) return;

    setProgram([]);
  }

  async function run() {
    if (program.length === 0 || hasExecuted) return;

    cancelled.current = false;
    setIsRunning(true);

    let currentRobot: RobotState = {
      position: { ...INITIAL_ROBOT.position },
      direction: INITIAL_ROBOT.direction,
    };

    setRobot(currentRobot);

    let finalResult: "wall" | "success" | "incomplete" = "incomplete";

    for (const command of program) {
      await new Promise((resolve) => setTimeout(resolve, MOVEMENT_DELAY));

      if (cancelled.current || !mounted.current) return;

      const execution = executeCommand(currentRobot, command);

      currentRobot = execution.robot;

      setRobot(currentRobot);

      if (execution.result === "wall") {
        finalResult = "wall";
        break;
      }

      if (execution.result === "success") {
        finalResult = "success";
        break;
      }
    }

    if (cancelled.current || !mounted.current) return;

    setResult({
      type: finalResult === "success" ? "success" : "error",
      ...FEEDBACK[finalResult],
    });

    setIsRunning(false);
  }

  function retry() {
    cancelled.current = true;

    setRobot(INITIAL_ROBOT);
    setProgram([]);
    setResult(null);
    setIsRunning(false);
  }

  return {
    program,
    robot,
    result,
    isRunning,
    hasExecuted,
    isProgramFull,
    addCommand,
    undo,
    clear,
    run,
    retry,
  };
}

export default useMinigame1;
