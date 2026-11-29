"use client";

import { useEffect, useRef } from "react";
import { MotionIcon } from "./HeroCarousel";
import "./ServicesSection.css";

/* The section heading is kept from the previous card grid; only the cards
   themselves changed. */
const services = [
  {
    variant: "mobile",
    title: "Mobile development",
    subtitle: "Great experiences. In every pocket.",
    features: [
      "iOS & Android apps",
      "React Native & native",
      "App Store release",
      "Ongoing improvements",
    ],
    image: "/services-assets/mobile-product.webp",
    alt: "Phone on a dark concrete surface showing a mobile app",
  },
  {
    variant: "web",
    title: "Web development",
    subtitle: "Your next impression. Made exceptional.",
    features: [
      "Custom websites",
      "Content management",
      "E-commerce experiences",
      "Performance & accessibility",
    ],
    image: "/services-assets/web-product.webp",
    alt: "Dark web application interface on a laptop",
  },
  {
    variant: "fullstack",
    title: "Fullstack development",
    subtitle: "Every layer. Working beautifully together.",
    features: [
      "APIs & data models",
      "Dashboards & portals",
      "Integrations",
      "Cloud infrastructure",
    ],
    image: "/services-assets/fullstack-dashboard.webp",
    alt: "Laptop and phone on a light surface showing a product site",
  },
  {
    variant: "ai",
    title: "AI solutions & integrations",
    subtitle: "Less busywork. More possibilities.",
    features: [
      "Assistants & chat",
      "Document processing",
      "Workflow automation",
      "Model integration",
    ],
    image: "/services-assets/ai-chat.webp",
    alt: "Glass chat interface over a soft pastel background",
  },
] as const;

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const carousel = section.querySelector<HTMLDivElement>(".ds-carousel");
    const playback =
      section.querySelector<HTMLButtonElement>(".testimonial-motion");
    if (!carousel || !playback) return;

    const cards = Array.from(
      section.querySelectorAll<HTMLElement>(".ds-service-card"),
    );
    const dots = Array.from(
      section.querySelectorAll<HTMLButtonElement>(
        ".testimonial-progress button",
      ),
    );
    if (!cards.length || !dots.length) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const duration = 3200;

    let current = 0;
    let elapsed = 0;
    let paused = motionPreference.matches;
    let lastTime = performance.now();
    let animationFrame = 0;
    let scrollTimer: ReturnType<typeof setTimeout> | undefined;

    function setPaused(value: boolean) {
      paused = value;
      playback!.classList.toggle("is-paused", value);
      playback!.setAttribute(
        "aria-label",
        value ? "Play slideshow" : "Pause slideshow",
      );
    }

    function setCurrent(index: number) {
      if (current !== index) {
        current = index;
        elapsed = 0;
      }

      dots.forEach((dot, i) => {
        const active = i === index;

        dot.classList.toggle("is-active", active);
        dot.classList.toggle("is-past", i < index);
        dot.setAttribute("aria-pressed", String(active));

        // The bar lives in an <i> that only the active dot carries, which is
        // how the testimonials pill is built.
        const bar = dot.querySelector("i");
        if (active && !bar) {
          dot.appendChild(document.createElement("i"));
        } else if (!active && bar) {
          bar.remove();
        }
      });
    }

    function slideOffset(index: number) {
      return cards[index].offsetLeft - cards[0].offsetLeft;
    }

    // The browser picks its own duration for scroll-behavior: smooth, so the
    // glide is animated by hand to control how long it takes.
    const scrollDuration = 1100;
    let scrollFrame = 0;
    let scrolling = false;

    function easeInOutCubic(t: number) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function glideTo(left: number) {
      cancelAnimationFrame(scrollFrame);

      const from = carousel!.scrollLeft;
      const delta = left - from;

      if (motionPreference.matches || Math.abs(delta) < 1) {
        carousel!.scrollLeft = left;
        return;
      }

      const started = performance.now();
      scrolling = true;

      // mandatory snapping would yank the carousel to the nearest card
      // mid-tween and cut the glide short, so it is relaxed until the
      // animation finishes.
      carousel!.style.scrollSnapType = "none";

      const step = (now: number) => {
        const t = Math.min(1, (now - started) / scrollDuration);
        carousel!.scrollLeft = from + delta * easeInOutCubic(t);

        if (t < 1) {
          scrollFrame = requestAnimationFrame(step);
        } else {
          scrolling = false;
          carousel!.style.scrollSnapType = "";
        }
      };

      scrollFrame = requestAnimationFrame(step);
    }

    function goTo(index: number, manual = false) {
      if (manual) setPaused(true);

      const next = (index + cards.length) % cards.length;
      setCurrent(next);
      elapsed = 0;

      glideTo(slideOffset(next));
    }

    function nearestSlide() {
      let nearest = 0;
      let smallestDistance = Infinity;

      cards.forEach((_, index) => {
        const distance = Math.abs(slideOffset(index) - carousel!.scrollLeft);
        if (distance < smallestDistance) {
          smallestDistance = distance;
          nearest = index;
        }
      });

      return nearest;
    }

    function handleScroll() {
      if (scrolling) return;

      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => setCurrent(nearestSlide()), 150);
    }

    function pause() {
      cancelAnimationFrame(scrollFrame);
      if (scrolling) {
        scrolling = false;
        carousel!.style.scrollSnapType = "";
      }
      setPaused(true);
    }

    function togglePlayback() {
      setPaused(!paused);
    }

    function handleMotionChange() {
      if (motionPreference.matches) setPaused(true);
    }

    function handleResize() {
      carousel!.scrollTo({ left: slideOffset(current), behavior: "instant" });
    }

    function handleKeyDown(event: KeyboardEvent) {
      switch (event.key) {
        case "ArrowRight":
          event.preventDefault();
          goTo(current + 1, true);
          break;
        case "ArrowLeft":
          event.preventDefault();
          goTo(current - 1, true);
          break;
        case "Home":
          event.preventDefault();
          goTo(0, true);
          break;
        case "End":
          event.preventDefault();
          goTo(cards.length - 1, true);
          break;
      }
    }

    const dotHandlers = dots.map((_, index) => () => goTo(index, true));

    carousel.addEventListener("scroll", handleScroll, { passive: true });
    carousel.addEventListener("pointerdown", pause, { passive: true });
    carousel.addEventListener("wheel", pause, { passive: true });
    carousel.addEventListener("focusin", pause);
    carousel.addEventListener("keydown", handleKeyDown);

    playback.addEventListener("click", togglePlayback);

    dots.forEach((dot, index) => {
      dot.addEventListener("click", dotHandlers[index]);
    });

    motionPreference.addEventListener("change", handleMotionChange);
    window.addEventListener("resize", handleResize);

    setCurrent(nearestSlide());
    setPaused(paused);

    function animate(now: number) {
      const delta = Math.min(now - lastTime, 80);
      lastTime = now;

      if (!paused && !document.hidden) {
        elapsed += delta;
        if (elapsed >= duration) goTo(current + 1);
      }

      const bar = dots[current]?.querySelector("i");
      if (bar) {
        (bar as HTMLElement).style.width =
          `${Math.min(1, elapsed / duration) * 100}%`;
      }

      animationFrame = requestAnimationFrame(animate);
    }

    animationFrame = requestAnimationFrame(animate);

    return () => {

      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(scrollFrame);
      carousel.style.scrollSnapType = "";
      clearTimeout(scrollTimer);

      carousel.removeEventListener("scroll", handleScroll);
      carousel.removeEventListener("pointerdown", pause);
      carousel.removeEventListener("wheel", pause);
      carousel.removeEventListener("focusin", pause);
      carousel.removeEventListener("keydown", handleKeyDown);

      playback.removeEventListener("click", togglePlayback);

      dots.forEach((dot, index) => {
        dot.removeEventListener("click", dotHandlers[index]);
      });

      motionPreference.removeEventListener("change", handleMotionChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="ds-services"
      id="services"
      aria-label="Our services"
      aria-roledescription="carousel"
    >
      {/* The site's own heading pattern: .container for the gutter and
          .section-heading for the headline/standfirst pairing. */}
      <div className="container">
        <div className="section-heading">
          <h2>
            Your idea.
            <br />
            Our kind of challenge.
          </h2>

          <p>
            From a first release to your next big chapter.
            <br />
            One team to bring it all together.
          </p>
        </div>
      </div>

      <div
        className="ds-carousel"
        tabIndex={0}
        aria-label="Service cards. Use left and right arrow keys to explore."
      >
        {services.map((service, index) => (
          <article
            key={service.variant}
            className={`ds-service-card ds-${service.variant}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${services.length}: ${service.title}`}
          >
            <div className="ds-card-copy">
              <div className="ds-card-header">
                <h2>{service.title}</h2>
                <p>{service.subtitle}</p>
              </div>

              <ul
                className="ds-service-points"
                aria-label={`${service.title} capabilities`}
              >
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="ds-card-media">
              <img
                src={service.image}
                alt={service.alt}
                loading={index < 2 ? "eager" : "lazy"}
                draggable={false}
              />
            </div>
          </article>
        ))}
      </div>

      {/* Same progress pill and motion button as the testimonials carousel,
          so the two sections share one control. */}
      <div className="testimonial-controls">
        <div
          className="testimonial-progress"
          role="group"
          aria-label="Choose a service"
        >
          {services.map((service, index) => (
            <button
              key={service.variant}
              type="button"
              className={index === 0 ? "is-active" : ""}
              aria-label={`Show ${service.title}`}
              aria-pressed={index === 0}
            >
              {index === 0 ? <i /> : null}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="testimonial-motion motion-button is-paused"
          aria-label="Play slideshow"
        >
          <MotionIcon />
        </button>
      </div>
    </section>
  );
}
