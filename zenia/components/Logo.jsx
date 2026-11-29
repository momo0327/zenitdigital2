"use client";

/**
 * The ZENIA wordmark. Two artworks ship: black letterforms for light
 * surfaces and white ones for dark. Both are rendered and CSS picks one,
 * so the swap needs no JS and cannot flash the wrong mark during
 * hydration — see .brand-img/.brand-img-light in styles.css.
 */
export default function Logo({ link = true }) {
  const mark = (
    <>
      <img
        className="brand-img brand-img-dark"
        src="/zenia/zenia-logo-dark.webp"
        alt="Zenia"
        width="600"
        height="117"
      />
      <img
        className="brand-img brand-img-light"
        src="/zenia/zenia-logo-light.webp"
        alt=""
        aria-hidden="true"
        width="600"
        height="117"
      />
    </>
  );
  return link ? (
    <a className="wordmark" href="/#top" aria-label="Zenia home">
      {mark}
    </a>
  ) : (
    <span className="wordmark" aria-label="Zenia">
      {mark}
    </span>
  );
}
