import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@danfessler/react-dockable/style.css";
import "./styles.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
