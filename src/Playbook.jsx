import React, { useEffect, useRef, useState } from "react";
import { drawPlay, duration, height, players, playFrame, steps, width } from "./giveAndGo.js";
import "./playbook.css";

export default function Playbook() {
  const [lineup, setLineup] = useState(() =>
    players.map(({ number }) => ({ number, name: "" })),
  );
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [message, setMessage] = useState("");
  const [failure, setFailure] = useState("");
  const [previewFailed, setPreviewFailed] = useState(false);
  const canvas = useRef(null);

  useEffect(() => {
    const context = canvas.current.getContext("2d");
    if (context) drawPlay(context, time, lineup);
    else setPreviewFailed(true);
  }, [time, lineup]);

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
  }, [playing]);

  useEffect(() => {
    if (time === duration) setPlaying(false);
  }, [time]);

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
      const gif = await makePlayGif(lineup);
      const url = URL.createObjectURL(gif);
      const link = document.createElement("a");
      link.href = url;
      link.download = "touchline-5v5-keeper-to-goal.gif";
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

  return <div className="decision-game playbook">
    <header>
      <a className="brand" href="./"><span className="brand-symbol">T</span>TOUCHLINE <span className="brand-small">STUDIO</span></a>
      <a className="editor-link" href="?mode=editor">Lineup editor</a>
    </header>
    <main className="game-main">
      <div className="game-heading">
        <div>
          <p className="eyebrow">5-A-SIDE PLAYBOOK</p>
          <h1>Give-and-go</h1>
          <p>Build from the keeper, play a give-and-go around the defender, then finish across goal.</p>
        </div>
      </div>
      <div className="game-layout">
        <section className="game-field" aria-label="Play replay">
          <canvas ref={canvas} width={width} height={height} role="img" aria-label="Overhead pitch showing both teams and the give-and-go" />
          {previewFailed && <p role="alert">The pitch preview is unavailable in this browser.</p>}
          <div className="field-legend"><span>Your team · Lime</span><span>Opponents · Blue</span><span>Ball · White</span></div>
          <div className="playbook-controls">
            <input type="range" min="0" max={duration} step="1" value={time}
              aria-label="Replay position" aria-valuetext={steps[playFrame(time).step]}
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
              {steps[playFrame(time).step]}
            </p>
            <div role="status">{exporting ? "Making your GIF…" : message}</div>
            {failure && <p role="alert">{failure}</p>}
          </div>
        </section>
        <aside className="decision-card playbook-team">
          <h2>Your team</h2>
          <p>Set names and shirt numbers for the replay and GIF.</p>
          {players.map((player, index) => <div className="playbook-player" key={player.number}>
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
        <p>Try it when a defender steps toward your teammate and leaves space behind. If the defender tracks your run, keep possession and look for another pass. In this example, the return pass opens a lane to carry the ball and shoot across the keeper.</p>
        <a href="https://www.fifatrainingcentre.com/en/practice/futsal/block-1/passing-to-keep-possession.php">FIFA Training Centre · Futsal passing and support</a>
      </section>
    </main>
  </div>;
}
