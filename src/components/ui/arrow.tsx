import styles from "./ui.module.css";

const directionClass: Record<string, string> = {
  right: styles.arrowRight,
  down: styles.arrowDown,
  "up-right": styles.arrowUpRight,
};

export function Arrow({
  direction = "right",
  className = "",
}: {
  direction?: "right" | "down" | "up-right";
  className?: string;
}) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${styles.arrow} ${directionClass[direction]} ${className}`}
    >
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}
