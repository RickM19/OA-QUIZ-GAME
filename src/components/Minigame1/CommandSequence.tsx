import { COMMANDS, MAX_COMMANDS } from "../../data/minigame1Data";
import type { Command } from "../../types/minigame1";

interface CommandSequenceProps {
  program: Command[];
}

function CommandSequence({ program }: CommandSequenceProps) {
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-display text-deep-purple font-bold">
          Seus comandos
        </h3>

        <span className="font-reference text-secondary-text text-xs">
          {program.length}/{MAX_COMMANDS} instruções
        </span>
      </div>

      <div
        aria-label="Sequência de comandos programada"
        aria-live="polite"
        className="border-light-border bg-soft-surface mt-3 flex min-h-20 flex-wrap items-center gap-2 rounded-xl border p-3"
      >
        {program.length === 0 ? (
          <p className="text-secondary-text w-full text-center text-sm">
            Adicione comandos para montar seu algoritmo.
          </p>
        ) : (
          program.map((command, index) => {
            const commandData = COMMANDS.find((item) => item.id === command);

            return (
              <span
                key={`${command}-${index}`}
                className="bg-lavender text-primary-violet flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold"
              >
                <span aria-hidden="true" className="text-lg">
                  {commandData?.symbol}
                </span>

                <span>{index + 1}</span>
              </span>
            );
          })
        )}
      </div>
    </div>
  );
}

export default CommandSequence;
