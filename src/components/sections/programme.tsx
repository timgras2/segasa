import { TransitionFigure } from "@/components/ui/transition-figure";
import { BrandArt } from "@/components/ui/brand-art";
import { assets } from "@/content/assets";
import { ActionLink } from "@/components/ui/action-link";
import { phases } from "@/content/home";
import { PhaseList } from "./phase-list";
import styles from "./home-sections.module.css";

export function Programme() {
  return (
    <section id="programme" aria-labelledby="programme-title">
      <div id="services">
        <div id="approach" className={`container section ${styles.split}`}>
          <div>
            <p className="eyebrow">Programme</p>
            <h2 id="programme-title">Which AI idea deserves your next investment?</h2>
            <p className={styles.copy}>
              Several demos look promising. Your team has time to test one idea.
              Segasa helps leaders and employees choose a problem worth solving
              and agree what would justify funding it.
            </p>
            <TransitionFigure from="Competing proposals" to="One pilot">
              <BrandArt src={assets.convergenceSage} />
            </TransitionFigure>
          </div>
          <div>
            <PhaseList phases={phases} />
            <ActionLink href="/services/programme" variant="text" direction="right">
              Inside the programme
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
