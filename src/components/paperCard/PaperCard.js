import React, { useState } from "react";
import { publicationsHeader } from "../../portfolio.js";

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
        <span className="badge">{pub.venueShort}</span>
        <span className="paper-kind">{pub.type}</span>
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
          <em>{pub.venue}</em>
          {pub.details && `, ${pub.details}`}, {pub.year}
        </p>
        <div className="paper-actions">
          {pub.abstract && (
            <button type="button" className="btn" aria-expanded={panel === "abs"} onClick={() => toggle("abs")}>
              Abstract
            </button>
          )}
          {links.map(([label, href]) => (
            <a key={label} className="btn" href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
          {hasAuthors && (
            <button type="button" className="btn" aria-expanded={panel === "bib"} onClick={() => toggle("bib")}>
              BibTeX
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
