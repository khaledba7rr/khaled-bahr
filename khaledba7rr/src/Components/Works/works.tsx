import "./works.scss";

import work1 from "../../assets/works/1.jpg";
import work2 from "../../assets/works/2.jpg";
import work3 from "../../assets/works/3.jpg";
import work4 from "../../assets/works/4.jpg";

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  href: string;
  image?: string;
}

const projects: ProjectItem[] = [
  {
    id: "storefront-platform",
    title: "E-Commerce Storefront",
    category: "React, TypeScript, REST API",
    href: "#works",
    image: work1,
  },
  {
    id: "wellness-booking",
    title: "Wellness & Studio Portal",
    category: "Next.js, GraphQL, SCSS",
    href: "#works",
    image: work2,
  },
  {
    id: "booking-engine",
    title: "Booking & Inventory System",
    category: ".NET Core, SQL, Docker",
    href: "#works",
    image: work3,
  },
  {
    id: "event-platform",
    title: "Conference & Event Hub",
    category: "Full-Stack, TypeScript",
    href: "#works",
    image: work4,
  },
];

export function WorksSection() {
  return (
    <section id="works" className="works-section">
      <div className="container">
        <div className="works-section__header">
          <div className="works-section__intro">
            <h3 className="works-section__title">
              Latest Creative Works,
              <br />
              and Selected Projects
            </h3>
            <p className="works-section__subtitle">
              Selected full-stack and frontend builds focused on clean
              architecture, speed, and usability.
            </p>
          </div>

          <a href="#contact" className="works-section__all-btn">
            <span>View All Works</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="works-grid">
          {projects.map((project) => (
            <a key={project.id} href={project.href} className="project-card">
              <div className="project-card__media">
                {project.image ? (
                  <img src={project.image} alt={project.title} />
                ) : (
                  <div className="project-card__placeholder" aria-hidden="true">
                    <span>{project.title}</span>
                  </div>
                )}

                <div className="project-card__overlay">
                  <div className="project-card__meta">
                    <h4 className="project-card__name">{project.title}</h4>
                    <span className="project-card__category">
                      {project.category}
                    </span>
                  </div>

                  <span className="project-card__icon" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorksSection;
