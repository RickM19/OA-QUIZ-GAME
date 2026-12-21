import Header from "../Header";
import Button from "../UI/Button";
import MissionBanner from "../UI/MissionBanner";

interface StartScreenProps {
  onStart: () => void;
}

const instructions = [
  {
    number: "01",
    title: "Leia o desafio",
    description:
      "Leia o Diário do LAB e o enunciado. Depois, escolha a alternativa que faz sentido.",
  },
  {
    number: "02",
    title: "Confirme sua resposta",
    description:
      "Cada acerto vale 100 pontos. Se errar, leia a explicação do LAB e siga para o próximo desafio.",
  },
  {
    number: "03",
    title: "Alcance 700 pontos",
    description:
      "Responda aos 10 desafios. Ao final, o acesso será liberado se você tiver pelo menos 700 pontos.",
  },
];

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="bg-quiz-background min-h-screen">
      <Header>
        <span className="font-reference text-primary-violet bg-lavender rounded-md px-2 py-1 text-sm font-semibold tracking-wide">
          INSTRUÇÕES DA MISSÃO
        </span>
      </Header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8">
        <MissionBanner
          identifier="LAB / MODO DE RECUPERAÇÃO"
          status="ACESSO BLOQUEADO"
          labelledBy="mission-title"
        >
          <div className="grid gap-8 p-6 md:grid-cols-2 md:items-center md:p-8">
            <div className="flex flex-col gap-4">
              <span className="bg-mission-yellow font-reference text-deep-purple w-fit rounded-md px-3 py-1 text-xs font-bold tracking-wide">
                MISSÃO DE PROGRAMAÇÃO
              </span>

              <div className="flex flex-col gap-3">
                <h1
                  id="mission-title"
                  className="font-display text-3xl leading-tight font-bold md:text-4xl"
                >
                  Operação:
                  <br />
                  <span className="text-mission-yellow">Recuperar Acesso</span>
                </h1>

                <p className="font-reference max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
                  Você tentou entrar no seu computador, mas esqueceu a senha.
                  Sem ela, o acesso ficou bloqueado.
                </p>

                <p className="font-reference max-w-2xl text-sm leading-relaxed text-white/80 md:text-base">
                  LAB, seu robô assistente, abriu o modo de recuperação.
                  Responda aos 10 desafios de lógica e algoritmos. Cada acerto
                  vale 100 pontos. Some pelo menos 700 dos 1.000 pontos para
                  recuperar o acesso.
                </p>
              </div>
            </div>

            <aside
              aria-label="Terminal do LAB e pontuação inicial"
              className="rounded-panel flex flex-col gap-4 bg-white/10 p-4 md:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-reference text-xs font-semibold tracking-widest text-white/80">
                  &gt;_ TERMINAL DO LAB
                </span>

                <span className="font-reference text-xs font-semibold text-white/60">
                  01
                </span>
              </div>

              <div className="bg-deep-purple rounded-lg p-3">
                <span className="font-reference text-mission-yellow text-xs font-bold tracking-wide">
                  LAB / MENSAGEM RECEBIDA
                </span>

                <p className="font-reference mt-2 text-sm leading-relaxed text-white/90">
                  “Já abri o modo de recuperação. Agora é com você!”
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-reference text-xs font-semibold tracking-widest text-white/70">
                  PONTUAÇÃO DA MISSÃO
                </span>

                <div className="flex items-baseline gap-2">
                  <strong className="font-display text-mission-yellow text-4xl font-bold">
                    0
                  </strong>

                  <span className="font-reference text-sm text-white/70">
                    / 1.000 pts
                  </span>
                </div>

                <p className="font-reference text-xs text-white/80">
                  Meta para liberar: 700 pontos
                </p>
              </div>
            </aside>
          </div>
        </MissionBanner>

        <section
          aria-labelledby="instructions-title"
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1">
            <span className="font-reference text-primary-violet text-xs font-bold tracking-widest">
              MANUAL DA MISSÃO
            </span>

            <h2
              id="instructions-title"
              className="font-display text-deep-purple text-2xl font-bold"
            >
              Como jogar
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {instructions.map((instruction) => (
              <article
                key={instruction.number}
                className="rounded-panel border-light-border flex flex-col gap-3 border bg-white p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="bg-lavender font-reference text-primary-violet flex size-7 shrink-0 items-center justify-center rounded-md text-xs font-bold">
                    {instruction.number}
                  </span>

                  <h3 className="font-display text-deep-purple text-base font-bold">
                    {instruction.title}
                  </h3>
                </div>

                <p className="font-reference text-secondary-text text-sm leading-relaxed">
                  {instruction.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-label="Iniciar missão"
          className="rounded-panel bg-lavender flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-deep-purple text-base font-bold">
              Tudo pronto para a missão?
            </h2>

            <p className="font-reference text-secondary-text text-sm">
              O primeiro desafio só abre quando você iniciar o jogo.
            </p>
          </div>

          <Button onClick={onStart}>
            Iniciar jogo
            <span aria-hidden="true">→</span>
          </Button>
        </section>
      </main>
    </div>
  );
}
