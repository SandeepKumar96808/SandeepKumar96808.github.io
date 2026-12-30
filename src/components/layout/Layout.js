import React, { useEffect } from "react";
import { useHistory, useLocation } from "react-router-dom";
import Header from "../header/Header";
import Footer from "../footer/Footer";
import Sidebar from "../sidebar/Sidebar";

// Page frame shared by every page: masthead, author sidebar, content, footer.
export default function Layout({ children, sidebar = true, home = false }) {
  const { pathname } = useLocation();
  const history = useHistory();

  // Start new pages at the top, but let Back/Forward keep their position.
  useEffect(() => {
    if (history.action !== "POP") window.scrollTo(0, 0);
  }, [pathname, history]);

  return (
    <div className="site">
      <Header />
      <div className={`wrap columns${sidebar ? "" : " no-sidebar"}`}>
        {sidebar && <Sidebar home={home} />}
        <main className="content">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
