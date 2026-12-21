import Image from "next/image";
import Link from "next/link";
import { assets } from "@/content/assets";
import { site } from "@/content/site";
import styles from "./wordmark.module.css";

export function Wordmark({ tone = "canvas", onClick }: { tone?: "canvas" | "forest"; onClick?: () => void }) {
  return (
    <Link href="/#top" onClick={onClick} aria-label={site.labels.home} className={styles.wordmark}>
      <Image
        src={assets.wordmark(tone)}
        alt="segasa."
        width={152}
        height={34}
        unoptimized
      />
    </Link>
  );
}
