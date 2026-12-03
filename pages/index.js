import Head from "next/head";
import { FaGithub, FaLinkedin, FaRegImages } from "react-icons/fa";
import PortfolioNav from "../components/PortfolioNav";
import { ProjectDialog, ScreenshotGallery } from "../components/ProjectDialog";
import portfolio from "../content/portfolio.json";

const siteUrl = "https://www.alexanderyee.me/";
const githubUrl = "https://github.com/YeeitsAlex";
const linkedInUrl = "https://www.linkedin.com/in/yee-alexander/";
const email = "yee.alexander1@gmail.com";
const title = "Alexander Yee | Software Engineer Portfolio";
const description =
  "Alexander Yee is a software engineer in San Jose, California. Explore his front-end and mobile development experience and technical skills.";
const socialImage = `${siteUrl}assets/HeadshotPicture.png`;

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteUrl,
  name: title,
  description,
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}#alexander-yee`,
    name: "Alexander Yee",
    url: siteUrl,
    jobTitle: portfolio.experience[0].title,
    image: socialImage,
    sameAs: [githubUrl, linkedInUrl],
  },
};

const rmateScreenshots = [
  ["RMate social feed", "/assets/rmate/Social.png", 1242, 2688],
  ["RMate post detail", "/assets/rmate/post.png", 1242, 2688],
  ["RMate post composer", "/assets/rmate/create.png", 1242, 2688],
  ["RMate post options", "/assets/rmate/drop.png", 1242, 2688],
  ["RMate user type selection", "/assets/rmate/type.png", 1242, 2688],
];

function Highlights({ items }) {
  return (
    <ul className="highlights">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={siteUrl} />
        <link rel="icon" href="/favicon.ico" />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Alexander Yee" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:image" content={socialImage} />
        <meta property="og:image:width" content="1106" />
        <meta property="og:image:height" content="1106" />
        <meta property="og:image:alt" content="Portrait of Alexander Yee" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={socialImage} />
        <meta name="twitter:image:alt" content="Portrait of Alexander Yee" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      </Head>

      <PortfolioNav />

      <main id="main" tabIndex={-1} className="portfolio">
        <section className="about" id="about" aria-labelledby="name" tabIndex={-1}>
          <h1 id="name">Alexander <span>Yee</span></h1>
          <p className="role">Software Engineer &amp; Frontend Developer</p>
          <ul className="contact-details" aria-label="Contact information">
            <li>San Jose, CA</li>
            <li><a href={`mailto:${email}`}>{email}</a></li>
          </ul>
          <p className="intro">
            I&apos;m an enthusiastic software engineer who loves creating pixel
            perfect user interfaces for web and mobile applications.
          </p>
          <a
            className="resume-link"
            href="https://drive.google.com/file/d/15wxftaF5E8uDG2u3sid4O1tvwPS5SXnR/view?usp=sharing"
          >
            View resume (PDF)
          </a>
          <div className="social-links">
            <a href={githubUrl} aria-label="Alexander Yee on GitHub">
              <FaGithub aria-hidden="true" />
            </a>
            <a href={linkedInUrl} aria-label="Alexander Yee on LinkedIn">
              <FaLinkedin aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading" tabIndex={-1}>
          <h2 id="experience-heading">Experience</h2>
          {portfolio.experience.map(({ title, employer, dates, highlights }) => (
            <article key={`${employer}:${title}:${dates}`}>
              <div className="experience-heading">
                <div>
                  <h3>{title}</h3>
                  <p className="subtitle">{employer}</p>
                </div>
                <p className="dates">{dates}</p>
              </div>
              {highlights?.length > 0 && <Highlights items={highlights} />}
              {employer === "MyCampusMate" && (
                <div className="experience-actions">
                  <ProjectDialog
                    title="RMate screenshots"
                    label="RMate screenshots"
                    icon={<FaRegImages aria-hidden="true" />}
                  >
                    <ScreenshotGallery screenshots={rmateScreenshots} />
                  </ProjectDialog>
                </div>
              )}
            </article>
          ))}
        </section>

        <section id="skills" aria-labelledby="skills-heading" tabIndex={-1}>
          <h2 id="skills-heading">Skills</h2>
          {Object.entries(portfolio.skills).map(([category, skills]) => (
            <div key={category} className="skill-group">
              <h3>{category}</h3>
              <p>{skills.join(", ")}</p>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
