import Image from "next/image";
import { about, experience, services, site, strengths, works } from "./content";
import Menu from "./menu";
import Video from "./video";

const Arrow = () => (
  <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M1.5 10.5 10.5 1.5M3 1.5h7.5V9" />
  </svg>
);

const LinkedInMark = () => (
  <svg className="linkedin-mark" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" />
    <path fill="#e8e8e4" d="M7 10h2.2v7H7zM8.1 6.6a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M10.7 10h2.1v1c.4-.7 1.2-1.2 2.2-1.2 2 0 2.6 1.3 2.6 3.2v4h-2.2v-3.6c0-1-.2-1.7-1.1-1.7s-1.4.7-1.4 1.7V17h-2.2z" />
  </svg>
);

const Headline = () => (
  <>
    A product <br />
    <span className="amp">&amp;</span> brand <br />
    builder
  </>
);

const PillLink = ({ children }: { children: React.ReactNode }) => (
  <a className="pill pill-link" href={`mailto:${site.email}`}>
    {children}
    <span>
      <svg viewBox="0 0 14 10" aria-hidden="true">
        <path d="M0 5h13M9 1l4 4-4 4" />
      </svg>
    </span>
  </a>
);

const number = (i: number) => String(i + 1).padStart(2, "0");

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <main>
        <section className="hero wrap">
          <header>
            <a className="brand" href="/">
              {site.name}
            </a>
            <Menu />
          </header>

          <div className="intro">
            <h1>
              <span className="hey">Hey, I’m Vivian,</span>
              <span className="headline">
                <Headline />
              </span>
            </h1>
            <p>{site.description}</p>
            <PillLink>Contact me</PillLink>
          </div>

          <Image
            className="portrait"
            src="/vivian.webp"
            alt="Vivian smiling with arms crossed, wearing glasses and a tan leather jacket"
            width={478}
            height={630}
            unoptimized
            loading="eager"
            fetchPriority="high"
          />

          <ul className="services">
            {services.map((s) => (
              <li key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>

          <ul className="strengths">
            {strengths.map((s) => (
              <li key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="experience" className="wrap">
          <div className="rule section-head">
            <div>
              <p className="label">Trusted by &amp; experience</p>
              <h2 className="statement">Building AI systems and digital products for forward-thinking teams.</h2>
            </div>
            <figure>
              <Image
                src="/tubayo-event.webp"
                alt="Vivian presenting from a laptop at a standing table"
                width={543}
                height={405}
                unoptimized
              />
              <figcaption>Vivian at a Tubayo event</figcaption>
            </figure>
          </div>
          <ul className="clients">
            {experience.map((e) => (
              <li key={e.name}>
                <div className="logo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.logo} alt={e.name} width={e.width} loading="lazy" />
                </div>
                <h3>{e.title}</h3>
                <p className="role">{e.role}</p>
                <p>{e.text}</p>
              </li>
            ))}
          </ul>
          <div className="foot">
            <span>02 / Work &amp; experience</span>
            <span>Current contracts &amp; engagements</span>
          </div>
        </section>

        <section id="about" className="wrap">
          <div className="rule about">
            <div>
              <p className="label">About me</p>
              <h2 className="headline">
                <Headline />
              </h2>
              <p className="disciplines">AI engineering · Product design · Storytelling</p>
              <PillLink>Let’s work together</PillLink>
            </div>
            <div className="bio">
              <p className="lead">{about.lead}</p>
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <ul className="pillars">
            {about.pillars.map((p, i) => (
              <li key={p.title}>
                <h3>
                  {number(i)} / {p.title}
                </h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="foot">
            <span>Based in East Africa · Building globally</span>
            <span>Vivian — Portfolio © {year}</span>
          </div>
        </section>

        <section id="work" className="wrap">
          <div className="rule works">
            <div className="works-head">
              <p className="label">04 / Selected works</p>
              <h2>
                Built to scale <br />
                &amp; tell stories
              </h2>
            </div>
            <ul>
              {works.map((w, i) => (
                <li key={w.title}>
                  <div>
                    <p className="kind">
                      {number(i)} / {w.kind}
                    </p>
                    <h3>
                      {w.href ? (
                        <a href={w.href} target="_blank" rel="noopener">
                          {w.title}
                          <Arrow />
                        </a>
                      ) : (
                        w.title
                      )}
                    </h3>
                  </div>
                  {w.video ? (
                    <Video src={w.video} poster={w.image} title={w.title} />
                  ) : (
                    <Image className="shot" src={w.image} alt="" width={392} height={210} unoptimized />
                  )}
                  <p>{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="wrap">
        <div className="rule contact">
          <div>
            <h2>Let’s build something remarkable</h2>
            <p>Available for AI engineering, custom software builds, and brand storytelling projects.</p>
          </div>
          <div className="contact-links">
            <a className="email" href={`mailto:${site.email}`}>
              {site.email}
              <Arrow />
            </a>
            <a className="linkedin" href={site.linkedin}>
              <LinkedInMark />
              Connect on LinkedIn
              <Arrow />
            </a>
          </div>
        </div>
        <div className="foot">
          <span>Vivian Komuhendo — Kampala, Uganda</span>
          <a className="foot-linkedin" href={site.linkedin} aria-label="Vivian on LinkedIn">
            <LinkedInMark />
          </a>
          <span>© {year} All rights reserved</span>
        </div>
      </footer>
    </>
  );
}
