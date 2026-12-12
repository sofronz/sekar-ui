import React from "react";
import ReactDOM from "react-dom/client";
import "@karina/tokens/tokens.css";
import "@karina/glass/index.css";
import "./index.css";
import { App } from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
