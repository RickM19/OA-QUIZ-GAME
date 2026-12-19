import type { ReactNode } from "react";

interface MissionBannerProps {
  identifier: string;
  status: string;
  labelledBy: string;
  children: ReactNode;
}

export default function MissionBanner({
  identifier,
  status,
  labelledBy,
  children,
}: MissionBannerProps) {
  return (
    <section
      aria-labelledby={labelledBy}
      className="rounded-hero bg-deep-purple overflow-hidden text-white"
    >
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-3">
        <span className="font-reference text-xs font-semibold tracking-widest text-white/80">
          ● {identifier}
        </span>

        <span className="bg-mission-yellow/10 font-reference text-mission-yellow rounded-md px-3 py-1 text-xs font-semibold tracking-wide">
          {status}
        </span>
      </div>

      {children}
    </section>
  );
}
