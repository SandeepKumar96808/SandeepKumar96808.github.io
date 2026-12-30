import React from "react";
import Layout from "../../components/layout/Layout";
import { certifications, degrees } from "../../portfolio.js";

export default function Education() {
  return (
    <Layout>
      <h1>Education</h1>
      {degrees.degrees.map((d) => (
        <div className="row" key={d.title}>
          <div className="row-label">{d.duration}</div>
          <div>
            <h3>{d.subtitle}</h3>
            <a href={d.website_link} target="_blank" rel="noopener noreferrer">
              {d.title}
            </a>
            <ul className="plain">
              {d.descriptions.map((text) => (
                <li key={text}>{text.replace(/^⚡\s*/, "")}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
      <h2>Certifications and awards</h2>
      <ul className="plain">
        {certifications.certifications.map((c) => (
          <li key={c.title + c.subtitle}>
            {c.title}{" "}
            <span className="muted">({c.subtitle.replace(/^-\s*/, "")})</span>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
