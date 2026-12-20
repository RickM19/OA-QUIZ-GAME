interface GameControlsProps {
  onUndo: () => void;
  onClear: () => void;
  onRun: () => void;
  disabled: boolean;
  canRun: boolean;
}

function GameControls({
  onUndo,
  onClear,
  onRun,
  disabled,
  canRun,
}: GameControlsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={onUndo}
        disabled={disabled}
        className="border-light-border text-deep-purple hover:bg-soft-surface rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        Desfazer
      </button>

      <button
        type="button"
        onClick={onClear}
        disabled={disabled}
        className="border-light-border text-deep-purple hover:bg-soft-surface rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        Limpar
      </button>

      <button
        type="button"
        onClick={onRun}
        disabled={disabled || !canRun}
        className="bg-primary-violet hover:bg-deep-purple ml-auto rounded-lg px-5 py-2.5 text-sm font-bold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50"
      >
        Executar algoritmo →
      </button>
    </div>
  );
}

export default GameControls;
