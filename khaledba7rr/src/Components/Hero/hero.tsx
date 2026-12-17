import { useEffect, useState } from "react";
import heroBg from "../../assets/hero-bg.svg";
import "./hero.scss";

const titles = ["Full-Stack Developer", "Web developer"];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="slider"
      className="slider-element min-vh-md-100 py-4 include-header"
      style={{
        background: `#FFF url("${heroBg}") repeat top center`,
        backgroundSize: "cover",
      }}
    >
      <div className="slider-inner">
        <div className="vertical-middle slider-element-fade">
          <div className="container text-center py-5">
            <div className="emphasis-title mb-2">
              <h4 className="text-uppercase ls-3 fw-bolder mb-0">I'm a</h4>
              <h1>
                <span className="oc-item gradient-text gradient-red-yellow text-uppercase">
                  {titles[index]}
                </span>
              </h1>
            </div>

            <div className="d-flex align-items-center justify-content-center mb-5">
              <span className="text-uppercase fw-bold">Khaled Bahr</span>
            </div>

            <div className="mx-auto" style={{ maxWidth: "600px" }}>
              <p className="lead fw-normal text-dark mb-5">
                Full-Stack Developer building scalable web applications, REST &
                GraphQL APIs, and production microservices with React,
                TypeScript, and .NET Core.
              </p>

              <a
                href="#works"
                className="button button-dark button-hero h-translatey-3 tf-ts button-reveal overflow-visible bg-dark text-end"
              >
                <span>View my Works</span>
                <span>→</span>
              </a>

              <a
                href="#contact"
                className="button button-large button-light text-dark bg-transparent m-0"
              >
                <span>↓</span> <u>Contact Me</u>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
