import React from "react";
import Layout from "../../components/layout/Layout";
import { greeting, projectsHeader } from "../../portfolio.js";
import ProjectsData from "../../shared/opensource/projects.json";

export default function Projects() {
  const projects = [...ProjectsData.data].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  return (
    <Layout>
      <h1>{projectsHeader.title}</h1>
      <p className="lead">{projectsHeader.description}</p>
      {projects.map((repo) => (
        <div className="row" key={repo.id}>
          <div className="row-label">{repo.createdAt.slice(0, 4)}</div>
          <div>
            <h3>
              {/* Link only projects that have their own page or repository. */}
              {repo.url && repo.url !== greeting.githubProfile ? (
                <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  {repo.name}
                </a>
              ) : (
                repo.name
              )}
            </h3>
            <p>{repo.description}</p>
            <span className="muted">
              {repo.languages.map((l) => l.name).join(", ")}
            </span>
          </div>
        </div>
      ))}
      <p>
        <a href={greeting.githubProfile} target="_blank" rel="noopener noreferrer">
          More on GitHub
        </a>
      </p>
    </Layout>
  );
}
