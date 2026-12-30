import React from "react";
import Layout from "../../components/layout/Layout";
import OrgLogo from "../../components/layout/OrgLogo";
import { experience, skills } from "../../portfolio.js";

export default function Experience() {
  return (
    <Layout>
      <h1>{experience.title}</h1>
      <p className="lead">{experience.description}</p>
      {experience.sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {section.experiences.map((job) => (
            <div className="row" key={job.title + job.company}>
              <div className="row-label">
                <OrgLogo file={job.logo_path} />
                {job.duration}
              </div>
              <div>
                <h3>{job.title}</h3>
                <span className="muted">
                  {job.company}, {job.location}
                </span>
                <p>{job.description}</p>
              </div>
            </div>
          ))}
        </section>
      ))}
      <h2>Skills in detail</h2>
      {skills.data.map((group) => (
        <div className="row" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="plain">
            {group.skills.map((text) => (
              <li key={text}>{text.replace(/^⚡\s*/, "")}</li>
            ))}
          </ul>
        </div>
      ))}
    </Layout>
  );
}
