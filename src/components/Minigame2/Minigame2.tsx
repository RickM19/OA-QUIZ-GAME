import { useEffect, useRef } from "react";
import { ShieldCheck } from "lucide-react";
import { MINIGAME2_POINTS } from "../../data/minigame2Data";
import useMinigame2 from "../../hooks/useMinigame2";
import CodeRepairTerminal from "./CodeRepairTerminal";
import HackBoard from "./HackBoard";
import Minigame2Result from "./Minigame2Result";
import MovementControls from "./MovementControls";

interface Minigame2Props {
  onComplete: (earnedPoints: number) => void;
}

function Minigame2({ onComplete }: Minigame2Props) {
  const game = useMinigame2();
  const terminalRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (game.activeNode) {
      terminalRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [game.activeNode]);

  useEffect(() => {
    if (game.isCompleted) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [game.isCompleted]);

  return (
    <section
      aria-labelledby="minigame2-title"
      className="rounded-panel border-light-border shadow-panel flex flex-col gap-5 border bg-white p-5 md:p-6"
    >
      {/* Cabeçalho alinhado ao padrão do Minigame 1 */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-reference text-primary-violet text-xs font-bold tracking-wider uppercase">
            Minigame · Desafio 10
          </span>

          <h2
            id="minigame2-title"
            className="font-display text-deep-purple mt-1 text-2xl font-bold"
          >
            Hack de Desbloqueio
          </h2>
        </div>

        <span className="bg-soft-yellow text-deep-purple rounded-lg px-3 py-2 text-xs font-bold">
          Lógica na prática
        </span>
      </div>

      {/* Mensagem dinâmica do LAB */}
      <div className="border-light-border bg-soft-surface flex gap-3 rounded-xl border p-4">
        <div
          aria-hidden="true"
          className="bg-lavender text-primary-violet flex size-11 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
        >
          LAB
        </div>

        <div>
          <h3 className="font-display text-deep-purple text-sm font-bold">
            {game.labMessage.title}
          </h3>

          <p
            aria-live="polite"
            className="text-secondary-text mt-1 text-sm leading-relaxed"
          >
            {game.labMessage.message}
          </p>
        </div>
      </div>

      {/* Objetivo da missão */}
      <div className="bg-lavender flex items-start gap-3 rounded-xl p-4">
        <ShieldCheck
          aria-hidden="true"
          className="text-primary-violet mt-0.5 size-5 shrink-0"
        />

        <div>
          <h3 className="font-display text-deep-purple text-sm font-bold">
            Objetivo da missão
          </h3>

          <p className="text-secondary-text mt-1 text-sm leading-relaxed">
            Guie o LAB pelas trilhas até os 2 nós vermelhos (
            <strong>NÓ 01</strong> e <strong>NÓ 02</strong>), complete a linha
            de código de cada módulo para baixar a ponte e alcance o{" "}
            <strong>Terminal Final</strong>.
          </p>
        </div>
      </div>

      {/* Tabuleiro estilo Dispatch */}
      <HackBoard
        robot={game.robot}
        activeTrailNodeKeys={game.activeTrailNodeKeys}
        activeTrailEdgeKeys={game.activeTrailEdgeKeys}
        repairedNodes={game.repairedNodes}
        firewallUnlocked={game.firewallUnlocked}
        disabled={game.activeNode !== null || game.isCompleted}
        onCellClick={game.moveToPosition}
      />

      {/* Terminal de reparo (aparece ao entrar em um ponto de acesso) */}
      {game.activeNode && (
        <div ref={terminalRef} className="scroll-mt-6">
          <CodeRepairTerminal
            node={game.activeNode}
            codeInput={game.codeInput}
            validation={game.validation}
            showHint={game.showHint}
            isRepaired={game.isActiveNodeRepaired}
            firewallUnlocked={game.firewallUnlocked}
            onCodeChange={game.updateCodeInput}
            onToggleHint={game.toggleHint}
            onSubmit={game.submitCode}
            onClose={game.closeTerminal}
          />
        </div>
      )}

      {/* Controles direcionais + status dos nós */}
      <MovementControls
        repairedNodes={game.repairedNodes}
        standingUnrepairedNode={game.standingUnrepairedNode}
        disabled={game.activeNode !== null || game.isCompleted}
        onMove={game.move}
        onOpenNode={game.openNodeTerminal}
      />

      {/* Resultado final */}
      {game.isCompleted && (
        <div ref={resultRef} className="scroll-mt-6">
          <Minigame2Result onContinue={() => onComplete(MINIGAME2_POINTS)} />
        </div>
      )}
    </section>
  );
}

export default Minigame2;
