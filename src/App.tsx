import { useState } from "react";
import type { GameState } from "./types/quiz";
import StartScreen from "./components/StartScreen";
import EndScreen from "./components/EndScreen";
import GameScreen from "./components/GameScreen";

function App() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [finalScore, setFinalScore] = useState(0);

  function handleStart() {
    setGameState("playing");
  }

  function handleGameFinish(score: number) {
    setFinalScore(score);
    setGameState("end");
  }

  return (
    <div className="min-h-screen">
      {gameState === "start" && <StartScreen onStart={handleStart} />}
      {gameState === "playing" && <GameScreen onFinish={handleGameFinish} />}
      {gameState === "end" && <EndScreen />}
    </div>
  );
}

export default App;
