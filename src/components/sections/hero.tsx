import Image from "next/image";
import { assets } from "@/content/assets";
import { hero } from "@/content/home";
import { ActionLink } from "@/components/ui/action-link";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="headline">
      <picture className={styles.art}>
        <source media="(max-width: 767px)" srcSet={assets.heroMobile} />
        <Image src={assets.heroDesktop} alt="" fill unoptimized loading="eager" fetchPriority="high" />
      </picture>
      <div className="container">
        <p className="eyebrow eyebrow--dark">{hero.eyebrow}</p>
        <h1 id="headline">Cut through <br />complexity<span>.</span></h1>
        <p className={styles.body}>{hero.description}</p>
        <div className={styles.actions}>
          <ActionLink href="#contact">Start a conversation</ActionLink>
          <ActionLink href="#programme" variant="text" direction="down">Explore the programme</ActionLink>
        </div>
      </div>
    </section>
  );
}
