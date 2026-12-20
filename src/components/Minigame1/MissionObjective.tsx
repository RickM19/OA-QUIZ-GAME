function MissionObjective() {
  return (
    <div className="bg-lavender flex items-start gap-3 rounded-xl p-4">
      <span aria-hidden="true" className="text-primary-violet text-xl">
        ⌑
      </span>

      <div>
        <h3 className="font-display text-deep-purple text-sm font-bold">
          Objetivo da missão
        </h3>

        <p className="text-secondary-text mt-1 text-sm leading-relaxed">
          Monte uma sequência de comandos para levar o LAB até o terminal de
          recuperação, sem atravessar os obstáculos.
        </p>
      </div>
    </div>
  );
}

export default MissionObjective;
