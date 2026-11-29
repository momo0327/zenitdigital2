"use client";

import { useEffect, useRef, useState } from "react";
import { ServiceSymbol } from "./ServiceCards";
import "./ServiceCards.css";
import "./ServicesPage.css";

// Mirrors zenia/components/ServiceCards.tsx so both use the same card.
const services = [
  {
    key: "mobile",
    label: "Mobile",
    title: "Mobile",
    subtitle: "development",
    href: "/MobileDev",
    description:
      "iOS and Android apps that feel native to the platform, designed and built alongside the backend they depend on.",
  },
  {
    key: "web",
    label: "Web",
    title: "Web",
    subtitle: "development",
    href: "/WebDev",
    description:
      "Sites and platforms that load quickly, read clearly and keep working as the content and the team behind them grow.",
  },
  {
    key: "stack",
    label: "Fullstack",
    title: "Fullstack",
    subtitle: "development",
    href: "/FullstackDev",
    description:
      "One team from the data model to the interface, so decisions get made once and the whole product moves together.",
  },
  {
    key: "ai",
    label: "AI & automation",
    title: "AI &",
    subtitle: "automation",
    href: "/AIDev",
    description:
      "Models, agents and automations built into the tools a team already uses, so the work gets done without a new habit to learn.",
  },
];

const duration = 7000;

export default function ServicesPage() {
  const [active, setActive] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsedRef = useRef(0);

  // Below 1100px the row no longer fits, so it becomes a carousel. Above it
  // all four cards are visible and there is nothing to advance.
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1100px)");
    const sync = () => setScrolls(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Drives the segmented progress bar, same cadence as the testimonials.
  useEffect(() => {
    if (paused || !scrolls) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      elapsedRef.current += Math.min(now - last, 250);
      last = now;
      if (elapsedRef.current >= duration) {
        elapsedRef.current = 0;
        setActive((index) => (index + 1) % services.length);
      }
      setElapsed(elapsedRef.current);
    }, 100);
    return () => clearInterval(timer);
  }, [paused, scrolls]);

  function select(index) {
    setActive((index + services.length) % services.length);
    elapsedRef.current = 0;
    setElapsed(0);
  }

  const go = (next) => select(next);

  return (
    <section className="services-page" aria-labelledby="services-page-title">
      <div className="container">
        <header className="services-page__head">
          <h1 id="services-page-title" className="services-page__title">
            Built around
            <br />
            <span>what you need.</span>
          </h1>
          <p className="services-page__subtitle">
            Four ways we help teams design, build and ship — one team, from the
            first idea to what people actually use.
          </p>
        </header>
      </div>

      {/* Full-bleed: the track runs the whole viewport width. */}
      <div
        className="services-page__viewport"
        aria-roledescription="carousel"
        aria-label="Our services"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <ul
          className="services-page__track"
          style={{ "--active": scrolls ? active : 0 }}
        >
          {services.map((service, index) => (
            <li
              key={service.key}
              className="services-card"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${services.length}: ${service.label}`}
              // All four are on screen when the row is static, so only hide
              // the off-screen ones while it behaves as a carousel.
              aria-hidden={scrolls && index !== active ? true : undefined}
            >
              {/* The same card as the homepage, reused wholesale. */}
              <article
                className={`zenia-service-showcase-card zenia-service-${service.key}`}
              >
                <a
                  className="zenia-service-category-link"
                  href={service.href}
                  aria-label={`Explore ${service.title} ${service.subtitle}`}
                >
                  <div className="zenia-service-category-banner">
                    <div className="zenia-service-category-symbol">
                      <ServiceSymbol kind={service.key} />
                    </div>
                    <h3>
                      {service.title}
                      <span>{service.subtitle}</span>
                    </h3>
                  </div>
                </a>
              </article>
              <p className="services-card__description">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="container">
        <div className="services-page__controls">
          <div
            className="services-page__progress"
            role="group"
            aria-label="Choose a service"
          >
            {services.map((service, index) => (
              <button
                key={service.key}
                type="button"
                className={
                  index === active
                    ? "is-active"
                    : index < active
                      ? "is-past"
                      : ""
                }
                aria-label={`Show ${service.label}`}
                aria-pressed={index === active}
                onClick={() => select(index)}
              >
                {index === active ? (
                  <i
                    style={{
                      width: `${Math.min(1, elapsed / duration) * 100}%`,
                    }}
                  />
                ) : null}
              </button>
            ))}
          </div>

          <div className="services-page__arrows">
            <button
              type="button"
              aria-label="Previous service"
              onClick={() => go(active - 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next service"
              onClick={() => go(active + 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
