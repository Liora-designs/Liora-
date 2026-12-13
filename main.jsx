import React from "react";
import { createRoot } from "react-dom/client";
import "./base.css";
import "./features.css";
import App from "./App.jsx";
import { Analytics } from "@vercel/analytics/react";

createRoot(document.getElementById("root")).render(
  <>
    <App />
    <Analytics />
  </>
);
