"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui/arrow";
import { invoices } from "@/content/home";
import { ComparisonTable } from "./comparison-table";
import styles from "./examples.module.css";

const exceptions = invoices.filter((row) => row.issue);

export function Invoice({ children }: { children: React.ReactNode }) {
  const [full, setFull] = useState(false);
  return (
    <div className={`container section ${styles.spread}`}>
      <div className={styles.intro}>{children}</div>
      <button
        type="button"
        className={styles.compare}
        aria-controls="invoice"
        aria-expanded={full}
        onClick={() => {
          setFull(!full);
          document.getElementById("invoice")?.scrollIntoView({ block: "nearest" });
        }}
      >
        {full ? "Show exceptions only" : "See all invoices"}
        <Arrow direction="up-right" />
      </button>
      <figure id="invoice" className={styles.figure} data-full={full}>
        <div className={styles.stack}>
          <div className={styles.page}>
            <div className={styles.exception} aria-hidden={full}>
              <p>For finance</p>
              <strong>{exceptions.length} need review</strong>
              <dl>
                {exceptions.map(({ invoice, issue }) => (
                  <div key={invoice}><dt>{invoice}</dt><dd>{issue}</dd></div>
                ))}
              </dl>
            </div>
            <div className={styles.sheet} aria-hidden={!full}>
              <div className={styles.document}>Payment run <span>Sample</span></div>
              <p>{invoices.length} invoices checked against orders</p>
              <ComparisonTable rows={invoices} highlightDifferences={full} />
            </div>
          </div>
        </div>
        <figcaption>Example batch &nbsp; / &nbsp; Finance approves payment</figcaption>
      </figure>
    </div>
  );
}
