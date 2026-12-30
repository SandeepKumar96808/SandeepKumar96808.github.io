import React, { useState } from "react";
import Layout from "../../components/layout/Layout";
import PaperCard from "../../components/paperCard/PaperCard";
import { greeting, publicationsHeader, publications } from "../../portfolio.js";

const FILTERS = ["All", "Conference", "Workshop", "Journal"];
const matches = (pub, filter) => filter === "All" || pub.type === filter;

export default function Publications() {
  const [filter, setFilter] = useState("All");
  const papers = publications.data;
  const visible = papers.filter((p) => matches(p, filter));
  const years = [...new Set(visible.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <Layout>
      <h1>{publicationsHeader.title}</h1>
      <p className="lead">{publicationsHeader.description}</p>
      <p>
        <a href={greeting.googleScholar} target="_blank" rel="noopener noreferrer">
          See my Google Scholar profile
        </a>
      </p>
      <div className="filters" role="group" aria-label="Filter by type">
        {FILTERS.map((f) => (
          <button key={f} type="button" className="btn" aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f} ({papers.filter((p) => matches(p, f)).length})
          </button>
        ))}
      </div>
      {years.map((year) => (
        <section key={year}>
          <h2>{year}</h2>
          {visible
            .filter((p) => p.year === year)
            .map((pub) => (
              <PaperCard key={pub.id} pub={pub} />
            ))}
        </section>
      ))}
    </Layout>
  );
}
