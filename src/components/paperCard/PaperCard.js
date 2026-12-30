import React, { useState } from "react";
import { publicationsHeader } from "../../portfolio.js";

const TYPE_ICONS = {
  Conference: "fas fa-users",
  Workshop: "fas fa-chalkboard-teacher",
  Journal: "fas fa-book-open",
};

const LINK_ICONS = {
  Paper: "fas fa-file-alt",
  PDF: "fas fa-file-pdf",
  Code: "fab fa-github",
};

function toBibtex(pub) {
  const firstAuthor = pub.authors[0].split(",")[0].toLowerCase();
  const firstWord = pub.title.split(/[^A-Za-z]+/).find((w) => w.length > 3);
  const isJournal = pub.type === "Journal";
  const fields = [
    ["title", `{${pub.title}}`],
    ["author", pub.authors.join(" and ")],
    [isJournal ? "journal" : "booktitle", pub.venue],
    ["volume", pub.volume],
    ["number", pub.number],
    ["pages", pub.pages],
    ["year", pub.year],
    ["doi", pub.doi],
  ].filter(([, value]) => value);
  const body = fields.map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`).join(",\n");
  const key = `${firstAuthor}${pub.year}${(firstWord || "").toLowerCase()}`;
  return `@${isJournal ? "article" : "inproceedings"}{${key},\n${body}\n}`;
}

export default function PaperCard({ pub }) {
  const [panel, setPanel] = useState(null);
  const [copied, setCopied] = useState(false);
  const hasAuthors = pub.authors.length > 0;
  const links = [
    ["Paper", pub.url],
    ["PDF", pub.pdf],
    ["Code", pub.code],
  ].filter(([, href]) => href);
  const toggle = (name) => setPanel(panel === name ? null : name);

  const copyBib = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(toBibtex(pub)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <article className="paper">
      <div className="paper-side">
        {pub.logo && (
          <span className="venue-logo">
            <img
              src={require(`../../assets/images/venues/${pub.logo}`)}
              alt={`${pub.venue} logo`}
            />
          </span>
        )}
        <span className={`badge badge-${pub.type.toLowerCase()}`}>
          {pub.venueShort} {pub.year}
        </span>
      </div>
      <div>
        <h3>{pub.title}</h3>
        {hasAuthors && (
          <p className="paper-authors">
            {pub.authors.map((author, i) => (
              <React.Fragment key={author + i}>
                {i > 0 && ", "}
                {publicationsHeader.authorNames.includes(author) ? (
                  <strong>{author}</strong>
                ) : (
                  author
                )}
              </React.Fragment>
            ))}
          </p>
        )}
        <p className="paper-venue">
          <i className={TYPE_ICONS[pub.type]} aria-hidden="true"></i> {pub.type}:{" "}
          <em>{pub.venue}</em>
          {pub.details && `, ${pub.details}`}, {pub.year}
        </p>
        <div className="paper-actions">
          {pub.abstract && (
            <button type="button" className="btn" aria-expanded={panel === "abs"} onClick={() => toggle("abs")}>
              <i className="fas fa-align-left" aria-hidden="true"></i> Abstract
            </button>
          )}
          {links.map(([label, href]) => (
            <a key={label} className="btn" href={href} target="_blank" rel="noopener noreferrer">
              <i className={LINK_ICONS[label]} aria-hidden="true"></i> {label}
            </a>
          ))}
          {hasAuthors && (
            <button type="button" className="btn" aria-expanded={panel === "bib"} onClick={() => toggle("bib")}>
              <i className="fas fa-quote-right" aria-hidden="true"></i> BibTeX
            </button>
          )}
        </div>
        {panel === "abs" && (
          <div className="panel">
            <p>{pub.abstract}</p>
          </div>
        )}
        {panel === "bib" && (
          <div className="panel">
            <pre>{toBibtex(pub)}</pre>
            <button type="button" className="btn" onClick={copyBib}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
