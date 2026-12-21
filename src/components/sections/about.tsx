import styles from "./home-sections.module.css";

export function About() {
  return (
    <section id="about" className={`container section ${styles.split}`} aria-labelledby="about-title">
      <div>
        <p className="eyebrow">About Segasa</p>
        <h2 id="about-title">Tim Grasmaijer</h2>
      </div>
      <div>
        <p className={styles.copy}>
          Tim leads Segasa, an independent strategic AI consultancy.
          His experience spans innovation, product development, technology leadership
          and large-scale AI adoption.
        </p>
        <p className={styles.copy}>
          Tim advises independently of software vendors. That gives your team room
          to consider a simpler process, tools you already own or a new investment.
        </p>
        <details className={styles.name}>
          <summary>Behind the name</summary>
          <p className={styles.copy}>
            Segasa draws on a Tyrolean word for a scythe and a personal connection
            to Tim’s surname, Grasmaijer. A skilled mower knows where to cut.
            The tool takes some of the effort out of the work, while the mower still makes the decisions.
          </p>
        </details>
      </div>
    </section>
  );
}
