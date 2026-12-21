import type { ReactNode } from 'react';
import styles from './transition-figure.module.css';

export interface TransitionFigureProps {
  from: string;
  to: string;
  children: ReactNode;
}

export function TransitionFigure({ from, to, children }: TransitionFigureProps) {
  return (
    <figure className={styles.figure}>
      {children}
      <figcaption className={styles.caption}>
        <span>{from}</span>
        <span className="sr-only"> to </span>
        <span>{to}</span>
      </figcaption>
    </figure>
  );
}
