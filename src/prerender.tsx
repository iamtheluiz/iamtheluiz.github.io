import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { EcosDetail } from "./components/EcosDetail";
import { PoUiDetail } from "./components/PoUiDetail";

export function renderHome() {
  return renderToStaticMarkup(<App />);
}

export function renderPoUi() {
  return renderToStaticMarkup(<PoUiDetail />);
}

export function renderEcos() {
  return renderToStaticMarkup(<EcosDetail />);
}
