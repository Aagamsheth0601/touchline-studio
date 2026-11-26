import { playFrame, players } from "./playbookPlays.js";

export const width = 640;
export const height = 400;

// The preview and downloaded animation use the same drawing and timing.
export function drawPlay(context, play, time, lineup) {
  const { positions, defenders, ball, step } = playFrame(play, time);
  const { canvas } = context;
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  const surround = context.createLinearGradient(0, 0, width, height);
  surround.addColorStop(0, "#20221a");
  surround.addColorStop(1, "#101111");
  context.fillStyle = surround;
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#f8f9f2";
  context.font = "bold 24px system-ui";
  context.textAlign = "left";
  context.fillText(play.title, 28, 36, 350);
  context.textAlign = "right";
  context.font = "bold 14px system-ui";
  context.fillStyle = "#ecff38";
  const { size = 5, shape = "1–2–1" } = play.format ?? {};
  context.fillText(`${size}v${size} · ${shape}  /  ATTACK →`, 612, 35);

  // Draw the glass surface and grid into the exported artwork.
  context.fillStyle = "#101211";
  context.beginPath();
  context.roundRect(12, 46, 616, 306, 15);
  context.fill();
  context.strokeStyle = "#44483b";
  context.lineWidth = 1;
  context.stroke();

  const turf = context.createLinearGradient(60, 50, 560, 360);
  turf.addColorStop(0, "#242822");
  turf.addColorStop(1, "#141716");
  context.fillStyle = turf;
  context.fillRect(28, 58, 584, 282);
  context.strokeStyle = "#ffffff15";
  context.beginPath();
  for (let x = 52; x < 612; x += 24) {
    context.moveTo(x, 58);
    context.lineTo(x, 340);
  }
  for (let y = 82; y < 340; y += 24) {
    context.moveTo(28, y);
    context.lineTo(612, y);
  }
  context.stroke();

  const reflection = context.createLinearGradient(25, 69, 390, 280);
  reflection.addColorStop(0, "#ffffff10");
  reflection.addColorStop(1, "#ffffff00");
  context.fillStyle = reflection;
  context.beginPath();
  context.moveTo(28, 58);
  context.lineTo(390, 58);
  context.lineTo(206, 340);
  context.lineTo(28, 340);
  context.closePath();
  context.fill();

  context.save();
  context.shadowColor = "#dcf52699";
  context.shadowBlur = 6;
  context.strokeStyle = "#e2f447";
  context.lineWidth = 2;
  context.strokeRect(28, 58, 584, 282);
  context.restore();
  context.strokeStyle = "#c4d355";
  context.lineWidth = 1.5;
  context.strokeRect(28, 143, 75, 112);
  context.strokeRect(537, 143, 75, 112);
  context.strokeRect(19, 175, 9, 48);
  context.strokeRect(612, 175, 9, 48);
  context.beginPath();
  context.moveTo(320, 58);
  context.lineTo(320, 340);
  context.stroke();
  context.beginPath();
  context.arc(320, 199, 42, 0, Math.PI * 2);
  context.stroke();
  context.strokeStyle = "#f0ff8f";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(29, 59);
  context.lineTo(611, 59);
  context.stroke();

  const markerRadius = size === 11 ? 11 : 14;
  function marker([x, y], number, color, name) {
    context.lineWidth = 2;
    context.beginPath();
    context.arc(x, y, markerRadius, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
    context.strokeStyle = "#101b16";
    context.stroke();
    context.textAlign = "center";
    context.font = size === 11 ? "bold 13px system-ui" : "bold 15px system-ui";
    context.fillStyle = "#101b16";
    context.fillText(number, x, y + 5);
    if (name) {
      context.lineWidth = 4;
      context.strokeText(name, x, y + 32, 104);
      context.lineWidth = 2;
      context.fillStyle = "#fff";
      context.fillText(name, x, y + 32, 104);
    }
  }
  defenders.forEach((point, index) => marker(point, index + 1, "#83beee"));
  positions.forEach((point, index) => {
    const player = lineup[index];
    const role = (play.players ?? players)[index].role;
    const name = player.name.trim() || (size !== 11 && (index === 2 || index === 3) ? role : "");
    marker(point, player.number, "#ecff38", name);
  });
  context.beginPath();
  context.arc(...ball, 6, 0, Math.PI * 2);
  context.fillStyle = "#fff";
  context.fill();
  context.strokeStyle = "#101b16";
  context.stroke();
  context.textAlign = "left";
  context.font = "bold 19px system-ui";
  context.fillStyle = "#ecff38";
  context.fillRect(28, 366, 3, 15);
  context.fillStyle = "#f8f9f2";
  context.fillText(step, 42, 380, 415);
  context.textAlign = "right";
  context.font = "600 13px system-ui";
  context.fillStyle = "#c4c7bf";
  context.fillText("Powered by Fut Studio", 612, 380);
}
