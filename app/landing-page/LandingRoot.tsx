import { Toaster } from "@/components/ui/sonner";
import LandingPage from "./LandingPage";

/**
 * Everything inside #root on the landing page. Rendered twice: to HTML at
 * build time (entry.server.tsx) and in the browser (entry.client.tsx), so
 * the two must stay the same tree.
 */
export default function LandingRoot() {
  return (
    <>
      <LandingPage />
      <Toaster />
    </>
  );
}
