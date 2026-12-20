import Header from "../Header";
import Button from "../UI/Button";

interface EndScreenProps {
  score: number;
  onRestart: () => void;
}

function EndScreen({ score, onRestart }: EndScreenProps) {
  const isApproved = score >= 700;

  const result = {
    status: isApproved ? "Acesso recuperado!" : "Acesso bloqueado",
    description: isApproved
      ? "Você terminou os 10 desafios e atingiu a meta de 700 pontos. O computador voltou a abrir!"
      : "Você terminou os 10 desafios, mas não chegou aos 700 pontos. Você pode jogar novamente para tentar recuperar o acesso.",
    message: isApproved
      ? "Computador de volta! Você encontrou padrões, organizou instruções e usou a lógica para resolver cada desafio. Eu abri o modo de recuperação, mas foi você quem abriu o caminho."
      : "Nem toda missão dá certo na primeira vez. Revise o que aprendeu com as explicações e tente de novo. Cada desafio é uma chance de praticar.",
    signature: isApproved ? "Até a próxima missão!" : "Vamos tentar de novo?",
  };

  return (
    <div className="min-h-screen">
      <Header>
        <span className="bg-lavender font-reference text-primary-violet rounded-md px-3 py-1.5 text-xs font-semibold tracking-wide">
          RELATÓRIO DA MISSÃO
        </span>
      </Header>

      <main className="mx-auto max-w-7xl space-y-5 px-6 py-8 md:px-10 lg:px-16">
        <section
          aria-labelledby="result-title"
          className="rounded-hero bg-deep-purple overflow-hidden text-white"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 md:px-8">
            <span className="font-reference text-lavender text-xs font-semibold tracking-widest">
              ● LAB_01 /{" "}
              {isApproved
                ? "RECUPERAÇÃO CONCLUÍDA"
                : "RELATÓRIO DE RECUPERAÇÃO"}
            </span>

            <span className="font-reference text-mission-yellow text-xs font-bold tracking-wider">
              {isApproved ? "✓ ACESSO LIBERADO" : "ACESSO BLOQUEADO"}
            </span>
          </div>

          <div className="grid items-center gap-8 p-6 md:grid-cols-[1.5fr_1fr] md:p-8">
            <div>
              <span className="bg-mission-yellow font-reference text-deep-purple inline-block rounded-md px-3 py-1.5 text-xs font-bold tracking-wide">
                OPERAÇÃO: CÓDIGO SECRETO
              </span>

              <h1
                id="result-title"
                className="font-display mt-5 text-4xl leading-tight font-bold md:text-5xl"
              >
                Acesso
                <br />
                <span className="text-mission-yellow">
                  {isApproved ? "recuperado!" : "bloqueado"}
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
                {result.description}
              </p>
            </div>

            <div className="rounded-panel bg-frame-purple p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-reference text-xs font-bold tracking-widest">
                  &gt;_ TERMINAL DO LAB
                </span>
                <span className="font-reference text-lavender text-xs">
                  LAB_01
                </span>
              </div>

              <div className="bg-deep-purple rounded-xl p-4">
                <span className="font-reference text-lavender text-xs font-semibold tracking-widest">
                  PONTUAÇÃO FINAL
                </span>

                <div className="mt-2 flex items-baseline gap-2">
                  <strong className="font-display text-mission-yellow text-4xl">
                    {score}
                  </strong>
                  <span className="text-sm text-white/70">/ 1.000 pts</span>
                </div>

                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-mission-yellow font-semibold">
                    {isApproved ? "✓ Meta alcançada" : "Meta não alcançada"}
                  </span>
                  <span className="text-white/70">Meta: 700 pts</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 text-xs text-white/70">
                <span>
                  {isApproved
                    ? "Modo de recuperação encerrado"
                    : "O acesso ainda está bloqueado"}
                </span>

                <span className="text-mission-yellow font-bold">
                  {isApproved ? "✓" : "!"}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="message-title"
          className="rounded-panel border-light-border shadow-panel border bg-white p-6 md:p-8"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="bg-lavender font-display text-primary-violet flex size-9 items-center justify-center rounded-lg font-bold">
              &gt;_
            </span>

            <h2
              id="message-title"
              className="font-reference text-primary-violet text-xs font-bold tracking-widest"
            >
              LAB / TRANSMISSÃO FINAL
            </h2>
          </div>

          <blockquote className="font-display text-lg leading-relaxed font-bold md:text-xl">
            “{result.message}”
          </blockquote>

          <p className="font-reference text-primary-violet mt-4 text-sm font-semibold">
            {result.signature} · LAB, seu robô assistente
          </p>
        </section>

        <section className="rounded-panel bg-lavender flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display font-bold">Missão concluída</h2>

            <div className="font-reference text-primary-violet mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              <span>10 de 10 desafios respondidos</span>
              <span>Meta de acesso: 700 pontos</span>
            </div>
          </div>

          <Button onClick={onRestart} className="w-full shrink-0 sm:w-auto">
            Jogar novamente
            <span aria-hidden="true">→</span>
          </Button>
        </section>
      </main>
    </div>
  );
}

export default EndScreen;
