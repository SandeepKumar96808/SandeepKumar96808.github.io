import React from "react";
import { greeting } from "../../portfolio.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        © {new Date().getFullYear()} {greeting.title} (Sandeep Choudhary),{" "}
        {greeting.affiliation}
      </div>
    </footer>
  );
}
