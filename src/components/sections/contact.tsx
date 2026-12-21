import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Arrow } from "@/components/ui/arrow";
import { CopyEmail } from "./copy-email";
import styles from "./contact.module.css";

export function Contact() {
  return (
    <section id="contact" className={`section ${styles.section}`} aria-labelledby="contact-title">
      <div className="container">
        <Eyebrow dark>{site.contact.eyebrow}</Eyebrow>
        <h2 id="contact-title">What AI decision is <em>on your mind?</em></h2>
        <p className={styles.description}>{site.contact.description}</p>
        <div className={styles.actions}>
          <a href={site.emailHref} className={styles.email}>{site.email}<Arrow direction="up-right" /></a>
          <CopyEmail />
        </div>
      </div>
    </section>
  );
}
