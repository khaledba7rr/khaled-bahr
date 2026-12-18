import "./works.scss";

import work1 from "../../assets/works/1.webp";
import work3 from "../../assets/works/4.jpg";
import work4 from "../../assets/works/2.jpg";
import work2 from "../../assets/works/3.jpeg";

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
    category: "React, TypeScript, GraphQL API , PHP",
    href: "https://github.com/khaledba7rr/SC-TE",
    image: work1,
  },
  {
    id: "Restore",
    title: "Online Store",
    category: "Next.js, .NET, .NET Core, typescript",
    href: "https://github.com/khaledba7rr/Restore",
    image: work3,
  },
  {
    id: "products-manager",
    title: "Products Manager",
    category: "Javascript, PHP, SCSS",
    href: "https://github.com/khaledba7rr/Products-manager",
    image: work2,
  },
  {
    id: "unsplash",
    title: "Unsplasah for uploading images",
    category: "Full-Stack, TypeScript",
    href: "https://github.com/khaledba7rr/myunsplash",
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

          <a
            href="https://github.com/khaledba7rr"
            target="_blank"
            rel="noreferrer"
            className="works-section__all-btn"
          >
            <span>View All Works</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="works-grid">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="project-card"
            >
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
