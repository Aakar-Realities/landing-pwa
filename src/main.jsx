import React from "react";
import { createRoot } from "react-dom/client";
import App from "./ToolsDashboard.jsx";
import "./dashboard.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// The installed app can stay open for days, so look for a new version each time it
// comes back to the foreground. src/sw.js reloads the page when it finds one.
if ("serviceWorker" in navigator) {
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState !== "visible") return;
    const reg = await navigator.serviceWorker.getRegistration();
    reg?.update().catch(() => {});
  });
}
