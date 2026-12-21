import styles from './phase-list.module.css';

export interface Phase {
  title: string;
  description: string;
  outcome: string;
}

export interface PhaseListProps {
  phases: readonly Phase[];
}

export function PhaseList({ phases }: PhaseListProps) {
  return (
    <div className={styles.list}>
      {phases.map((phase, index) => (
        <details
          key={phase.title}
          className={styles.item}
          open={index === 0}
        >
          <summary className={styles.summary}>
            <span className={styles.indicator} aria-hidden="true" />
            <span className={styles.title}>{phase.title}</span>
          </summary>
          <div className={styles.body}>
            <p className={styles.description}>{phase.description}</p>
            <p className={styles.outcome}>
              <span className={styles.outcomeLabel}>Outcome</span>
              {phase.outcome}
            </p>
          </div>
        </details>
      ))}
    </div>
  );
}
