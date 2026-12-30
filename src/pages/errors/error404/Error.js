import React from "react";
import { Link } from "react-router-dom";
import Layout from "../../../components/layout/Layout";

export default function Error404() {
  return (
    <Layout>
      <h1>Page not found</h1>
      <p>There is no page at this address. It may have moved.</p>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </Layout>
  );
}
