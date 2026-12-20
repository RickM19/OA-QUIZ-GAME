function MinigameHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <span className="font-reference text-primary-violet text-xs font-bold tracking-wider uppercase">
          Minigame · Desafio 05
        </span>

        <h2 className="font-display text-deep-purple mt-1 text-2xl font-bold">
          Programe o caminho
        </h2>
      </div>

      <span className="bg-soft-yellow text-deep-purple rounded-lg px-3 py-2 text-xs font-bold">
        Lógica de algoritmos
      </span>
    </div>
  );
}

export default MinigameHeader;
