import "./services-section.scss";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  bgColor: string;
  badge: string;
}

interface ClientItem {
  id: string;
  name: string;
}

const services: ServiceItem[] = [
  {
    id: "frontend-ui",
    title: "Frontend & UI Engineering",
    description:
      "Building responsive, accessible interfaces with React, TypeScript, and modern SCSS tailored to product goals.",
    bgColor: "#E2E8D8",
    badge: "UI / TS",
  },
  {
    id: "fullstack-apis",
    title: "Full-Stack Web Apps",
    description:
      "Developing end-to-end applications and REST or GraphQL APIs using .NET Core, Node/PHP, and relational databases.",
    bgColor: "#C2DFEC",
    badge: "API / DB",
  },
  {
    id: "performance-seo",
    title: "Performance & SEO",
    description:
      "Optimizing bundle sizes, rendering speed, semantic markup, and Core Web Vitals for high search visibility.",
    bgColor: "#E4E4E4",
    badge: "SPEED",
  },
  {
    id: "deployment-devops",
    title: "Cloud & Deployment",
    description:
      "Containerizing services with Docker and setting up reliable builds, environments, and production releases.",
    bgColor: "#E5E3CE",
    badge: "OPS",
  },
  {
    id: "architecture-audit",
    title: "Code & Architecture",
    description:
      "Refactoring legacy codebases, improving query performance, and structuring maintainable frontend and backend code.",
    bgColor: "#C9D6CF",
    badge: "CORE",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-section__header">
          <h3 className="services-section__title">The ways I can help you</h3>
          <p className="services-section__subtitle">
            From clean frontend interfaces to scalable backend APIs, I help turn
            product ideas into reliable software.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article
              key={service.id}
              className="service-card"
              style={{ backgroundColor: service.bgColor }}
            >
              <div className="service-card__top">
                <span className="service-card__badge">{service.badge}</span>
              </div>

              <div className="service-card__body">
                <h4 className="service-card__title">{service.title}</h4>
                <p className="service-card__desc">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
