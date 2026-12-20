import { useEffect, useId, useRef, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Lightbulb,
  Play,
  Terminal,
} from "lucide-react";
import type {
  AccessPointChallenge,
  CodeValidationResult,
} from "../../types/minigame2";
import Button from "../UI/Button";

interface CodeRepairTerminalProps {
  node: AccessPointChallenge;
  codeInput: string;
  validation: CodeValidationResult | null;
  showHint: boolean;
  isRepaired: boolean;
  firewallUnlocked: boolean;
  onCodeChange: (value: string) => void;
  onToggleHint: () => void;
  onSubmit: () => void;
  onClose: () => void;
}

function CodeRepairTerminal({
  node,
  codeInput,
  validation,
  showHint,
  isRepaired,
  firewallUnlocked,
  onCodeChange,
  onToggleHint,
  onSubmit,
  onClose,
}: CodeRepairTerminalProps) {
  const uniqueId = useId();
  const inputId = `${uniqueId}-code-input`;
  const hintId = `${uniqueId}-hint`;

  const inputRef = useRef<HTMLInputElement>(null);
  const continueBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isRepaired) {
      inputRef.current?.focus();
    } else {
      continueBtnRef.current?.focus();
    }
  }, [node.id, isRepaired]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  const missingLineNumber = node.linesBefore.length + 1;

  return (
    <section
      aria-labelledby={`${uniqueId}-title`}
      className="border-primary-violet/40 bg-soft-surface flex flex-col gap-4 rounded-xl border-2 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-primary-violet font-reference inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-bold text-white">
              <Terminal className="size-3.5" aria-hidden="true" />
              {node.shortLabel}
            </span>

            <span className="bg-lavender font-reference text-primary-violet rounded-md px-2.5 py-1 text-xs font-semibold">
              {node.topic}
            </span>
          </div>

          <h3
            id={`${uniqueId}-title`}
            className="font-display text-deep-purple mt-2 text-lg font-bold"
          >
            Reparar {node.name}
          </h3>
        </div>

        <Button
          variant="outline"
          onClick={onClose}
          className="px-3 py-1.5 text-xs"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Voltar ao circuito
        </Button>
      </div>

      <p className="font-reference text-deep-purple/90 text-sm leading-relaxed">
        {node.description}
      </p>

      {/* Saída esperada destacada */}
      <div className="bg-soft-yellow border-mission-yellow flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5">
        <span className="font-reference text-deep-purple text-xs font-bold tracking-wide uppercase">
          Saída esperada na tela
        </span>

        <code className="bg-deep-purple text-mission-yellow rounded-md px-2.5 py-1 font-mono text-sm font-bold">
          {node.expectedOutput}
        </code>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Bloco de código com linha editável */}
        <div className="bg-deep-purple overflow-hidden rounded-xl text-white">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
            <span className="font-reference text-mission-yellow text-xs font-bold tracking-wider">
              &gt;_ TERMINAL DE REPARO · {node.shortLabel}
            </span>

            <span className="font-reference text-xs text-white/60">
              Linha {missingLineNumber} faltando
            </span>
          </div>

          <div className="flex flex-col py-3 font-mono text-xs sm:text-sm">
            {node.linesBefore.map((line, index) => (
              <div
                key={`before-${index}`}
                className="flex items-center gap-3 px-4 py-1 text-white/85"
              >
                <span
                  aria-hidden="true"
                  className="w-5 shrink-0 text-right text-white/40 select-none"
                >
                  {index + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}

            {/* Linha editável */}
            <div className="bg-primary-violet/25 border-mission-yellow my-1 flex items-center gap-3 border-l-2 px-4 py-2">
              <label
                htmlFor={inputId}
                className="text-mission-yellow w-5 shrink-0 text-right font-bold"
              >
                <span className="sr-only">
                  Complete a linha {missingLineNumber} do código
                </span>
                <span aria-hidden="true">{missingLineNumber}</span>
              </label>

              <div className="flex flex-1 items-center">
                {node.indentSpaces > 0 && (
                  <span aria-hidden="true" className="whitespace-pre">
                    {" ".repeat(node.indentSpaces)}
                  </span>
                )}

                <input
                  ref={inputRef}
                  id={inputId}
                  type="text"
                  value={codeInput}
                  disabled={isRepaired}
                  onChange={(event) => onCodeChange(event.target.value)}
                  placeholder={node.placeholder}
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="border-highlight-lilac/50 focus:border-mission-yellow w-full rounded-md border bg-[#160f26] px-3 py-1.5 font-mono text-xs text-white placeholder:text-white/40 disabled:opacity-75 sm:text-sm"
                />
              </div>
            </div>

            {node.linesAfter.map((line, index) => (
              <div
                key={`after-${index}`}
                className="flex items-center gap-3 px-4 py-1 text-white/85"
              >
                <span
                  aria-hidden="true"
                  className="w-5 shrink-0 text-right text-white/40 select-none"
                >
                  {missingLineNumber + index + 1}
                </span>
                <span className="whitespace-pre">{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dica expansível */}
        {showHint && !isRepaired && (
          <div
            id={hintId}
            role="note"
            className="bg-soft-yellow border-mission-yellow flex items-start gap-3 rounded-xl border p-3.5"
          >
            <div
              aria-hidden="true"
              className="bg-mission-yellow text-deep-purple flex size-7 shrink-0 items-center justify-center rounded-lg"
            >
              <Lightbulb className="size-4" strokeWidth={2.5} />
            </div>

            <div>
              <p className="font-reference text-deep-purple text-xs font-bold">
                Dica do LAB
              </p>
              <p className="font-reference text-deep-purple/90 mt-0.5 text-sm leading-relaxed">
                {node.hint}
              </p>
            </div>
          </div>
        )}

        {/* Feedback da validação */}
        <div aria-live="polite" aria-atomic="true">
          {validation && (
            <div
              className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                validation.isValid
                  ? "border-success-border bg-success-surface"
                  : "border-error-border bg-error-surface"
              }`}
            >
              <div
                aria-hidden="true"
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-white ${
                  validation.isValid ? "bg-success-accent" : "bg-error-accent"
                }`}
              >
                {validation.isValid ? (
                  <Check className="size-4" strokeWidth={3} />
                ) : (
                  <AlertCircle className="size-4" strokeWidth={2.5} />
                )}
              </div>

              <div className="flex flex-col gap-1">
                <p
                  className={`font-reference text-sm font-bold ${
                    validation.isValid
                      ? "text-success-accent"
                      : "text-error-accent"
                  }`}
                >
                  {validation.isValid
                    ? firewallUnlocked
                      ? "Módulo reparado · Firewall desativado!"
                      : "Módulo reparado com sucesso!"
                    : "O código ainda não gerou a saída esperada"}
                </p>

                {validation.simulatedOutput && (
                  <p className="font-reference text-deep-purple text-xs">
                    Saída obtida:{" "}
                    <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono font-bold">
                      {validation.simulatedOutput}
                    </code>
                  </p>
                )}

                <p className="font-reference text-deep-purple/90 text-sm leading-relaxed">
                  {validation.message}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Botões de ação */}
        <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          {!isRepaired ? (
            <>
              <Button
                variant="outline"
                onClick={onToggleHint}
                aria-expanded={showHint}
                aria-controls={hintId}
                className="w-full sm:w-auto"
              >
                <Lightbulb className="size-4" aria-hidden="true" />
                {showHint ? "Ocultar dica" : "Ver dica"}
              </Button>

              <Button
                type="submit"
                variant="primary"
                disabled={!codeInput.trim()}
                className="w-full sm:w-auto"
              >
                <Play className="size-4" aria-hidden="true" />
                Executar reparo
              </Button>
            </>
          ) : (
            <Button
              ref={continueBtnRef}
              variant="primary"
              onClick={onClose}
              className="w-full sm:ml-auto sm:w-auto"
            >
              {firewallUnlocked
                ? "Ir para o Terminal Final"
                : "Voltar ao circuito"}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}

export default CodeRepairTerminal;
