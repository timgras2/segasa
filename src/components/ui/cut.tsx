import styles from "./cut.module.css";

type Form = "sweep" | "discovery" | "implementation";

export function Cut({ form, active = true }: { form: Form; active?: boolean }) {
  const path = `/brand/cut/${form}`;
  return (
    <picture className={styles.cut} data-active={active}>
      <source media="(max-width: 767px)" srcSet={`${path}-mobile.webp`} width="820" height="730" />
      <img src={`${path}.webp`} width="1440" height="900" alt=""
        fetchPriority={active ? "high" : "low"} />
    </picture>
  );
}
