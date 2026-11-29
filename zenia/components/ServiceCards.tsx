"use client";

import * as React from "react";
import "./ServiceCards.css";

export type ServiceKey = "mobile" | "web" | "stack" | "ai";

interface ServiceCardsProps {
  links?: Partial<Record<ServiceKey, string>>;
  className?: string;
}

const services: {
  key: ServiceKey;
  title: string;
  subtitle: string;
  href: string;
}[] = [
  {
    key: "mobile",
    title: "Mobile",
    subtitle: "development",
    href: "/MobileDev",
  },
  {
    key: "web",
    title: "Web",
    subtitle: "development",
    href: "/WebDev",
  },
  {
    key: "stack",
    title: "Fullstack",
    subtitle: "development",
    href: "/FullstackDev",
  },
  {
    key: "ai",
    title: "AI &",
    subtitle: "automation",
    href: "/AIDev",
  },
];

// Shared with the /services page so both use one set of icons.
export function ServiceSymbol({
  kind,
  className,
}: {
  kind: ServiceKey;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {kind === "mobile" && (
        <>
          <rect
            x="30"
            y="12"
            width="60"
            height="96"
            rx="17"
            stroke="currentColor"
            strokeWidth="8"
          />
          <path
            d="M49 25h22M51 94h18"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </>
      )}

      {kind === "web" && (
        <>
          <rect
            x="12"
            y="23"
            width="96"
            height="74"
            rx="10"
            stroke="currentColor"
            strokeWidth="8"
          />
          <path d="M15 45h90M48 48v45" stroke="currentColor" strokeWidth="6" />
          <circle cx="27" cy="34" r="3" fill="currentColor" />
          <circle cx="38" cy="34" r="3" fill="currentColor" />
        </>
      )}

      {kind === "stack" && (
        <>
          <path d="m60 12 48 25-48 25L12 37z" fill="currentColor" />
          <path
            d="m15 61 45 24 45-24M15 84l45 24 45-24"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </>
      )}

      {kind === "ai" && (
        <>
          <path d="M60 29v62M29 60h62" stroke="currentColor" strokeWidth="7" />
          <rect
            x="40"
            y="40"
            width="40"
            height="40"
            rx="12"
            fill="currentColor"
          />
          <circle cx="60" cy="17" r="12" fill="currentColor" />
          <circle cx="103" cy="60" r="12" fill="currentColor" />
          <circle cx="60" cy="103" r="12" fill="currentColor" />
          <circle cx="17" cy="60" r="12" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export default function ServiceCards({
  links = {},
  className = "",
}: ServiceCardsProps) {
  return (
    <div className={`zenia-service-showcase ${className}`}>
      {services.map((service) => (
        <article
          className={`zenia-service-showcase-card zenia-service-${service.key}`}
          key={service.key}
        >
          <a
            className="zenia-service-category-link"
            href={links[service.key] ?? service.href}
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
      ))}
    </div>
  );
}
