import styles from './comparison-table.module.css';

export interface ComparisonRow {
  invoice: string;
  order: string | null;
  issue: string | null;
}

export interface ComparisonTableProps {
  rows: readonly ComparisonRow[];
  highlightDifferences: boolean;
}

export function ComparisonTable({ rows, highlightDifferences }: ComparisonTableProps) {
  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <caption className={styles.visuallyHidden}>Sample payment run, invoices compared with purchase orders</caption>
        <thead>
          <tr>
            <th scope="col">Invoice</th>
            <th scope="col">Order</th>
            <th scope="col">Review</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const isException = row.issue !== null;
            return (
              <tr
                key={row.invoice}
                className={highlightDifferences && isException ? styles.differs : undefined}
              >
                <th scope="row">{row.invoice}</th>
                <td>{row.order ?? 'Missing'}</td>
                <td>{row.issue ?? 'Match'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
