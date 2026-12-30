import type { CSSProperties } from "react";
import styles from "./Footer.module.css";

const SOCIAL_LINKS = [
  { href: "https://github.com/SforAiDl", icon: "/assets/github_dark.png", label: "GitHub", color: "#181717" },
  { href: "https://x.com/SforAiDL", icon: "/assets/twitter_dark.png", label: "X", color: "#000000" },
  { href: "https://www.youtube.com/channel/UCU5Pl1RJvrfwegSciyNdH5Q", icon: "/assets/youtube_dark.png", label: "YouTube", color: "#ff0033" },
  { href: "https://www.linkedin.com/company/sforaidl/", icon: "/assets/linkedin_dark.png", label: "LinkedIn", color: "#0a66c2" },
];

export default function Footer() {
  return (
    <footer className={styles.footer} id="site-footer">
      <div className={styles.footerInner}>
        <p className={styles.copy}>&copy; 2026 Society for Artificial Intelligence and Deep Learning</p>
        <nav className={styles.links} aria-label="Social links">
          {SOCIAL_LINKS.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
              <span
                className={styles.icon}
                aria-hidden="true"
                style={{
                  "--social-icon": `url(${link.icon})`,
                  "--social-color": link.color,
                } as CSSProperties}
              />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
