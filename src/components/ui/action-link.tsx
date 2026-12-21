import Link from "next/link";
import { Arrow } from "./arrow";
import styles from "./ui.module.css";

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "text" | "light";
  direction?: "right" | "down" | "up-right";
  className?: string;
};

const variantClass: Record<string, string> = {
  primary: styles.primary,
  outline: styles.outline,
  text: styles.text,
  light: styles.light,
};

export function ActionLink({
  href,
  children,
  variant = "primary",
  direction = "up-right",
  className = "",
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={`${styles.action} ${variantClass[variant]} ${className}`}
    >
      <span>{children}</span>
      <Arrow direction={direction} />
    </Link>
  );
}
