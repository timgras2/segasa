import { Contact } from "@/components/sections/contact";
import { ActionLink } from "@/components/ui/action-link";
import { programme } from "@/content/services";
import styles from "./service-page.module.css";

export function ServicePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className={styles.intro}>
        <div className="container">
          <p className="eyebrow eyebrow--dark">{programme.title}</p>
          <h1>Is this pilot worth <em>funding?</em></h1>
          <p className={styles.lead}>
            Before you commit to a rollout, give employees a chance to challenge the proposal.
            Segasa helps you turn their experience into an investment decision.
          </p>
          <ActionLink href="#contact">Talk to Tim</ActionLink>
        </div>
      </div>
      <section className={`container section ${styles.story}`}>
        <div className={styles.row}>
          <h2>A possible <span>90-day</span> programme</h2>
          <p>
            You and Tim agree the scope and timing together. This example follows
            a customer support team from its first question to a funding review.
            Your leadership team owns the decision at each step.
          </p>
        </div>
        {programme.stages.map(({ title, body, decision }) => (
          <div className={styles.row} key={title}>
            <h3>{title}</h3>
            <div>
              <p>{body}</p>
              <p>{decision}</p>
            </div>
          </div>
        ))}
      </section>
      <section id="brief" className={`container section ${styles.story} ${styles.brief}`}>
        <div className={styles.row}>
          <h2>An example brief</h2>
          <p>
            Suppose the test shows that AI helps agents resolve straightforward
            questions in one reply. Segasa works with your team to turn that finding
            into a brief your IT team or a specialist partner can estimate and deliver.
          </p>
        </div>
        {programme.brief.map(({ title, body }) => (
          <div className={styles.row} key={title}>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </section>
      <section id="adoption" className={styles.adoption}>
        <div className={`container section ${styles.story}`}>
          <div className={styles.row}>
            <div>
              <p className="eyebrow">Adoption</p>
              <h2>The next 90 days</h2>
            </div>
            <p>
              Once the programme ends, your team runs its own action plan.
              Here’s how the support lead could put the brief into practice.
            </p>
          </div>
          {programme.plan.map(({ period, action }) => (
            <div className={styles.row} key={period}>
              <h3>{period}</h3>
              <p>{action}</p>
            </div>
          ))}
          <ActionLink href="/#examples" variant="text" direction="right">Explore both examples</ActionLink>
        </div>
      </section>
      <Contact />
    </main>
  );
}
