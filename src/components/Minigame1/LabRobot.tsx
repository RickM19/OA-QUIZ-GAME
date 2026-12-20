interface LabRobotProps {
  direction?: number;
  className?: string;
}

function LabRobot({ direction = 0, className = "" }: LabRobotProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      role="img"
      aria-label="Robô LAB"
      className={className}
      style={{
        transform: `rotate(${direction * 90}deg)`,
        transition: "transform 250ms ease-in-out",
      }}
    >
      <path
        d="M50 17V10"
        stroke="#5731CC"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="50" cy="8" r="6" fill="#FFE36B" />

      <rect x="15" y="24" width="70" height="63" rx="22" fill="#5731CC" />

      <rect x="8" y="43" width="9" height="19" rx="4.5" fill="#A786FF" />
      <rect x="83" y="43" width="9" height="19" rx="4.5" fill="#A786FF" />

      <rect x="25" y="37" width="50" height="35" rx="13" fill="#211737" />

      <ellipse cx="40" cy="53" rx="4.5" ry="6" fill="#FFE36B" />
      <ellipse cx="60" cy="53" rx="4.5" ry="6" fill="#FFE36B" />

      <path
        d="M43 63 Q50 69 57 63"
        stroke="#A786FF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <circle cx="37" cy="80" r="2.5" fill="#FFE36B" />
      <circle cx="50" cy="80" r="2.5" fill="#A786FF" />
      <circle cx="63" cy="80" r="2.5" fill="#FFE36B" />
    </svg>
  );
}

export default LabRobot;
