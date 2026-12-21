import { useState } from "react";
import Header from "../Header";
import MissionBanner from "../UI/MissionBanner";
import QuestionCard from "../QuestionCard";
import Minigame1 from "../Minigame1/Minigame1";
import Minigame2 from "../Minigame2/Minigame2";
import LAB from "../../assets/LAB.svg";
import type { QuestionAnswerResult, QuizQuestion } from "../../types/quiz";

interface GameScreenProps {
  questions: QuizQuestion[];
  onFinish: (score: number) => void;
}
type GameStage = "quiz" | "minigame";

const ACCESS_GOAL = 700;
const MAX_SCORE = 1000;
const TOTAL_CHALLENGES = 10;

const FIRST_MINIGAME = 4;
const SECOND_MINIGAME = 9;

function GameScreen({ questions, onFinish }: GameScreenProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [stage, setStage] = useState<GameStage>("quiz");
  const [score, setScore] = useState(0);

  // currentQuestion representa a posição no fluxo de desafios.
  const questionIndex =
    currentQuestion > FIRST_MINIGAME ? currentQuestion - 1 : currentQuestion;

  const question = questions[questionIndex];

  const questionNumber = currentQuestion + 1;
  const progress = (score / MAX_SCORE) * 100;

  const isFirstMinigame = currentQuestion === FIRST_MINIGAME;
  const isSecondMinigame = currentQuestion === SECOND_MINIGAME;

  function handleAnswerConfirmed(result: QuestionAnswerResult) {
    setScore((previousScore) => previousScore + result.earnedPoints);
  }

  function handleNextQuestion() {
    if (currentQuestion === FIRST_MINIGAME - 1) {
      setCurrentQuestion(FIRST_MINIGAME);
      setStage("minigame");
      return;
    }

    if (currentQuestion === SECOND_MINIGAME - 1) {
      setCurrentQuestion(SECOND_MINIGAME);
      setStage("minigame");
      return;
    }

    setCurrentQuestion((previousQuestion) => previousQuestion + 1);
  }

  function handleMinigameComplete(earnedPoints: number) {
    setScore((previousScore) => previousScore + earnedPoints);

    if (isFirstMinigame) {
      setCurrentQuestion(FIRST_MINIGAME + 1);
      setStage("quiz");
      return;
    }

    if (isSecondMinigame) {
      onFinish(score + earnedPoints);
    }
  }

  return (
    <>
      <Header>
        <span className="border-light-border font-reference text-primary-violet rounded-lg border px-4 py-2.5 text-sm font-semibold">
          DESAFIO {String(questionNumber).padStart(2, "0")} /{" "}
          {String(TOTAL_CHALLENGES).padStart(2, "0")}
        </span>
      </Header>

      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6">
        <MissionBanner
          identifier="LAB / RECUPERAÇÃO"
          status="ACESSO BLOQUEADO"
          labelledBy="game-mission-title"
        >
          <div className="grid gap-6 px-6 py-8 md:grid-cols-3 md:items-center md:px-10">
            <div className="md:col-span-2">
              <span className="bg-mission-yellow font-reference text-deep-purple inline-flex rounded-md px-3 py-1.5 text-xs font-bold uppercase">
                Missão de programação
              </span>

              <h1
                id="game-mission-title"
                className="font-display mt-3 text-2xl font-bold text-white md:text-3xl"
              >
                Operação:{" "}
                <span className="text-mission-yellow">Recuperar Acesso</span>
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
                Seu computador está bloqueado. Resolva os desafios de lógica com
                o robô LAB para recuperar o acesso.
              </p>

              <p className="font-reference mt-3 text-sm text-white/90">
                {TOTAL_CHALLENGES} desafios · Meta de acesso:{" "}
                <span className="text-mission-yellow font-semibold">
                  {ACCESS_GOAL} pontos
                </span>
              </p>
            </div>

            <div className="relative isolate flex justify-center md:justify-end">
              <div
                aria-hidden="true"
                className="bg-primary-violet/40 absolute top-1/2 left-1/2 -z-10 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              />

              <img
                src={LAB}
                alt="Foto do Assistente LAB"
                className="relative h-auto w-full max-w-80 object-contain"
              />
            </div>
          </div>
        </MissionBanner>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          <div className="min-w-0 lg:col-span-2">
            {stage === "minigame" && isFirstMinigame ? (
              <Minigame1 onComplete={handleMinigameComplete} />
            ) : stage === "minigame" && isSecondMinigame ? (
              <Minigame2 onComplete={handleMinigameComplete} />
            ) : question ? (
              <QuestionCard
                key={question.id}
                question={question}
                questionNumber={questionNumber}
                totalQuestions={TOTAL_CHALLENGES}
                isLastQuestion={false}
                onAnswerConfirmed={handleAnswerConfirmed}
                onNext={handleNextQuestion}
              />
            ) : null}
          </div>

          <aside className="flex flex-col gap-4">
            <section
              aria-labelledby="score-title"
              className="rounded-panel border-light-border shadow-panel border bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span className="bg-soft-yellow font-display text-deep-purple flex size-9 items-center justify-center rounded-lg text-lg font-bold">
                  #
                </span>

                <h2
                  id="score-title"
                  className="font-display text-deep-purple text-lg font-bold"
                >
                  Pontuação da missão
                </h2>
              </div>

              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-primary-violet text-4xl font-bold">
                  {score}
                </span>

                <span className="font-reference text-secondary-text text-sm">
                  / {MAX_SCORE.toLocaleString("pt-BR")} pts
                </span>
              </div>

              <p className="text-secondary-text mt-2 text-sm">
                Meta para liberar: {ACCESS_GOAL} pontos
              </p>

              <div
                role="progressbar"
                aria-label="Pontuação da missão"
                aria-valuemin={0}
                aria-valuemax={MAX_SCORE}
                aria-valuenow={score}
                className="bg-lavender mt-4 h-2 overflow-hidden rounded-full"
              >
                <div
                  className="bg-primary-violet h-full rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </section>

            <section
              aria-labelledby="progress-title"
              className="rounded-panel border-light-border shadow-panel border bg-white p-5"
            >
              <div className="flex items-center gap-3">
                <span className="bg-lavender font-reference text-primary-violet flex size-9 items-center justify-center rounded-lg text-sm font-bold">
                  {String(questionNumber).padStart(2, "0")}
                </span>

                <h2
                  id="progress-title"
                  className="font-display text-deep-purple text-lg font-bold"
                >
                  Progresso da missão
                </h2>
              </div>

              <p className="text-secondary-text mt-3 text-sm">
                Desafio {String(questionNumber).padStart(2, "0")} de{" "}
                {TOTAL_CHALLENGES}
              </p>

              <ol
                aria-label="Progresso dos desafios"
                className="mt-3 flex flex-wrap gap-1"
              >
                {Array.from({ length: TOTAL_CHALLENGES }, (_, index) => {
                  const isCompleted = index < currentQuestion;
                  const isCurrent = index === currentQuestion;

                  return (
                    <li key={index}>
                      <span
                        aria-current={isCurrent ? "step" : undefined}
                        aria-label={`Desafio ${index + 1}${
                          isCompleted
                            ? ", concluído"
                            : isCurrent
                              ? ", atual"
                              : ", não iniciado"
                        }`}
                        className={`font-reference flex size-7 items-center justify-center rounded-md text-xs ${
                          isCurrent
                            ? "bg-primary-violet text-white"
                            : isCompleted
                              ? "bg-lavender text-primary-violet font-semibold"
                              : "bg-soft-surface text-secondary-text"
                        }`}
                      >
                        {index + 1}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}

export default GameScreen;
