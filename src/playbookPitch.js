import { playFrame, players } from "./playbookPlays.js";

export const width = 640;
export const height = 400;

// The preview and downloaded animation use the same drawing and timing.
export function drawPlay(context, play, time, lineup) {
  const { positions, defenders, ball, step } = playFrame(play, time);
  const { canvas } = context;
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  const surround = context.createLinearGradient(0, 0, width, height);
  surround.addColorStop(0, "#2c1c23");
  surround.addColorStop(0.48, "#141419");
  surround.addColorStop(1, "#21232a");
  context.fillStyle = surround;
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#fcf5f6";
  context.font = "bold 24px system-ui";
  context.textAlign = "left";
  context.fillText(play.title, 28, 36, 350);
  context.textAlign = "right";
  context.font = "bold 14px system-ui";
  context.fillStyle = "#ffb9be";
  context.fillText("5v5 · 1–2–1  /  ATTACK →", 612, 35);

  // Burn the glass surface into the canvas so it travels with the GIF.
  context.fillStyle = "#101419";
  context.beginPath();
  context.roundRect(12, 46, 616, 306, 15);
  context.fill();
  context.strokeStyle = "#55424a";
  context.lineWidth = 1;
  context.stroke();

  const turf = context.createLinearGradient(60, 50, 560, 360);
  turf.addColorStop(0, "#286458");
  turf.addColorStop(0.47, "#16453e");
  turf.addColorStop(1, "#0a2c29");
  context.fillStyle = turf;
  context.fillRect(28, 58, 584, 282);
  context.fillStyle = "rgba(209, 255, 233, .045)";
  for (let x = 28; x < 612; x += 146) context.fillRect(x, 58, 73, 282);

  const reflection = context.createLinearGradient(25, 69, 390, 280);
  reflection.addColorStop(0, "rgba(225, 255, 246, .25)");
  reflection.addColorStop(1, "rgba(225, 255, 246, 0)");
  context.fillStyle = reflection;
  context.beginPath();
  context.moveTo(28, 58);
  context.lineTo(390, 58);
  context.lineTo(206, 340);
  context.lineTo(28, 340);
  context.closePath();
  context.fill();

  context.strokeStyle = "#92c5b7";
  context.lineWidth = 2;
  context.strokeRect(28, 58, 584, 282);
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
  context.strokeStyle = "#c2eade";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(29, 59);
  context.lineTo(611, 59);
  context.stroke();

  function marker([x, y], number, color, name) {
    context.lineWidth = 2;
    context.beginPath();
    context.arc(x, y, 14, 0, Math.PI * 2);
    context.fillStyle = color;
    context.fill();
    context.strokeStyle = "#101b16";
    context.stroke();
    context.textAlign = "center";
    context.font = "bold 15px system-ui";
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
    const name = player.name.trim() || (index === 2 || index === 3 ? players[index].role : "");
    marker(point, player.number, "#d9ef9e", name);
  });
  context.beginPath();
  context.arc(...ball, 6, 0, Math.PI * 2);
  context.fillStyle = "#fff";
  context.fill();
  context.strokeStyle = "#101b16";
  context.stroke();
  context.textAlign = "left";
  context.font = "bold 19px system-ui";
  context.fillStyle = "#fa8791";
  context.fillRect(28, 366, 3, 15);
  context.fillStyle = "#fcf5f6";
  context.fillText(step, 42, 380, 415);
  context.textAlign = "right";
  context.font = "600 13px system-ui";
  context.fillStyle = "#f6bdc7";
  context.fillText("Powered by Fut Studio", 612, 380);
}
