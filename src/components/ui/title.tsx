import styles from "./title.module.css";

type TitleProps = {
  as: "h1" | "h2" | "h3";
  lines: readonly string[];
  id?: string;
  className?: string;
};

/**
 * Renders a multi-line heading. Each entry in `lines` becomes its own
 * block-level line, replacing the old `\n` + `white-space: pre-line` pattern.
 */
export function Title({ as: Tag, lines, id, className }: TitleProps) {
  return (
    <Tag id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={styles.line}>
          {line}
        </span>
      ))}
    </Tag>
  );
}
