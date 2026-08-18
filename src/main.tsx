import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Self-hosted font (bundled at build time — no dependency on Google Fonts CDN,
// which can be slow or unreachable in some regions).
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource/ibm-plex-sans-arabic/700.css";

import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
