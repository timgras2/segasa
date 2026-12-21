import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./wordmark";
import { Arrow } from "@/components/ui/arrow";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.brand}>
            <Wordmark />
            <p className={styles.description}>{site.labels.footerDescription}</p>
          </div>
          <nav aria-label={site.labels.footerNavigation} className={styles.nav}>
            {site.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a href={site.emailHref} className={styles.email}>
            {site.email}
            <Arrow direction="up-right" />
          </a>
        </div>
        <div className={styles.bottom}>
          <span>
            © {new Date().getFullYear()} {site.labels.copyright}
          </span>
          <Link href="/services/programme">Programme details <Arrow direction="up-right" /></Link>
        </div>
      </div>
    </footer>
  );
}
