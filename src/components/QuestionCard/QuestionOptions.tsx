import { Check, X } from "lucide-react";
import type { OptionLetter, QuestionOption } from "../../types/quiz";

interface QuestionOptionsProps {
  options: QuestionOption[];
  labelledBy: string;
  selectedOptionId: OptionLetter | null;
  correctOptionId: OptionLetter;
  isConfirmed: boolean;
  onSelect: (optionId: OptionLetter) => void;
}

export default function QuestionOptions({
  options,
  labelledBy,
  selectedOptionId,
  correctOptionId,
  isConfirmed,
  onSelect,
}: QuestionOptionsProps) {
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      className="grid gap-3 sm:grid-cols-2"
    >
      {options.map((option) => {
        const isSelected = selectedOptionId === option.id;
        const isCorrectOption = option.id === correctOptionId;
        const isWrongSelected = isConfirmed && isSelected && !isCorrectOption;
        const isHighlightedCorrect = isConfirmed && isCorrectOption;

        let cardClasses =
          "border-light-border bg-soft-surface/60 text-deep-purple hover:border-highlight-lilac hover:bg-lavender/40";
        let badgeClasses = "bg-lavender text-primary-violet";

        if (!isConfirmed && isSelected) {
          cardClasses =
            "border-primary-violet bg-lavender/70 text-deep-purple ring-2 ring-primary-violet/20";
          badgeClasses = "bg-primary-violet text-white";
        } else if (isHighlightedCorrect) {
          cardClasses =
            "border-success-border bg-success-surface text-deep-purple";
          badgeClasses = "bg-success-accent text-white";
        } else if (isWrongSelected) {
          cardClasses = "border-error-border bg-error-surface text-deep-purple";
          badgeClasses = "bg-error-accent text-white";
        } else if (isConfirmed) {
          cardClasses =
            "border-light-border bg-soft-surface/50 text-secondary-text opacity-75";
          badgeClasses = "bg-lavender/70 text-primary-violet/70";
        }

        return (
          <button
            key={option.id}
            type="button"
            disabled={isConfirmed}
            aria-pressed={isSelected}
            onClick={() => onSelect(option.id)}
            className={`font-reference flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm leading-relaxed transition-colors enabled:cursor-pointer disabled:cursor-default ${cardClasses}`}
          >
            <span
              aria-hidden="true"
              className={`flex size-7 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors ${badgeClasses}`}
            >
              {option.id}
            </span>

            <span className="flex-1 pt-0.5 font-medium">
              <span className="sr-only">Alternativa {option.id}: </span>
              {option.text}
              {isHighlightedCorrect && (
                <span className="sr-only"> (Resposta correta)</span>
              )}
              {isWrongSelected && (
                <span className="sr-only"> (Sua escolha, incorreta)</span>
              )}
            </span>

            {isHighlightedCorrect && (
              <Check
                className="text-success-accent mt-1 size-4 shrink-0"
                strokeWidth={2.75}
                aria-hidden="true"
              />
            )}

            {isWrongSelected && (
              <X
                className="text-error-accent mt-1 size-4 shrink-0"
                strokeWidth={2.75}
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
