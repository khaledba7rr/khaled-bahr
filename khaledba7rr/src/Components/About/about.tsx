import { useEffect, useRef, useState } from "react";
import meImg from "../../assets/me2.webp";
import "./about.scss";
import StatsSection from "../StatsSection/stats-section";

export function About() {
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const [expandProgress, setExpandProgress] = useState<number>(0);

  useEffect(() => {
    const updateWidth = () => {
      const el = bannerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const start = vh;
      const end = vh * 0.35;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));

      setExpandProgress(clamped);
    };

    updateWidth();
    window.addEventListener("scroll", updateWidth, { passive: true });
    window.addEventListener("resize", updateWidth, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateWidth);
      window.removeEventListener("resize", updateWidth);
    };
  }, []);

  const dynamicWidth = `${65 + expandProgress * 35}vw`;

  return (
    <section id="about" className="about-section">
      <div className="about-section__wave" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
        >
          <path
            fill="#F4F4F4"
            d="M0,96L60,85.3C120,75,240,53,360,58.7C480,64,600,96,720,101.3C840,107,960,85,1080,74.7C1200,64,1320,64,1380,64L1440,64L1440,150L0,150Z"
          />
        </svg>
      </div>

      <div className="container about-section__header">
        <h3 className="about-section__title">
          Full-Stack Developer & UI Builder, Based in{" "}
          <span className="about-section__gradient">
            Alexandria, Egypt. Since 2023.
          </span>
        </h3>

        <p className="about-section__bio">
          Focused on crafting clean, responsive web interfaces and reliable
          backend APIs using React, TypeScript, and .NET Core with attention to
          performance and maintainable architecture.
        </p>
      </div>

      <div className="about-section__media-wrap">
        <div
          ref={bannerRef}
          className="about-banner"
          style={{
            width: dynamicWidth,
            backgroundImage: `url(${meImg})`,
          }}
        >
          <div className="about-banner__backdrop" />

          <div className="about-banner__links">
            <a
              href="https://github.com/khaledba7rr"
              target="_blank"
              rel="noreferrer"
              className="about-banner__link"
            >
              <span>#github</span>
            </a>

            <a
              href="https://www.linkedin.com/in/khaled-bahr/"
              target="_blank"
              rel="noreferrer"
              className="about-banner__link"
            >
              <span>#linkedin</span>
            </a>
          </div>
        </div>
      </div>
      <StatsSection />
    </section>
  );
}

export default About;
