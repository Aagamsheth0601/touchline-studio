import React from "react";
import { createRoot } from "react-dom/client";
import DecisionGame from "./DecisionGame.jsx";
import Playbook from "./Playbook.jsx";
import "./style.css";

const mode = new URLSearchParams(window.location.search).get("mode");
// Existing lineup-editor bookmarks open its replacement.
const previewSixAside = import.meta.env.DEV && mode === "playbook-6v6";
const isPlaybook = mode === "playbook" || mode === "editor" || previewSixAside;
createRoot(document.getElementById("root")).render(
  isPlaybook ? <Playbook previewSixAside={previewSixAside} /> : <DecisionGame />,
);
