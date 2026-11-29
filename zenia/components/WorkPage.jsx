"use client";

import { useState } from "react";
import Link from "next/link";
import { projects, workKeys } from "../constants/projects";
import ContactContainer from "./ContactContainer";
import "./WorkPage.css";

const VIEWS = [
  { id: "grid", label: "Grid" },
  { id: "list", label: "List" },
];

export default function WorkPage() {
  const [view, setView] = useState("grid");

  return (
    <section className="work-page" aria-labelledby="work-page-title">
      <div className="container">
        <div className="work-page__head">
          <h1 id="work-page-title" className="work-page__title">
            Our work.{" "}
            <span>A closer look at what we build.</span>
          </h1>

          <div
            className="work-page__views"
            role="group"
            aria-label="Change layout"
          >
            {VIEWS.map((option) => (
              <button
                key={option.id}
                type="button"
                className="work-page__view"
                aria-pressed={view === option.id}
                onClick={() => setView(option.id)}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  {option.id === "grid" ? (
                    <>
                      <rect x="1" y="1" width="6" height="6" rx="1.4" />
                      <rect x="9" y="1" width="6" height="6" rx="1.4" />
                      <rect x="1" y="9" width="6" height="6" rx="1.4" />
                      <rect x="9" y="9" width="6" height="6" rx="1.4" />
                    </>
                  ) : (
                    <>
                      <rect x="1" y="2" width="14" height="3" rx="1.4" />
                      <rect x="1" y="6.5" width="14" height="3" rx="1.4" />
                      <rect x="1" y="11" width="14" height="3" rx="1.4" />
                    </>
                  )}
                </svg>
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className={`work-page__items work-page__items--${view}`}>
          {workKeys.map((key) => {
            const project = projects[key];
            return (
              <article className="work-card" key={key}>
                <Link
                  className="work-card__image"
                  href={`/work/${key}`}
                  aria-label={`Explore the ${project.name} case study`}
                >
                  <img
                    src={`/zenia/${project.cardImage}.webp`}
                    alt=""
                    width="1536"
                    height="1024"
                    loading="lazy"
                  />
                  <span className="work-card__view">Explore project</span>
                </Link>
                <div className="work-card__caption">
                  <div>
                    <h2>
                      <Link href={`/work/${key}`}>{project.name}</Link>
                    </h2>
                    <p>{project.tagline}</p>
                  </div>
                  <span className="work-card__meta">
                    {project.category?.split(" · ")[0]}
                    <span className="work-card__year">{project.year}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <ContactContainer />
      </div>
    </section>
  );
}
