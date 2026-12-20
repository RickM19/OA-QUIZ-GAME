import { useEffect, useRef } from "react";
import useMinigame1 from "../../hooks/useMinigame1";

import MinigameHeader from "./MinigameHeader";
import LabMessage from "./LabMessage";
import MissionObjective from "./MissionObjective";
import GameBoard from "./GameBoard";
import CommandSequence from "./CommandSequence";
import CommandSelector from "./CommandSelector";
import GameControls from "./GameControls";
import MinigameResult from "./MinigameResult";

interface Minigame1Props {
  onComplete: (earnedPoints: number) => void;
}

function Minigame1({ onComplete }: Minigame1Props) {
  const game = useMinigame1();
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (game.result) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [game.result]);

  return (
    <section className="rounded-panel border-light-border shadow-panel flex flex-col gap-5 border bg-white p-5 md:p-6">
      <MinigameHeader />

      <LabMessage result={game.result} />

      <MissionObjective />

      <GameBoard robot={game.robot} />

      <CommandSequence program={game.program} />

      <CommandSelector
        onAddCommand={game.addCommand}
        disabled={game.hasExecuted}
      />

      <GameControls
        onUndo={game.undo}
        onClear={game.clear}
        onRun={game.run}
        disabled={game.hasExecuted}
        canRun={game.program.length > 0}
      />

      {game.result && (
        <div ref={resultRef} className="scroll-mt-6">
          <MinigameResult
            result={game.result}
            onRetry={game.retry}
            onContinue={() => onComplete(100)}
          />
        </div>
      )}
    </section>
  );
}

export default Minigame1;
