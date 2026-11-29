"use client";

import Link from "next/link";
import { projects } from "../constants/projects";
import ContactContainer from "./ContactContainer";
import "./ProjectPage.css";

export default function ProjectPage({ slug }) {
  const p = projects[slug];
  if (!p) return null;

  const [first, second, wide] = p.gallery || [];

  return (
    <article className="project-page">
      <div className="container">
        <header className="project-page__head">
          <div>
            <nav className="project-page__crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/work">Our Cases</Link>
                </li>
                <li>
                  <span aria-current="page">{p.name}</span>
                </li>
              </ol>
            </nav>
            <h1 className="project-page__title">{p.title}</h1>
          </div>
          <p className="project-page__subtitle">{p.subtitle}</p>
        </header>

        <img
          className={`project-page__hero${
            p.cropHero ? " project-page__hero--crop" : ""
          }`}
          src={`/zenia/${p.cardImage || p.image}.webp`}
          alt={p.alt}
          width="1536"
          height="1024"
        />

        <div className="project-page__body">
          <dl className="project-page__facts">
            <div>
              <dt>Client</dt>
              <dd>{p.client || p.name}</dd>
            </div>
            {p.url && (
              <div>
                <dt>Live site</dt>
                <dd>
                  <a href={p.url} target="_blank" rel="noopener">
                    {new URL(p.url).host} ↗
                  </a>
                </dd>
              </div>
            )}
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt>Our role</dt>
              <dd>
                {p.services.map((service) => (
                  <div key={service}>{service}</div>
                ))}
              </dd>
            </div>
          </dl>

          <div className="project-page__story">
            <section>
              <h2>The starting point.</h2>
              <p>{p.challenge}</p>
            </section>
            <section>
              <h2>A thoughtful approach.</h2>
              <p>{p.approach}</p>
            </section>
            <section>
              <h2>Built for what’s next.</h2>
              <p>{p.result}</p>
              <div className="project-page__outcomes">
                {p.outcomes.map((outcome) => (
                  <span key={outcome}>{outcome}</span>
                ))}
              </div>
            </section>
          </div>
        </div>

        {(first || second) && (
          <div className="project-page__pair">
            {[first, second].filter(Boolean).map((img, i) => (
              <img
                key={`${img}-${i}`}
                src={`/zenia/${img}.webp`}
                alt=""
                width="1536"
                height="1024"
                loading="lazy"
              />
            ))}
          </div>
        )}

        {wide && (
          <img
            className="project-page__wide"
            src={`/zenia/${wide}.webp`}
            alt=""
            width="1536"
            height="1024"
            loading="lazy"
          />
        )}

        {p.next && projects[p.next] && (
          <Link className="project-page__next" href={`/work/${p.next}`}>
            <span>Next project</span>
            <strong>{projects[p.next].name}</strong>
          </Link>
        )}

        <ContactContainer />
      </div>
    </article>
  );
}
