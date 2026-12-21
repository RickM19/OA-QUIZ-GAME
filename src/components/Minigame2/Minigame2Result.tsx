import { ArrowRight, Check } from "lucide-react";
import { VICTORY_MESSAGE } from "../../data/minigame2Data";
import Button from "../UI/Button";

interface Minigame2ResultProps {
  onContinue: () => void;
}

function Minigame2Result({ onContinue }: Minigame2ResultProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="border-success-border bg-success-surface rounded-xl border p-4 sm:p-5"
    >
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="bg-success-accent flex size-8 shrink-0 items-center justify-center rounded-lg text-white"
        >
          <Check className="size-4" strokeWidth={3} />
        </span>

        <div>
          <h3 className="font-display text-success-accent font-bold">
            {VICTORY_MESSAGE.title}
          </h3>

          <p className="font-reference text-deep-purple/90 mt-1 text-sm leading-relaxed">
            {VICTORY_MESSAGE.message}
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <Button
          variant="primary"
          onClick={onContinue}
          className="w-full sm:w-auto"
        >
          Ver relatório final
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}

export default Minigame2Result;
