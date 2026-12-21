import { ActionLink } from "@/components/ui/action-link";
import { Invoice } from "./invoice";
import { Workflow } from "./workflow";
import styles from "./examples.module.css";

export function Examples() {
  return (
    <div id="examples">
      <section className={styles.finance} aria-labelledby="finance-title">
        <Invoice>
          <p className="eyebrow">AI in practice &nbsp; / &nbsp; Finance</p>
          <h2 id="finance-title">Can finance keep up as orders grow?</h2>
          <p>
            Invoice volumes are rising. Could the same team pay suppliers on time
            and spend more of the day resolving exceptions?
          </p>
          <p>
            Segasa helps your team replay a month of invoices. AI reads each document.
            Matching rules flag cases that need attention. Finance keeps approval.
          </p>
          <p>
            Compare review hours, false alarms and missed discrepancies with the original
            payment runs. You can then estimate how much extra work the team could handle safely.
          </p>
        </Invoice>
      </section>
      <section className="container section" aria-labelledby="support-title">
        <div className={styles.lead}>
          <div>
            <p className="eyebrow">AI in practice &nbsp; / &nbsp; Customer support</p>
            <h2 id="support-title">Can one reply resolve the question?</h2>
          </div>
          <p>
            A fast reply helps little if the customer has to ask again.
            Segasa works with agents to test AI drafts on past enquiries,
            including split deliveries. Would the first reply tell the customer
            which parcel is delayed and what to expect next?
          </p>
        </div>
        <Workflow />
        <div className={styles.handoff}>
          <h3>What your team takes forward</h3>
          <div>
            <p>
              If the test shows a benefit, Segasa helps you write a brief for your
              internal team or a specialist partner. It spells out which enquiries
              AI can help with, what agents must verify and how you’ll measure
              whether fewer customers need to follow up.
            </p>
            <ActionLink href="/services/programme#brief" variant="text" direction="right">
              See an example brief
            </ActionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
