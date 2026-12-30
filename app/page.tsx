import styles from "./page.module.css";
import FadeIn from "./_components/FadeIn";
import HeroReveal from "./_components/HeroReveal";
import PartnerLogo from "./_components/PartnerLogo";

// Adjust the visual center of marks with uneven shapes or padding.
const PARTNERS = [
  { src: "/assets/harvard_color_logo.png", alt: "Harvard", href: "https://www.harvard.edu/", verticalOffset: "7%" },
  { src: "/assets/brown_logo_color.png", alt: "Brown", href: "https://www.brown.edu/", verticalOffset: "-7%" },
  { src: "/assets/mila_logo_color.png", alt: "MILA", href: "https://mila.quebec/en", height: "64px" },
  { src: "/assets/google_logo_color.png", alt: "Google", href: "https://about.google/" },
  { src: "/assets/microsoft_logo_color.png", alt: "Microsoft", href: "https://www.microsoft.com/" },
  { src: "/assets/mit_logo_color.png", alt: "MIT", href: "https://www.mit.edu/", verticalOffset: "5%" },
  { src: "/assets/adobe_logo_color.png", alt: "Adobe", href: "https://www.adobe.com/" },
  { src: "/assets/amazon_logo_color.png", alt: "Amazon", href: "https://www.aboutamazon.com/", height: "32px", verticalOffset: "15%" },
  { src: "/assets/inria_logo_color.png", alt: "INRIA", href: "https://www.inria.fr/en", verticalOffset: "-20%" },
  { src: "/assets/cmu_logo_color.png", alt: "CMU", href: "https://www.cmu.edu/" },
  { src: "/assets/yale_logo_color.png", alt: "Yale", href: "https://www.yale.edu/", verticalOffset: "-7%" },
];

const NEWS_ITEMS = [
  { date: "Apr 2026", content: "Aditya will be carrying out his undergraduate thesis at Microsoft Research, India!" },
  { date: "Mar 2026", content: 'SAiDL\'s <a href="https://github.com/SforAiDl/SAiDL-Summer-2026-Induction-Assignment" target="_blank" rel="noopener noreferrer">Summer Induction Assignment</a> is out! Join the <a href="https://join.slack.com/t/saidl/shared_invite/zt-3wjuirqd2-UbYGraYqvtGzNALRJesBJw" target="_blank" rel="noopener noreferrer">Slack</a> workspace.' },
  { date: "Jan 2026", content: "Anish started his research internship at MIT CSAIL." },
  { date: "Nov 2025", content: "Pratham will be interning at GE in the summer!" },
  { date: "Aug 2025", content: "Soham will be interning at Sprinklr in the summer!" },
  { date: "Aug 2025", content: "Ashmit will be interning at DE Shaw in the summer!" },
  { date: "Jun 2025", content: "Tejas secured an RF position at MSR India!" },
  { date: "Apr 2025", content: "Harshvardhan got selected for the SSMP scholarship with TU Dresden!" },
  { date: "Apr 2025", content: "Sasmit will be carrying out his undergraduate thesis with simplismart.ai!" },
  { date: "Apr 2025", content: "Harshvardhan will be carrying out his undergraduate thesis with Royal Holloway, University of London." },
  { date: "Aug 2024", content: "Shreyas got a placement offer from Sprinklr!" },
  { date: "Aug 2024", content: "Karan got a placement offer from Gan.AI!" },
  { date: "Aug 2024", content: "Yash got a placement offer from e6data!" },
  { date: "Jul 2024", content: "Ankita secured a SWE internship at Google!" },
  { date: "Apr 2024", content: "Tejas got selected for the IKDD Uplink program and will be a summer intern at IIT Bombay!" },
  { date: "Apr 2024", content: "Shreyas will be joining the CS department at UNC Chapel Hill in Fall 2024." },
  { date: "Mar 2024", content: "Ashmit secured an RF position at MSR India!" },
  { date: "Feb 2024", content: "Rishav and Aditya will be joining CMU's MS ML program in Fall 2024." },
  { date: "Feb 2024", content: "Yash and Karan got selected for the DAAD WISE 2024 Scholarship!" },
  { date: "Jan 2024", content: "Yash and Karan got selected for the MITACS Globalink Research Internship 2024!" },
  { date: "Aug 2023", content: "Ashmit got a placement offer from Gan.AI!" },
  { date: "Apr 2023", content: "Rishav will be working as a research intern at Cambridge University!" },
  { date: "Apr 2023", content: "Aditya will be carrying out his undergraduate thesis at Brown University!" },
  { date: "Apr 2023", content: "Shreyas will be carrying out his undergraduate thesis at Harvard University!" },
  { date: "Apr 2023", content: "Harini will be carrying out her undergraduate thesis at Stanford University!" },
  { date: "Apr 2023", content: "Soham will be carrying out his undergraduate thesis at TCS Research!" },
  { date: "Apr 2023", content: "Ashmit will be carrying out his undergraduate thesis at Adobe MDSR!" },
  { date: "Feb 2023", content: "Rishav and Soham got selected for MITACS Globalink Research Internship 2023!" },
  { date: "Jan 2023", content: "Rishav got selected for DAAD WISE 2023 Scholarship!" },
  { date: "Oct 2022", content: "Rajaswa will be joining the PROSE Team at Microsoft Research as a Research Fellow!" },
  { date: "Sep 2022", content: "Three SAiDL members have been selected as Adobe MDSR Summer Interns for 2023!" },
  { date: "Jun 2022", content: "Four SAiDL members have been selected for Amazon Summer School 2022!" },
  { date: "Jun 2022", content: 'SAiDL is organizing the third edition of the <a href="https://ssoc.saidl.in/" target="_blank" rel="noopener noreferrer">SAiDL Season of Code</a>! Join our <a href="http://bit.ly/saidl-outreach-slack" target="_blank" rel="noopener noreferrer">Slack</a> workspace to get involved.' },
  { date: "May 2022", content: "Shrey, Atharv, Harini, and Neelay are selected for GSoC 2022!" },
  { date: "May 2022", content: "Somesh will be working as a machine learning research associate at Adobe Research, India!" },
  { date: "Apr 2022", content: "Aditya Ahuja will be interning at Google, Mountain View this summer!" },
  { date: "Apr 2022", content: "Hardik will be doing his undergraduate thesis at ARL, NTNU!" },
  { date: "Apr 2022", content: 'APPCAIR and SAiDL with TCS Research are organizing a workshop on <a href="https://sites.google.com/goa.bits-pilani.ac.in/pgm/home" target="_blank" rel="noopener noreferrer">Probabilistic Graphical Models</a> from 18 Apr to 27 Apr 2022.' },
  { date: "Apr 2022", content: "Ashwin will be joining CMU for the MSCV program in Fall 2022." },
  { date: "Apr 2022", content: "Alish will be joining the Psychology PhD program at Northeastern University." },
  { date: "Apr 2022", content: "Atharv will be working as a Research Fellow at Microsoft Research, India!" },
  { date: "Mar 2022", content: "Omatharv will be working as a research intern at Warwick University this summer." },
  { date: "Feb 2022", content: "Hritik will be interning at IBM during summer 2022!" },
  { date: "Feb 2022", content: "Omatharv will be pursuing his undergraduate thesis at UT Austin starting Fall 2022." },
  { date: "Jan 2022", content: 'Four SAiDL members have been selected for <a href="https://sites.google.com/view/researchweek2022/home" target="_blank" rel="noopener noreferrer">Google Research Week</a>. (out of 150 final year undergrads, masters and PhD students selected across India!)' },
  { date: "Jan 2022", content: "Somesh joins Adobe MDSR Labs as a research intern!" },
  { date: "Jan 2022", content: 'SAiDL\'s <a href="https://github.com/SforAiDl/SAiDL-Spring-2022-Induction-Assignment" target="_blank" rel="noopener noreferrer">Spring Induction Assignment</a> is out! Join the <a href="https://join.slack.com/t/saidl/shared_invite/zt-120z8dtkn-mdotu1rjjVQg1nE91a5mpg" target="_blank" rel="noopener noreferrer">Slack</a> workspace.' },
  { date: "Dec 2021", content: "Hardik will be working at Queen's University as a part of MITACS in summer 2022." },
  { date: "Oct 2021", content: "Ajay starts his PhD at NYU!" },
  { date: "Oct 2021", content: 'Recordings for all sessions of AI Symposium 2021 are now available <a href="https://www.youtube.com/playlist?list=PLKwsK83XYnLVI9SmQ3zLzSdNyVoGrsGDF" target="_blank" rel="noopener noreferrer">here</a>.' },
  { date: "Oct 2021", content: "Pranav starts his DPhil at the University of Oxford!" },
  { date: "Sep 2021", content: "Ashwin will be joining Google Research, India as a pre-doctoral researcher." },
  { date: "Sep 2021", content: 'We are organizing the second edition of AI Symposium in association with APPCAIR. Visit <a href="https://sites.google.com/view/ai-symposium-2021/home" target="_blank" rel="noopener noreferrer">here</a> for more details.' },
  { date: "Sep 2021", content: "Sharad will be working as a research scientist at Amazon!" },
  { date: "Aug 2021", content: 'SAiDL is organizing the second edition of the <a href="https://ssoc.saidl.in/" target="_blank" rel="noopener noreferrer">SAiDL Season of Code</a>! Join our <a href="https://join.slack.com/t/ssoc2021/shared_invite/zt-u4eefbut-aX7TYc1WoQWgylPydivUlg" target="_blank" rel="noopener noreferrer">Slack</a> workspace to get involved.' },
  { date: "Aug 2021", content: "Atharv will be working as a research intern at the RVL Lab, University of Toronto." },
  { date: "Jul 2021", content: "Het will be working as a Research Fellow at Microsoft Research, India!" },
  { date: "Jul 2021", content: "Rajaswa starts as a pre-doctoral researcher at TCS Research." },
  { date: "Jul 2021", content: 'SAiDL\'s <a href="https://github.com/SforAiDl/Summer-Induction-Assignment-2021" target="_blank" rel="noopener noreferrer">Summer Induction Assignment</a> is out! Fill the form to register and join the <a href="https://join.slack.com/t/slack-nau3849/shared_invite/zt-sn2czhqc-CTVXRMFxqBEBTbmoLTb0kg" target="_blank" rel="noopener noreferrer">Slack</a> workspace.' },
  { date: "May 2021", content: "Rajaswa will be teaching the Transformers tutorial at Neuromatch Academy!" },
  { date: "May 2021", content: 'Rajaswa has been selected for <a href="https://vasishth.github.io/smlp2021/" target="_blank" rel="noopener noreferrer">SMLP 2021 Summer School!</a>' },
  { date: "May 2021", content: "Vedant, Rishabh, and Atharv will be interning at TCS Research this summer!" },
  { date: "May 2021", content: "Het will be interning at MSR India!" },
  { date: "May 2021", content: "Gaurav and Vedant will be doing their thesis at Mila!" },
  { date: "May 2021", content: "Vishwa will be doing her thesis at MIDAS, IIIT D!" },
  { date: "May 2021", content: "Neelay will be doing his thesis at Harvard!" },
  { date: "May 2021", content: "Alish will be doing his RAship at NBRC!" },
  { date: "May 2021", content: 'Het and Avishree have been selected as research interns for the <a href="https://github.com/esowc/challenges_2021/issues/9" target="_blank" rel="noopener noreferrer">ML4Land</a> project at <a href="https://esowc.ecmwf.int/" target="_blank" rel="noopener noreferrer">ESOWC-ECMWF 2021</a>.' },
  { date: "Apr 2021", content: "Rajaswa will be a data science intern at Cognizer!" },
  { date: "Mar 2021", content: "Souradeep got placed at Flipkart for the role of APM!" },
  { date: "Jan 2021", content: "Aditya starts his thesis at the Visual Computing Group at Harvard." },
  { date: "Oct 2020", content: "Het will be working as a remote research intern at VCL, IISc Bangalore." },
  { date: "Aug 2020", content: "Sharad will be working as a remote research intern at CMU's SafeAI Lab." },
  { date: "Aug 2020", content: "Pranav got a PPO at Nvidia, and Het and Rijul got placed at PayPal!" },
  { date: "Aug 2020", content: "Aditya got a PPO from Media.net!" },
  { date: "Aug 2020", content: 'SAiDL\'s <a href="https://github.com/SforAiDl/Summer-Induction-Assignment-2020" target="_blank" rel="noopener noreferrer">Summer Induction Assignment</a> is out! Register and join the <a href="https://bp-gc.in/summerslack" target="_blank" rel="noopener noreferrer">Slack</a> channel.' },
  { date: "Jul 2020", content: "Ten SAiDL members have been selected for the AI Summer School organized by Google Research India. (among 150 selections across India)!" },
  { date: "Jul 2020", content: "Ashwin, Rijul, and Het's paper got accepted at the MLSA 2020 workshop collocated with ECML-PKDD 2020." },
  { date: "Jul 2020", content: 'SAiDL is organizing the <a href="https://bp-gc.in/symposium_2020" target="_blank" rel="noopener noreferrer">Summer Symposium on AI Research</a>. Register to join!' },
  { date: "Jul 2020", content: "Rajaswa's and Somesh's papers have been accepted at the SemEval-2020 workshop collocated with COLING-2020." },
  { date: "Jun 2020", content: "Alish and Mehul have been selected as TAs for Neuromatch Academy!" },
  { date: "May 2020", content: "Ashwin will be working as a remote research intern at QTIM Lab, Harvard Medical School in collaboration with MGH!" },
  { date: "May 2020", content: "Ajay will be working as a remote research intern at Harvard University in collaboration with MIT!" },
  { date: "May 2020", content: "Aditya will be working as a research intern at ECMWF as part of the ESoWC program!" },
  { date: "May 2020", content: "SAiDL is organizing a reading course on Neurolinguistics led by Rajaswa Patil." },
  { date: "May 2020", content: "Pranav starts his position as a hardware engineering intern at Nvidia working on distributed deep learning technologies!" },
  { date: "May 2020", content: "Shangeth starts his position as a research intern at IBM Research!" },
  { date: "May 2020", content: 'SAiDL is organizing a Season of Code to work on cutting edge research projects with a strong focus on open source software. Check out our projects <a href="https://github.com/SforAiDl/SAiDL-Season-of-Code" target="_blank" rel="noopener noreferrer">here</a>!' },
];

const GOALS = [
  "Inculcate the spirit of research in Indian universities",
  "Form an extensive alumni network of researchers in AI and deep learning",
  "Collaborate with industry and research labs on cutting-edge research",
];

function NewsList({ items }: { items: typeof NEWS_ITEMS }) {
  return (
    <ul className={styles.newsList} role="list">
      {items.map((item) => (
        <li className={styles.newsItem} key={`${item.date}-${item.content}`}>
          <span className={styles.newsDate}>{item.date}</span>
          <p className={styles.newsContent} dangerouslySetInnerHTML={{ __html: item.content }} />
        </li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  return (
    <main>
      {/* Alert Banner */}
      {/* <div className={styles.alert} id="alert-banner">
        <div className={styles.alertContent}>
          Applications for SAiDL Season of Code 2026 are now open!{" "}
          <a href="https://forms.gle/5aqgjDowL3RgpsDf9" target="_blank" rel="noopener noreferrer">
            Apply here
          </a>
          .
        </div>
      </div> */}

      <div className={styles.intro}>
        <section className={styles.hero} id="hero-section">
          <HeroReveal />
          <div className={styles.heroGrid}>
            <div className={styles.heroTop}>
              <FadeIn>
                <h1 className={styles.heroTitle} aria-label="Society for Artificial Intelligence and Deep Learning">
                  <span className={styles.highlightLetter}>S</span><img src="/assets/logo_dark.png" alt="o" className={styles.inlineLogo} />ciety for<br />
                  <span className={styles.highlightLetter}>A</span>rtificial <span style={{ whiteSpace: "nowrap" }}><span className={`${styles.highlightLetter} ${styles.highlightI}`}><span className={styles.letterI}>I</span><span className={styles.letterSmallI}>i</span></span>ntelligence</span><br />
                  and <span className={styles.highlightLetter}>D</span>eep <span className={styles.highlightLetter}>L</span>earning
                </h1>
              </FadeIn>
            </div>
          </div>
        </section>

        <section className={styles.mission} id="mission-section">
          <div className={styles.missionInner}>
            <FadeIn>
              <h2 className="page-section-title">About us</h2>
              <p className={styles.missionText}>
                We are a student-run, non-profit group of undergraduates at BITS Pilani,
                working on research and applications in artificial intelligence and deep learning.
              </p>
            </FadeIn>
            <FadeIn delay={100}>
              <h3 className="page-section-title">Our goals</h3>
              <ol className={styles.goalsList}>
                {GOALS.map((goal) => (
                  <li key={goal}>{goal}</li>
                ))}
              </ol>
            </FadeIn>
          </div>
        </section>
      </div>

      {/* Collaborations */}
      <section id="partners-section">
        <FadeIn>
          <div className={`${styles.partnersInner} section-divider`}>
            <h2 className="page-section-title">Our members have collaborated with</h2>
            <ul className={styles.partnersList} id="partners-marquee" role="list">
              {PARTNERS.map((partner) => (
                <li key={partner.src}>
                  <PartnerLogo {...partner} />
                </li>
              ))}
            </ul>
            <p className={styles.morePartners}>and more</p>
          </div>
        </FadeIn>
      </section>

      {/* News */}
      <section id="news-section">
        <div className={`${styles.newsInner} section-divider`}>
          <FadeIn>
            <h2 className="page-section-title">News</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <NewsList items={NEWS_ITEMS.slice(0, 8)} />
            <details className={styles.newsArchive}>
              <summary>Earlier news</summary>
              <NewsList items={NEWS_ITEMS.slice(8)} />
            </details>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
