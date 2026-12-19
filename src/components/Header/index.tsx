import type { ReactNode } from "react";

interface HeaderProps {
  children?: ReactNode;
}

export default function Header({ children }: HeaderProps) {
  return (
    <header className="w-full bg-white">
      <div className="flex w-full items-center justify-between px-6 py-3 md:px-18">
        <div className="flex items-center gap-2.5">
          <div
            className="bg-primary-violet flex size-9 shrink-0 items-center justify-center rounded-lg"
            aria-hidden="true"
          >
            <span className="font-reference text-sm leading-5 font-semibold text-white">
              &gt;_
            </span>
          </div>

          <div className="flex flex-col whitespace-nowrap">
            <span className="font-display text-deep-purple text-lg leading-6 font-bold">
              Lógica Lab.
            </span>

            <span className="font-reference text-secondary-text text-xs leading-4 font-semibold tracking-wide">
              APRENDA JOGANDO
            </span>
          </div>
        </div>

        {children && <div className="flex items-center">{children}</div>}
      </div>
    </header>
  );
}
