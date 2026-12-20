import type { GameResult } from "../../types/minigame1";

interface MinigameResultProps {
  result: GameResult;
  onRetry: () => void;
  onContinue: () => void;
}

function MinigameResult({ result, onRetry, onContinue }: MinigameResultProps) {
  const isSuccess = result.type === "success";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-xl border p-4 ${
        isSuccess ? "border-green-300 bg-green-50" : "border-red-300 bg-red-50"
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-lg font-bold ${
            isSuccess ? "bg-green-700 text-white" : "bg-red-700 text-white"
          }`}
        >
          {isSuccess ? "✓" : "!"}
        </span>

        <div>
          <h3
            className={`font-display font-bold ${
              isSuccess ? "text-green-800" : "text-red-800"
            }`}
          >
            {result.title}
          </h3>

          <p
            className={`mt-1 text-sm ${
              isSuccess ? "text-green-800" : "text-red-800"
            }`}
          >
            {result.message}
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        {isSuccess ? (
          <button
            type="button"
            onClick={onContinue}
            className="bg-primary-violet hover:bg-deep-purple rounded-lg px-5 py-3 text-sm font-bold text-white transition-colors"
          >
            Continuar missão →
          </button>
        ) : (
          <button
            type="button"
            onClick={onRetry}
            className="bg-primary-violet hover:bg-deep-purple rounded-lg px-5 py-3 text-sm font-bold text-white transition-colors"
          >
            Tentar novamente ↻
          </button>
        )}
      </div>
    </div>
  );
}

export default MinigameResult;
