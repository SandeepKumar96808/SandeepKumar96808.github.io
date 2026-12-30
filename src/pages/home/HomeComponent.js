import React from "react";
import { Link } from "react-router-dom";
import Layout from "../../components/layout/Layout";
import PaperCard from "../../components/paperCard/PaperCard";
import { greeting, news, publications, skills } from "../../portfolio.js";

function NewsText({ item }) {
  const [before, after] = item.venue
    ? item.text.split(item.venue)
    : [item.text, ""];
  return (
    <>
      {before}
      {item.venue && <strong>{item.venue}</strong>}
      {after}{" "}
      {item.href && (
        <a href={item.href} target="_blank" rel="noopener noreferrer">
          Read paper
        </a>
      )}
      {item.to && <Link to={item.to}>Details</Link>}
    </>
  );
}

export default function Home() {
  return (
    <Layout home>
      <h1>{greeting.title}</h1>
      {greeting.about.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <p>
        <strong>Research interests:</strong> {greeting.interests.join(", ")}.
      </p>

      <h2>News</h2>
      <dl className="rows news">
        {news.map((item) => (
          <div className="row" key={item.text}>
            <dt>{item.date}</dt>
            <dd>
              <NewsText item={item} />
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="h2-row">
        Selected publications <Link to="/publications">All publications</Link>
      </h2>
      {publications.data
        .filter((pub) => pub.selected)
        .map((pub) => (
          <PaperCard key={pub.id} pub={pub} />
        ))}

      <h2>Skills</h2>
      <dl className="rows">
        {skills.data.map((group) => (
          <div className="row" key={group.title}>
            <dt>{group.title}</dt>
            <dd>{group.softwareSkills.map((s) => s.skillName).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Layout>
  );
}
