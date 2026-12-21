import { ActionLink } from "@/components/ui/action-link";
import { site } from "@/content/site";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className={`section ${styles.notFound}`}>
      <div className={`container ${styles.content}`}>
        <p className="eyebrow">{site.notFound.eyebrow}</p>
        <h1>{site.notFound.title}</h1>
        <p className={styles.description}>{site.notFound.description}</p>
        <ActionLink href="/" variant="light">
          {site.notFound.action}
        </ActionLink>
      </div>
    </main>
  );
}
