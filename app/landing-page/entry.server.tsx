import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import LandingRoot from "./LandingRoot";

/** The landing page as HTML, for scripts/prerender.mjs. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <LandingRoot />
    </StrictMode>
  );
}
