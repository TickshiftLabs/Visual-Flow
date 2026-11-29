import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/app/styles";
import { Toaster } from "@/components/ui/sonner";
import Editor from "./Editor";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Editor />
    <Toaster />
  </StrictMode>
);
