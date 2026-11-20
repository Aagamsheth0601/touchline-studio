// Coordinates are in overhead canvas units. The team attacks toward the right.
export const width = 640;
export const height = 400;
export const duration = 7400;
export const players = [
  { number: 1, role: "Goalkeeper", start: [70, 199] },
  { number: 2, role: "Build-up player", start: [165, 273] },
  { number: 3, role: "Runner", start: [244, 191] },
  { number: 4, role: "Return passer", start: [352, 102] },
  { number: 5, role: "Far-side support", start: [454, 280] },
];
const opponents = [[568, 199], [319, 189], [399, 226], [489, 130], [515, 258]];
const runnerEnd = [450, 162];
const shootingPoint = [508, 177];
const goal = [619, 216];
const ballAt = ([x, y]) => [x + 15, y - 14];

export const steps = [
  "Build from the goalkeeper",
  "Find the runner in midfield",
  "Pass to the wide teammate",
  "Run behind the defender",
  "Play the return pass into space",
  "Take a touch and shoot across goal",
  "Goal!",
];

function move(from, to, time, begin, end) {
  const progress = Math.min(1, Math.max(0, (time - begin) / (end - begin)));
  return from.map((coordinate, axis) => coordinate + (to[axis] - coordinate) * progress);
}

export function playFrame(time) {
  const positions = players.map(player => player.start);
  positions[2] = time < 5250
    ? move(players[2].start, runnerEnd, time, 3050, 5250)
    : move(runnerEnd, shootingPoint, time, 5250, 6200);
  const defenders = [...opponents];
  defenders[0] = move(opponents[0], [594, 190], time, 5950, 6800);
  defenders[1] = move(opponents[1], [339, 142], time, 3050, 4650);
  const wideBall = ballAt(players[3].start);
  // Each segment begins at the previous one's endpoint, including the carry.
  const sequence = [
    { start: 450, end: 1400, to: ballAt(players[1].start) },
    { start: 1550, end: 2500, to: ballAt(players[2].start) },
    { start: 2750, end: 3600, to: wideBall },
    { start: 4200, end: 5250, to: ballAt(runnerEnd) },
    { start: 5250, end: 6200, to: ballAt(shootingPoint) },
    { start: 6200, end: 6800, to: goal },
  ];
  let ball = ballAt(players[0].start);
  for (const segment of sequence) {
    if (time < segment.start) break;
    ball = move(ball, segment.to, time, segment.start, segment.end);
  }
  const step = [0, 1550, 2750, 3600, 4200, 5250, 6800]
    .filter(start => time >= start).length - 1;
  return { positions, defenders, ball, step: Math.max(0, step) };
}

// The preview and downloaded animation use the same drawing and timing.
export function drawPlay(context, time, lineup) {
  const { positions, defenders, ball, step } = playFrame(time);
  const { canvas } = context;
  context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
  context.fillStyle = "#101b16";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#f4f8ed";
  context.font = "bold 24px system-ui";
  context.textAlign = "left";
  context.fillText("Give-and-go", 28, 36);
  context.textAlign = "right";
  context.font = "bold 16px system-ui";
  context.fillText("5v5  /  ATTACK →", 612, 35);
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
  context.fillText(`${step + 1}. ${steps[step]}`, 28, 375);
}
