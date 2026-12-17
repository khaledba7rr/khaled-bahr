import { useEffect, useRef, useState } from "react";
import "./status-section.scss";

interface StatItem {
  id: string;
  from: number;
  to: number;
  duration: number;
  labelLine1: string;
  labelLine2: string;
}

const statsData: StatItem[] = [
  {
    id: "experience",
    from: 1,
    to: 15,
    duration: 600,
    labelLine1: "+ Years Of",
    labelLine2: "Experience.",
  },
  {
    id: "completed",
    from: 4,
    to: 83,
    duration: 1500,
    labelLine1: "% of Works",
    labelLine2: "Completed.",
  },
  {
    id: "satisfied",
    from: 5,
    to: 100,
    duration: 1200,
    labelLine1: "% Satisfied",
    labelLine2: "Customers.",
  },
];

function AnimatedCounter({
  from,
  to,
  duration,
  start,
}: {
  from: number;
  to: number;
  duration: number;
  start: boolean;
}) {
  const [value, setValue] = useState<number>(from);

  useEffect(() => {
    if (!start) return;

    let frameId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic لحركة ناعمة في النهاية
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);

      setValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frameId);
  }, [from, to, duration, start]);

  return <span>{value}</span>;
}

export function AboutMe() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [shouldAnimate, setShouldAnimate] = useState<boolean>(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="stats-block">
      <div className="container stats-block__container">
        <div className="stats-grid">
          {statsData.map((item) => (
            <div key={item.id} className="stat-item">
              <div className="stat-item__value">
                <AnimatedCounter
                  from={item.from}
                  to={item.to}
                  duration={item.duration}
                  start={shouldAnimate}
                />
              </div>
              <p className="stat-item__label">
                {item.labelLine1}
                <br />
                {item.labelLine2}
              </p>
            </div>
          ))}
        </div>

        <div className="stats-block__divider" />
      </div>
    </div>
  );
}

export default AboutMe;
