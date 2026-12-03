import type { CSSProperties } from "react";
import { LuLink, LuPlus } from "react-icons/lu";
import Icon from "@components/atoms/Icon";
import type { PortfolioProject } from "@services/portfolioService";

type PortfolioProjectCardProps = {
  project: PortfolioProject;
  className?: string;
  style?: CSSProperties;
};

const PortfolioProjectCard = ({ project, className, style }: PortfolioProjectCardProps) => {
  return (
    <div className={["single-work text-center mt-30", className].filter(Boolean).join(" ")} style={style}>
      <div className="work-image">
        {project.image ? (
          <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
        ) : (
          <div className="work-fallback">
            <h3 className="work-title">{project.title}</h3>
            {project.credit ? <p>{project.credit}</p> : null}
          </div>
        )}
      </div>
      <div className="work-overlay">
        <div className="work-content">
          <h3 className="work-title">{project.title}</h3>
          {project.credit ? <p className="text-white">{project.credit}</p> : null}
          <ul>
            {project.image ? (
              <li>
                <a className="image-popup" href={project.image}>
                  <Icon icon={LuPlus} aria-hidden="true" />
                  <span className="visually-hidden">View {project.title}</span>
                </a>
              </li>
            ) : null}
            {project.url ? (
              <li>
                <a href={project.url} target="_blank" rel="noreferrer">
                  <Icon icon={LuLink} aria-hidden="true" />
                  <span className="visually-hidden">Open {project.title}</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PortfolioProjectCard;
