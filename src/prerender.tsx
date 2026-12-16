import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { PoUiDetail } from "./components/PoUiDetail";

export function renderHome() {
  return renderToStaticMarkup(<App />);
}

export function renderPoUi() {
  return renderToStaticMarkup(<PoUiDetail />);
}
