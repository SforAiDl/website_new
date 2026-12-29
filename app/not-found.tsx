import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={`content-page ${styles.container}`}>
      <p className={styles.errorCode}>404</p>
      <h1 className="page-title">Page not found</h1>
      <p className={styles.description}>
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className={styles.link}>Return home</Link>
    </main>
  );
}
