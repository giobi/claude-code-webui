import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// Easy Mode: Add class to body if VITE_EASY_MODE is set
if (import.meta.env.VITE_EASY_MODE === "true") {
  document.body.classList.add("easy-mode");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
