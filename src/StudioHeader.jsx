import React from "react";

export default function StudioHeader({ section }) {
  return <header className="studio-header">
    <a className="brand" href="./">
      <span className="brand-symbol">T</span>TOUCHLINE <span className="brand-small">STUDIO</span>
    </a>
    <nav className="studio-nav" aria-label="Studio sections">
      <a href="./" aria-current={section === "coaching" ? "page" : undefined}>Coaching</a>
      <a href="?mode=playbook" aria-current={section === "playbook" ? "page" : undefined}>5v5 playbook</a>
    </nav>
  </header>;
}
