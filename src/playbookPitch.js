import { playFrame, players } from "./playbookPlays.js";

export const width = 640;
export const height = 400;

// The preview and downloaded animation use the same drawing and timing.
export function drawPlay(context, play, time, lineup) {
  const { positions, defenders, ball, step } = playFrame(play, time);
  const { canvas } = context;
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  context.fillStyle = "#101b16";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#f4f8ed";
  context.font = "bold 24px system-ui";
  context.textAlign = "left";
  context.fillText(play.title, 28, 36, 420);
  context.textAlign = "right";
  context.font = "bold 16px system-ui";
  context.fillText("5v5 · 1–2–1  /  ATTACK →", 612, 35);
  context.fillStyle = "#23553e";
  context.fillRect(28, 58, 584, 282);
  context.fillStyle = "#285e45";
  for (let x = 28; x < 612; x += 146) context.fillRect(x, 58, 73, 282);
  context.strokeStyle = "#a0c1a9";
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

  function marker([x, y], number, color, name) {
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
  context.fillText(step, 28, 375);
}
