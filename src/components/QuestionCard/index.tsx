import { useId, useState } from "react";
import { ArrowRight, Flag, Lightbulb } from "lucide-react";
import { TOTAL_MISSION_CHALLENGES } from "../../data/questions";
import type {
  OptionLetter,
  QuestionAnswerResult,
  QuizQuestion,
} from "../../types/quiz";
import Button from "../UI/Button";
import QuestionContext from "./QuestionContext";
import QuestionFeedback from "./QuestionFeedback";
import QuestionHint from "./QuestionHint";
import QuestionOptions from "./QuestionOptions";

export interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions?: number;
  isLastQuestion?: boolean;
  onAnswerConfirmed?: (result: QuestionAnswerResult) => void;
  onNext: () => void;
}

interface InteractionState {
  questionId: number;
  selectedOptionId: OptionLetter | null;
  isConfirmed: boolean;
  showHint: boolean;
}

function formatStepNumber(value: number): string {
  return String(value).padStart(2, "0");
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions = TOTAL_MISSION_CHALLENGES,
  isLastQuestion = false,
  onAnswerConfirmed,
  onNext,
}: QuestionCardProps) {
  const uniqueId = useId();
  const titleId = `${uniqueId}-title`;
  const promptId = `${uniqueId}-prompt`;
  const hintId = `${uniqueId}-hint`;

  const [interaction, setInteraction] = useState<InteractionState>({
    questionId: question.id,
    selectedOptionId: null,
    isConfirmed: false,
    showHint: false,
  });

  const isCurrentQuestion = interaction.questionId === question.id;
  const selectedOptionId = isCurrentQuestion
    ? interaction.selectedOptionId
    : null;
  const isConfirmed = isCurrentQuestion ? interaction.isConfirmed : false;
  const showHint = isCurrentQuestion ? interaction.showHint : false;

  const isCorrect =
    isConfirmed && selectedOptionId === question.correctOptionId;

  function handleSelectOption(optionId: OptionLetter) {
    if (isConfirmed) return;

    setInteraction({
      questionId: question.id,
      selectedOptionId: optionId,
      isConfirmed: false,
      showHint,
    });
  }

  function handleToggleHint() {
    if (isConfirmed) return;

    setInteraction({
      questionId: question.id,
      selectedOptionId,
      isConfirmed: false,
      showHint: !showHint,
    });
  }

  function handleConfirm() {
    if (!selectedOptionId || isConfirmed) return;

    const answeredCorrectly = selectedOptionId === question.correctOptionId;

    setInteraction({
      questionId: question.id,
      selectedOptionId,
      isConfirmed: true,
      showHint: false,
    });

    onAnswerConfirmed?.({
      questionId: question.id,
      selectedOptionId,
      isCorrect: answeredCorrectly,
      earnedPoints: answeredCorrectly ? question.points : 0,
    });
  }

  return (
    <article
      aria-labelledby={titleId}
      className="rounded-panel border-light-border shadow-panel flex flex-col gap-5 border bg-white p-5 sm:p-6 md:p-7"
    >
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-lavender font-reference text-primary-violet inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold tracking-wider uppercase">
            <Flag className="size-3.5" aria-hidden="true" />
            DESAFIO {formatStepNumber(questionNumber)} /{" "}
            {formatStepNumber(totalQuestions)}
          </span>

          <span className="bg-soft-surface border-light-border font-reference text-secondary-text rounded-md border px-2.5 py-1 text-xs font-semibold">
            {question.topic}
          </span>
        </div>

        <h2
          id={titleId}
          className="font-display text-deep-purple text-2xl leading-tight font-bold sm:text-3xl"
        >
          {question.title}
        </h2>
      </header>

      <QuestionContext
        diary={question.diary}
        conceptTitle={question.conceptTitle}
        context={question.context}
        promptIntro={question.promptIntro}
        codeBlock={question.codeBlock}
      />

      <section aria-labelledby={promptId} className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1">
          <h3
            id={promptId}
            className="font-display text-deep-purple text-lg leading-snug font-bold sm:text-xl"
          >
            {question.question}
          </h3>

          <p className="font-reference text-secondary-text text-sm">
            {isConfirmed
              ? "Veja o resultado da sua escolha."
              : "Escolha uma alternativa e confirme sua resposta."}
          </p>
        </div>

        <QuestionOptions
          options={question.options}
          labelledBy={promptId}
          selectedOptionId={selectedOptionId}
          correctOptionId={question.correctOptionId}
          isConfirmed={isConfirmed}
          onSelect={handleSelectOption}
        />
      </section>

      {showHint && !isConfirmed && (
        <QuestionHint id={hintId} hint={question.hint} />
      )}

      <QuestionFeedback
        isConfirmed={isConfirmed}
        isCorrect={isCorrect}
        points={question.points}
        message={
          isCorrect ? question.feedback.correct : question.feedback.incorrect
        }
      />

      <footer className="border-light-border flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
        {!isConfirmed ? (
          <>
            <Button
              variant="outline"
              onClick={handleToggleHint}
              aria-expanded={showHint}
              aria-controls={hintId}
              className="w-full sm:w-auto"
            >
              <Lightbulb className="size-4" aria-hidden="true" />
              {showHint ? "Ocultar dica" : "Ver dica"}
            </Button>

            <Button
              variant="primary"
              onClick={handleConfirm}
              disabled={!selectedOptionId}
              className="w-full sm:w-auto"
            >
              Confirmar resposta
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </>
        ) : (
          <>
            <span
              className={`font-reference text-center text-sm font-semibold sm:text-left ${
                isCorrect ? "text-success-accent" : "text-secondary-text"
              }`}
            >
              {isCorrect ? "Desafio concluído" : "Revise a explicação acima"}
            </span>

            <Button
              variant="primary"
              onClick={onNext}
              className="w-full sm:w-auto"
            >
              {isLastQuestion ? "Ver resultado" : "Próximo desafio"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </>
        )}
      </footer>
    </article>
  );
}
