import React from "react";
import { createRoot } from "react-dom/client";
import DecisionGame from "./DecisionGame.jsx";
import Playbook from "./Playbook.jsx";
import "./style.css";

const mode = new URLSearchParams(window.location.search).get("mode");
// Existing lineup-editor bookmarks open its replacement.
const sixAside = mode === "playbook-6v6";
const elevenAsidePreview = import.meta.env.DEV && mode === "playbook-11v11";
const isPlaybook = mode === "playbook" || mode === "editor" || sixAside || elevenAsidePreview;
createRoot(document.getElementById("root")).render(
  isPlaybook ? <Playbook sixAside={sixAside} elevenAsidePreview={elevenAsidePreview} /> : <DecisionGame />,
);
