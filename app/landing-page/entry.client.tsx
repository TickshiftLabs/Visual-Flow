import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/app/styles";
import LandingRoot from "./LandingRoot";

const root = document.getElementById("root")!;
const page = (
  <StrictMode>
    <LandingRoot />
  </StrictMode>
);

// The built site ships this page as ready-made HTML (see
// scripts/prerender.mjs), which is picked up here. The dev server sends an
// empty #root, so the page is drawn from scratch.
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
