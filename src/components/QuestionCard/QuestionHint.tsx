import { Lightbulb } from "lucide-react";

interface QuestionHintProps {
  id: string;
  hint: string;
}

export default function QuestionHint({ id, hint }: QuestionHintProps) {
  return (
    <div
      id={id}
      role="note"
      aria-label="Dica do LAB"
      className="bg-soft-yellow border-mission-yellow flex items-start gap-3 rounded-xl border p-4"
    >
      <div
        aria-hidden="true"
        className="bg-mission-yellow text-deep-purple flex size-8 shrink-0 items-center justify-center rounded-lg"
      >
        <Lightbulb className="size-4" strokeWidth={2.5} />
      </div>

      <div className="flex flex-col gap-0.5">
        <p className="font-reference text-deep-purple text-sm font-bold">
          Dica do LAB
        </p>

        <p className="font-reference text-deep-purple/90 text-sm leading-relaxed">
          {hint}
        </p>
      </div>
    </div>
  );
}
