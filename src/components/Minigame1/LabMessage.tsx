import { INITIAL_MESSAGE } from "../../data/minigame1Data";
import type { GameResult } from "../../types/minigame1";

interface LabMessageProps {
  result: GameResult | null;
}

function LabMessage({ result }: LabMessageProps) {
  return (
    <div className="border-light-border bg-soft-surface flex gap-3 rounded-xl border p-4">
      <div
        aria-hidden="true"
        className="bg-lavender text-primary-violet flex size-11 shrink-0 items-center justify-center rounded-lg text-xl font-bold"
      >
        LAB
      </div>

      <div>
        <h3 className="font-display text-deep-purple text-sm font-bold">
          {result?.title ?? INITIAL_MESSAGE.title}
        </h3>

        <p
          aria-live="polite"
          className="text-secondary-text mt-1 text-sm leading-relaxed"
        >
          {result?.message ?? INITIAL_MESSAGE.message}
        </p>
      </div>
    </div>
  );
}

export default LabMessage;
