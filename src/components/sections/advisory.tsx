import { TransitionFigure } from "@/components/ui/transition-figure";
import { BrandArt } from "@/components/ui/brand-art";
import { assets } from "@/content/assets";
import { ActionLink } from "@/components/ui/action-link";
import styles from "./home-sections.module.css";

export function Advisory() {
  return (
    <section id="advisory" className={styles.advisory} aria-labelledby="advisory-title">
      <div className={`container section ${styles.split}`}>
        <div>
          <p className="eyebrow eyebrow--dark">Optional advisory</p>
          <h2 id="advisory-title">An AI lead alongside your leadership team.</h2>
          <TransitionFigure from="One team" to="Wider adoption">
            <BrandArt src={assets.flowGrowth} />
          </TransitionFigure>
        </div>
        <div>
          <p className={styles.copy}>
            A pilot works for one team. Should you extend it to others?
            Tim can join your leadership meetings to review evidence, set
            priorities and decide where further investment makes sense.
          </p>
          <p className={styles.copy}>
            Together you agree the scope of his role. Tim can coordinate internal
            teams and specialist partners while your managers learn to track
            adoption and run the next review themselves.
          </p>
          <ActionLink href="#contact" variant="text">Discuss advisory support</ActionLink>
        </div>
      </div>
    </section>
  );
}
