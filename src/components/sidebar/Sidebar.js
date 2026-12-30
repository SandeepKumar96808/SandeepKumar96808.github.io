import React from "react";
import { greeting, socialMediaLinks } from "../../portfolio.js";

export default function Sidebar({ home }) {
  return (
    <aside className={`sidebar${home ? " on-home" : ""}`} aria-label="About the author">
      <div className="sidebar-inner">
        <img
          src={require(`../../assets/images/${greeting.profile_image_path}`)}
          alt="Sandeep Kumar (Sandeep Choudhary), PhD researcher at CMInDS, IIT Bombay"
          width="180"
          height="180"
        />
        <p className="sidebar-name">{greeting.title}</p>
        <p className="sidebar-role">
          PhD Researcher
          <br />
          {greeting.affiliation}
          <br />
          {greeting.location}
        </p>
        <ul className="sidebar-links">
          {socialMediaLinks.map((item) => (
            <li key={item.name}>
              <i className={`${item.iconPrefix} ${item.fontAwesomeIcon}`} aria-hidden="true"></i>
              <a
                href={item.link}
                {...(item.link.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
