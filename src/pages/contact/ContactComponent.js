import React from "react";
import Layout from "../../components/layout/Layout";
import { contactPageData, socialMediaLinks } from "../../portfolio.js";

const { contactSection, addressSection, phoneSection } = contactPageData;
const email = socialMediaLinks.find((m) => m.link.startsWith("mailto:"));
const profiles = socialMediaLinks.filter((m) => m.link.startsWith("http"));

export default function Contact() {
  return (
    <Layout>
      <h1>{contactSection.title}</h1>
      <p className="lead">{contactSection.description}</p>
      <dl className="rows">
        <div className="row">
          <dt>Email</dt>
          <dd>
            <a href={email.link}>{email.link.replace("mailto:", "")}</a>
          </dd>
        </div>
        <div className="row">
          <dt>{phoneSection.title}</dt>
          <dd>
            <a href={`tel:${phoneSection.subtitle.replace(/[^+\d]/g, "")}`}>
              {phoneSection.subtitle}
            </a>
          </dd>
        </div>
        <div className="row">
          <dt>{addressSection.title}</dt>
          <dd>
            {addressSection.streetAddress}, {addressSection.subtitle} (
            <a href={addressSection.location_map_link} target="_blank" rel="noopener noreferrer">
              map
            </a>
            )
          </dd>
        </div>
        <div className="row">
          <dt>Profiles</dt>
          <dd>
            {profiles.map((m, i) => (
              <React.Fragment key={m.name}>
                {i > 0 && ", "}
                <a href={m.link} target="_blank" rel="noopener noreferrer">
                  {m.name}
                </a>
              </React.Fragment>
            ))}
          </dd>
        </div>
      </dl>
    </Layout>
  );
}
