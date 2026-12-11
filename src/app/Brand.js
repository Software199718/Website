import Image from "next/image";
import mark from "../../public/aryan-mark.webp";
import styles from "./brand.module.css";

export default function Brand({ href = "/", className = "" }) {
  return (
    <a href={href} className={`${styles.brand} ${className}`} aria-label="Aryan Gold Buyers home">
      <Image className={styles.mark} src={mark} width={64} height={64} alt="Aryan Gold Buyers logo" />
      <span className={styles.wordmark}><span>ARYAN</span><span>Gold Buyers</span></span>
    </a>
  );
}
