import { COMMANDS } from "../../data/minigame1Data";
import type { Command } from "../../types/minigame1";

interface CommandSelectorProps {
  onAddCommand: (command: Command) => void;
  disabled: boolean;
}

function CommandSelector({ onAddCommand, disabled }: CommandSelectorProps) {
  return (
    <div>
      <h3 className="font-display text-deep-purple mb-3 text-sm font-bold">
        Escolha uma instrução
      </h3>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {COMMANDS.map((command) => (
          <button
            key={command.id}
            type="button"
            onClick={() => onAddCommand(command.id)}
            disabled={disabled}
            className="border-light-border hover:border-primary-violet hover:bg-lavender flex items-center gap-3 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="bg-lavender text-primary-violet flex size-10 shrink-0 items-center justify-center rounded-lg text-xl font-bold">
              {command.symbol}
            </span>

            <span>
              <span className="font-display text-deep-purple block text-sm font-bold">
                {command.label}
              </span>

              <span className="text-secondary-text block text-xs">
                {command.description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default CommandSelector;
