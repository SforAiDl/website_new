import { PREPRINTS, PUBLICATIONS, type Publication } from "./archive";
import reviewed from "./reviewed.json";
import styles from "./page.module.css";

interface ReviewedPublication {
  id: string;
  title: string;
  authors: { name: string; member: boolean }[];
  date: string;
  url: string;
  venue: string | null;
  kind: string;
  abstract?: string;
  abstractSource?: { url: string; licenseUrl?: string };
}

const reviewedPublications: ReviewedPublication[] = reviewed.publications;

function PaperEntry({ pub }: { pub: Publication | ReviewedPublication }) {
  const abstractSource = "abstractSource" in pub ? pub.abstractSource : undefined;

  return (
    <article className={styles.paper}>
      {"citation" in pub ? (
        <p
          className={styles.paperCitation}
          dangerouslySetInnerHTML={{ __html: pub.citation }}
        />
      ) : (
        <p className={styles.paperCitation}>
          {pub.authors.map((author, index) => (
            <span key={index}>
              {index > 0 && ", "}
              {author.member ? <b>{author.name}</b> : author.name}
            </span>
          ))}
          {` (${pub.date.slice(0, 4)}). `}
          <a href={pub.url}>{pub.title}</a>
          {pub.venue && ` (${pub.venue})`}
        </p>
      )}
      {(pub.abstract || abstractSource) && (
        <details className={styles.abstractDisclosure}>
          <summary>Abstract</summary>
          {abstractSource ? (
            <div className={styles.abstract}>
              {pub.abstract && <p>{pub.abstract}</p>}
              <p>
                <a href={abstractSource.url}>{pub.abstract ? "Source abstract" : "Read the abstract at the source"}</a>
                {abstractSource.licenseUrl && (
                  <>
                    {" · "}
                    <a href={abstractSource.licenseUrl}>Creative Commons license</a>
                  </>
                )}
              </p>
            </div>
          ) : (
            <p className={styles.abstract}>{pub.abstract}</p>
          )}
        </details>
      )}
    </article>
  );
}

export default function PublicationsPage() {
  return (
    <main className="content-page">
      <header className={styles.pageHeader}>
        <h1 className="page-title">Publications</h1>
        <p className={styles.note}>This is a non-exhaustive list of publications authored by members during their time at SAiDL.</p>
      </header>

      <section className={styles.publicationsList} aria-label="Publications">
        {reviewedPublications.filter((pub) => pub.kind === "publication").map((pub) => (
          <PaperEntry key={pub.id} pub={pub} />
        ))}
        {PUBLICATIONS.map((pub) => (
          <PaperEntry key={pub.citation} pub={pub} />
        ))}
      </section>

      <section className={styles.preprints}>
        <h2 className="page-section-title">Preprints</h2>
        <div className={styles.publicationsList}>
          {reviewedPublications.filter((pub) => pub.kind === "preprint").map((pub) => (
            <PaperEntry key={pub.id} pub={pub} />
          ))}
          {PREPRINTS.map((pub) => (
            <PaperEntry key={pub.citation} pub={pub} />
          ))}
        </div>
      </section>
    </main>
  );
}
