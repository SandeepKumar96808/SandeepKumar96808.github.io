import React from "react";

// Institution logo for the Experience and Education pages. The name is always
// written next to it, so the image itself is decorative.
export default function OrgLogo({ file }) {
  if (!file) return null;
  return (
    <span className="org-logo">
      <img src={require(`../../assets/images/logos/${file}`)} alt="" />
    </span>
  );
}
