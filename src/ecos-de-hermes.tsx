import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { EcosDetail } from "./components/EcosDetail";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EcosDetail />
  </StrictMode>,
);
