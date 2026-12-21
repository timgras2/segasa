import Image from "next/image";
import { ActionLink } from "@/components/ui/action-link";
import { Arrow } from "@/components/ui/arrow";
import { BrandArt } from "@/components/ui/brand-art";
import { assets } from "@/content/assets";
import { site } from "@/content/site";
import portrait from "./tim-grasmaijer.webp";
import styles from "./prototype.module.css";

export const metadata = {
  title: "Cut through complexity.",
  robots: { index: false, follow: false },
};

const questions = [
  {
    title: "What should change?",
    body: "Suppose a competitor could deliver in a day what takes you a week. What would your customers still choose you for? Where would you need to rethink your offer?",
  },
  {
    title: "What deserves your attention?",
    body: "Start with a problem your customers or employees face. Before investing in AI to speed up the work, ask how much of it you could remove.",
  },
  {
    title: "How do you bring people along?",
    body: "Try the tools yourself. Show your team where you got stuck, invite them to challenge your thinking and agree which decisions they can make on their own.",
  },
];

export default function Prototype() {
  return (
    <main id="main-content" className={styles.prototype}>
      <section className={styles.hero} aria-labelledby="payoff">
        <picture className={styles.cut}>
          <source media="(max-width: 767px)" srcSet={assets.heroMobile} />
          <Image src={assets.heroDesktop} alt="" fill unoptimized loading="eager" fetchPriority="high" />
        </picture>
        <div className="container">
          <nav className={styles.nav} aria-label="Main navigation">
            <a href="#top" className={styles.logo} aria-label="Segasa home">
              <Image src={assets.wordmark("canvas")} alt="segasa." width={152} height={34} unoptimized />
            </a>
            <a href="#perspective">Our perspective</a>
            <a href="#tim">About Tim</a>
            <a className={styles.contact} href={site.emailHref}>
              Get in touch <Arrow direction="up-right" />
            </a>
          </nav>
          <div className={styles.intro}>
            <p className="eyebrow eyebrow--dark">Independent strategic AI consultancy</p>
            <h1 id="payoff">Cut through <br />complexity<span>.</span></h1>
            <p className={styles.summary}>
              Segasa helps leaders understand what AI changes for their business,
              make better decisions and build an organisation that can keep adapting.
            </p>
            <div className={styles.actions}>
              <ActionLink href={site.emailHref}>Start a conversation</ActionLink>
              <ActionLink href="#perspective" variant="text" direction="down">Our perspective</ActionLink>
            </div>
          </div>
        </div>
      </section>

      <section id="perspective" className={styles.perspective} aria-labelledby="view-title">
        <div className={`container ${styles.spread}`}>
          <div className={styles.lead}>
            <p className="eyebrow">Our perspective</p>
            <h2 id="view-title">AI makes more possible. <em>What’s worth doing?</em></h2>
            <BrandArt src={assets.convergenceSage} className={styles.lines} />
          </div>
          <div className={styles.questions}>
            {questions.map(({ title, body }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tim" className={styles.founder} aria-labelledby="founder-title">
        <div className={`container ${styles.spread}`}>
          <div className={styles.portrait}>
            <Image src={portrait} alt="Tim Grasmaijer" unoptimized />
          </div>
          <div className={styles.bio}>
            <p className="eyebrow eyebrow--dark">Tim Grasmaijer · Founder</p>
            <h2 id="founder-title">Technology changes quickly. <em>Judgement takes experience.</em></h2>
            <p>
              Tim founded Segasa after working across innovation, product
              development, technology leadership and large-scale AI adoption.
            </p>
            <p>
              He works with your leadership team to question assumptions about
              your business, then tests those ideas with the people who do the
              work. His advice is independent of software vendors.
            </p>
            <ActionLink href={site.emailHref} variant="text">Talk to Tim</ActionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
