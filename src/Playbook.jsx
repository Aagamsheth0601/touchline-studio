import React, { useEffect, useRef, useState } from "react";
import StudioHeader from "./StudioHeader.jsx";
import { drawPlay, height, width } from "./playbookPitch.js";
import { elevenAsidePlay, players, playDuration, playFrame, plays, sixAsidePlays } from "./playbookPlays.js";
import "./playbook.css";

export default function Playbook({ sixAside = false, elevenAsidePreview = false }) {
  const available = elevenAsidePreview ? [elevenAsidePlay] : sixAside ? sixAsidePlays : plays;
  const [play, setPlay] = useState(available[0]);
  const roster = play.players ?? players;
  const size = play.format?.size ?? 5;
  const shape = play.format?.shape ?? "1–2–1";
  const [lineup, setLineup] = useState(() =>
    roster.map(({ number }) => ({ number, name: "" })),
  );
  return <div className="decision-game playbook">
    <StudioHeader section="playbook" />
    <main className="game-main">
      <div className="game-heading">
        <div>
          <h1>{size}v{size} playbook</h1>
          <p>Starting shape · {shape} plus goalkeeper</p>
        </div>
        <nav className="studio-nav" aria-label="Playbook formats">
          <a href="?mode=playbook" aria-current={size === 5 ? "page" : undefined}>5v5</a>
          <a href="?mode=playbook-6v6" aria-current={sixAside ? "page" : undefined}>6v6</a>
          {elevenAsidePreview
            ? <a href="?mode=playbook-11v11" aria-current="page">11v11 preview</a>
            : <span className="upcoming-formats">11v11 · Upcoming</span>}
        </nav>
      </div>
      <nav className="scenario-selector playbook-selector" aria-label={`Choose a ${size}v${size} play`}>
        {available.map(option => <button key={option.id} type="button"
          aria-pressed={play === option} onClick={() => setPlay(option)}>
          <strong>{option.title}</strong><small>{option.cue}</small>
        </button>)}
      </nav>
      <PlayReplay key={play.id} play={play} roster={roster} size={size} shape={shape} lineup={lineup} setLineup={setLineup} />
    </main>
  </div>;
}

function PlayReplay({ play, roster, size, shape, lineup, setLineup }) {
  const duration = playDuration(play);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState("");
  const [failure, setFailure] = useState("");
  const [previewFailed, setPreviewFailed] = useState(false);
  const canvas = useRef(null);

  useEffect(() => {
    const context = canvas.current.getContext("2d");
    if (context) drawPlay(context, play, time, lineup);
    else setPreviewFailed(true);
  }, [play, time, lineup]);

  useEffect(() => {
    if (!playing) return;
    let previous;
    let frame;
    function tick(now) {
      if (previous !== undefined) {
        setTime(current => Math.min(duration, current + Math.min(now - previous, 100)));
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, playing]);

  useEffect(() => {
    if (time === duration) setPlaying(false);
  }, [duration, time]);

  function updatePlayer(index, patch) {
    setLineup(current => current.map((player, slot) =>
      index === slot ? { ...player, ...patch } : player,
    ));
  }

  async function download() {
    setExporting(true);
    setMessage("");
    setFailure("");
    try {
      const { makePlayGif } = await import("./playbookGif.js");
      const gif = await makePlayGif(play, lineup);
      const url = URL.createObjectURL(gif);
      const link = document.createElement("a");
      link.href = url;
      link.download = `touchline-${size}v${size}-${play.id}.gif`;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
      setMessage("GIF ready. Check your downloads.");
    } catch {
      setFailure("Couldn’t create the GIF. Try downloading again.");
    } finally {
      setExporting(false);
    }
  }

  const { step } = playFrame(play, time);
  return <>
      <div className="game-layout">
        <section className="game-field" aria-label="Play replay">
          <canvas ref={canvas} width={width} height={height} role="img" aria-label={`Overhead replay of ${play.title} from a ${shape} formation`} />
          {previewFailed && <p role="alert">The pitch preview is unavailable in this browser.</p>}
          <div className="field-legend"><span>Your team · Lime</span><span>Opponents · Blue</span><span>Ball · White</span></div>
          <div className="playbook-controls">
            <input type="range" min="0" max={duration} step="1" value={time}
              aria-label="Replay position" aria-valuetext={step}
              onChange={event => { setPlaying(false); setTime(Number(event.target.value)); }} />
            <div className="game-controls">
              <button type="button" onClick={() => {
                if (time === duration) setTime(0);
                setPlaying(!playing);
              }}>{playing ? "Pause" : time === duration ? "Replay" : time === 0 ? "Play" : "Resume"}</button>
              <button type="button" className="download-play" disabled={exporting} onClick={download}>
                {exporting ? "Making GIF…" : "Download GIF"}
              </button>
            </div>
            <p className="playbook-status" role="status">
              {step}
            </p>
            <div role="status">{exporting ? "Making your GIF…" : message}</div>
            {failure && <p role="alert">{failure}</p>}
          </div>
        </section>
        <aside className="decision-card playbook-team">
          <h2>Your team</h2>
          <p>Set names and shirt numbers for the replay and GIF.</p>
          {roster.map((player, index) => <div className="playbook-player" key={player.number}>
            <label>{player.role}
              <input type="text" value={lineup[index].name} maxLength={20} placeholder="Name (optional)"
                onChange={event => updatePlayer(index, { name: event.target.value })} />
            </label>
            <label>Shirt
              <select aria-label={`${player.role} shirt number`} value={lineup[index].number}
                onChange={event => updatePlayer(index, { number: Number(event.target.value) })}>
                {Array.from({ length: 99 }, (_, slot) => slot + 1).map(number =>
                  <option key={number}>{number}</option>,
                )}
              </select>
            </label>
          </div>)}
        </aside>
      </div>
      <section className="decision-card playbook-notes">
        <h2>When to use it</h2>
        <p>{play.instruction}</p>
        <p>Adapted from the FIFA Training Centre material below. This animation is for demonstration only. On-pitch review is pending.</p>
        <a href={play.source[0]} target="_blank" rel="noopener noreferrer">
          FIFA Training Centre · {play.source[1]} <span aria-hidden="true">↗</span>
          <span className="studio-visually-hidden"> (opens in a new tab)</span>
        </a>
      </section>
  </>;
}
