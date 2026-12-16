import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { PoUiDetail } from "./components/PoUiDetail";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PoUiDetail />
  </StrictMode>,
);
