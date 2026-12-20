import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  CircleDashed,
  Terminal,
} from "lucide-react";
import { ACCESS_POINTS } from "../../data/minigame2Data";
import type {
  AccessPointChallenge,
  AccessPointId,
  MoveDirection,
} from "../../types/minigame2";
import Button from "../UI/Button";

interface MovementControlsProps {
  repairedNodes: AccessPointId[];
  standingUnrepairedNode: AccessPointChallenge | null;
  disabled: boolean;
  onMove: (direction: MoveDirection) => void;
  onOpenNode: (nodeId: AccessPointId) => void;
}

function MovementControls({
  repairedNodes,
  standingUnrepairedNode,
  disabled,
  onMove,
  onOpenNode,
}: MovementControlsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Controle direcional acessível por TAB, clique e toque */}
      <div className="border-light-border bg-soft-surface flex flex-col items-center justify-between gap-3 rounded-xl border p-4">
        <div className="w-full text-center">
          <h3 className="font-display text-deep-purple text-sm font-bold">
            Controle de navegação
          </h3>

          <p className="font-reference text-secondary-text mt-0.5 text-xs">
            Use as setas, WASD ou os botões abaixo
          </p>
        </div>

        <div
          role="group"
          aria-label="Controles de direção do LAB"
          className="grid grid-cols-3 gap-2"
        >
          <div aria-hidden="true" />

          <button
            type="button"
            disabled={disabled}
            onClick={() => onMove(0)}
            aria-label="Mover para cima"
            className="border-light-border text-deep-purple hover:border-primary-violet hover:bg-lavender flex size-12 items-center justify-center rounded-xl border bg-white transition-colors enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </button>

          <div aria-hidden="true" />

          <button
            type="button"
            disabled={disabled}
            onClick={() => onMove(3)}
            aria-label="Mover para a esquerda"
            className="border-light-border text-deep-purple hover:border-primary-violet hover:bg-lavender flex size-12 items-center justify-center rounded-xl border bg-white transition-colors enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowLeft className="size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onMove(2)}
            aria-label="Mover para baixo"
            className="border-light-border text-deep-purple hover:border-primary-violet hover:bg-lavender flex size-12 items-center justify-center rounded-xl border bg-white transition-colors enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowDown className="size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onMove(1)}
            aria-label="Mover para a direita"
            className="border-light-border text-deep-purple hover:border-primary-violet hover:bg-lavender flex size-12 items-center justify-center rounded-xl border bg-white transition-colors enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ArrowRight className="size-5" aria-hidden="true" />
          </button>
        </div>

        <p className="font-reference text-secondary-text text-center text-[11px]">
          Dica: você também pode clicar nas casas vizinhas
        </p>
      </div>

      {/* Checklist dos 2 Pontos de Acesso */}
      <div className="border-light-border bg-soft-surface flex flex-col justify-between gap-3 rounded-xl border p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-deep-purple text-sm font-bold">
              Pontos de acesso
            </h3>

            <span className="bg-lavender font-reference text-primary-violet rounded-md px-2 py-0.5 text-xs font-bold">
              {repairedNodes.length} / {ACCESS_POINTS.length}
            </span>
          </div>

          <ul className="mt-3 flex flex-col gap-2">
            {ACCESS_POINTS.map((node) => {
              const isRepaired = repairedNodes.includes(node.id);

              return (
                <li
                  key={node.id}
                  className={`flex items-center justify-between gap-2 rounded-lg border p-2.5 ${
                    isRepaired
                      ? "border-success-border bg-success-surface"
                      : "border-error-border/50 bg-error-surface/60"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {isRepaired ? (
                      <CheckCircle2
                        className="text-success-accent size-4 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <CircleDashed
                        className="text-error-accent size-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}

                    <div>
                      <p className="font-display text-deep-purple text-xs font-bold">
                        {node.shortLabel} · {node.name}
                      </p>

                      <p className="font-reference text-secondary-text text-[11px]">
                        {node.topic}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-reference rounded px-2 py-0.5 text-[11px] font-bold ${
                      isRepaired
                        ? "text-success-accent"
                        : "bg-error-accent/10 text-error-accent"
                    }`}
                  >
                    {isRepaired ? "Solucionado" : "Pendente"}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {standingUnrepairedNode && !disabled && (
          <Button
            variant="primary"
            onClick={() => onOpenNode(standingUnrepairedNode.id)}
            className="w-full"
          >
            <Terminal className="size-4" aria-hidden="true" />
            Abrir {standingUnrepairedNode.shortLabel}
          </Button>
        )}
      </div>
    </div>
  );
}

export default MovementControls;
