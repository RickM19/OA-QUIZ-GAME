import { useState } from "react";
import type { GameState } from "./types/quiz";
import StartScreen from "./components/StartScreen";
import EndScreen from "./components/EndScreen";
import GameScreen from "./components/GameScreen";
import { QUESTIONS } from "./data/questions";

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

  function handleRestart() {
    setFinalScore(0);
    setGameState("start");
  }

  return (
    <div className="min-h-screen">
      {gameState === "start" && <StartScreen onStart={handleStart} />}
      {gameState === "playing" && (
        <GameScreen questions={QUESTIONS} onFinish={handleGameFinish} />
      )}
      {gameState === "end" && (
        <EndScreen score={finalScore} onRestart={handleRestart} />
      )}
    </div>
  );
}

export default App;
