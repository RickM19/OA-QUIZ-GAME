import { AlertCircle, Check } from "lucide-react";

interface QuestionFeedbackProps {
  isConfirmed: boolean;
  isCorrect: boolean;
  points: number;
  message: string;
}

export default function QuestionFeedback({
  isConfirmed,
  isCorrect,
  points,
  message,
}: QuestionFeedbackProps) {
  return (
    <div aria-live="polite" aria-atomic="true">
      {isConfirmed && (
        <div
          className={`flex items-start gap-3 rounded-xl border p-4 ${
            isCorrect
              ? "border-success-border bg-success-surface"
              : "border-error-border bg-error-surface"
          }`}
        >
          <div
            aria-hidden="true"
            className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-white ${
              isCorrect ? "bg-success-accent" : "bg-error-accent"
            }`}
          >
            {isCorrect ? (
              <Check className="size-4" strokeWidth={3} />
            ) : (
              <AlertCircle className="size-4" strokeWidth={2.5} />
            )}
          </div>

          <div className="flex flex-col gap-1">
            <p
              className={`font-reference text-sm font-bold ${
                isCorrect ? "text-success-accent" : "text-error-accent"
              }`}
            >
              {isCorrect
                ? `Resposta correta! +${points} pontos`
                : "Resposta incorreta · +0 pontos"}
            </p>

            <p className="font-reference text-deep-purple/90 text-sm leading-relaxed">
              {message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
