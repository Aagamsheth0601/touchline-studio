// The four outfield starting spots are a diamond. Both teams include a keeper.
export const players = [
  { number: 1, role: "Goalkeeper", start: [70, 199] },
  { number: 2, role: "Anchor", start: [160, 199] },
  { number: 3, role: "Left wing", start: [280, 105] },
  { number: 4, role: "Right wing", start: [280, 287] },
  { number: 5, role: "Pivot", start: [410, 199] },
];
const ballAt = ([x, y]) => [x + 12, y - 10];
const startBall = slot => ballAt(players[slot].start);
const goal = [620, 214];
const keeper = [575, 199];
const deepLeft = [504, 131];
const deepRight = [492, 263];
const fifa = "https://www.fifatrainingcentre.com/en/practice/futsal/";

export const plays = [
  {
    id: "give-and-go",
    title: "Give-and-go",
    cue: "A defender turns toward the pivot.",
    instruction: "Pass to the pivot and run inside after the defender turns toward the ball. If they follow the run, the pivot can keep possession.",
    source: [
      "https://www.fifatrainingcentre.com/en/practice/talent-coach-programme/create-and-finish/1v1plus-2-small-sided-game-wall-passes-in-tight-spaces.php",
      "Wall passes in tight spaces",
    ],
    opponentStart: [keeper, [334, 124], [351, 241], deepLeft, deepRight],
    moves: { 2: [[2050, players[2].start], [2950, [310, 92]], [3950, [422, 118]], [4850, [485, 159]]] },
    defence: { 0: [[4850, keeper], [5500, [590, 172]]], 1: [[1950, [334, 124]], [2800, [358, 115]], [3600, [375, 199]]] },
    ball: [
      [0, startBall(0), "Build from the keeper"], [450, startBall(0)], [1150, startBall(1), "Find the left wing"],
      [2050, startBall(2), "Pass into the pivot"], [2950, startBall(4), "Run inside the defender"],
      [3950, ballAt([422, 118]), "Meet the return pass"], [4850, ballAt([485, 159]), "Shoot across goal"],
      [5500, goal, "Goal!"],
    ],
  },
  {
    id: "beat-the-press",
    title: "Play out through the free side",
    cue: "Two opponents press the buildup on one side.",
    instruction: "The anchor offers a return pass while the far wing stays wide. Go through the anchor when both pressers commit and the far side is open.",
    source: [fifa + "block-2/playing-out-from-the-back-under-pressure.php", "Playing out from the back under pressure"],
    opponentStart: [keeper, [205, 132], [248, 166], [523, 117], [510, 267]],
    moves: { 3: [[3200, [280, 287]], [4100, [390, 289]], [4700, [463, 281]]], 4: [[3750, [410, 199]], [5250, [528, 202]]] },
    defence: { 0: [[4750, keeper], [5850, [592, 240]]], 1: [[2500, [255, 99]]], 2: [[2500, [217, 122]]], 4: [[4100, [510, 267]], [5050, [480, 287]]] },
    ball: [
      [0, startBall(0), "Play short from the keeper"], [500, startBall(0)], [1350, startBall(2), "Draw both pressers"],
      [2300, startBall(2), "Recycle through the anchor"], [3100, startBall(1), "Find the free right wing"],
      [4100, ballAt([390, 289]), "Advance down the free side"], [4700, ballAt([463, 281]), "Cut it back to the pivot"],
      [5250, ballAt([528, 202]), "Finish first time"], [5850, [620, 182], "Goal!"],
    ],
  },
  {
    id: "switch-play",
    title: "Switch to the far side",
    cue: "The defence crowds the ball side.",
    instruction: "The far winger holds the touchline while the pivot sets the ball back. Switch through the anchor, then look for the pivot arriving at the far post.",
    source: [fifa + "block-2/creating-chances-in-the-final-third.php", "Creating chances in the final third"],
    opponentStart: [keeper, [329, 111], [341, 171], [460, 155], [478, 92]],
    moves: { 3: [[3000, [280, 287]], [4400, [482, 293]], [5300, [526, 278]]], 4: [[3450, [410, 199]], [5800, [557, 171]]] },
    defence: { 0: [[4950, keeper], [6200, [588, 235]]], 2: [[2600, [370, 157]], [5300, [438, 235]]], 3: [[3700, [460, 155]], [5650, [506, 239]]] },
    ball: [
      [0, startBall(2), "Start on the crowded flank"], [450, startBall(2)], [1260, startBall(4), "Set the ball back through the pivot"],
      [2200, startBall(1), "Switch to the far wing"], [3330, ballAt([328, 288])], [4400, ballAt([482, 293]), "Drive down the open flank"],
      [5300, ballAt([526, 278]), "Find the far-post run"], [5800, ballAt([557, 171]), "Finish at the far post"],
      [6300, [620, 179], "Goal!"],
    ],
  },
  {
    id: "two-on-one",
    title: "Finish a two-on-one",
    cue: "You win the ball with two attackers ahead of the nearest defender.",
    instruction: "The left wing drives at the defender while the pivot runs on a separate line. Square the ball once the defender commits. If the defender blocks the pass, keep carrying.",
    source: [fifa + "block-4/counter-attacking-with-speed.php", "Counter-attacking with speed"],
    opponentStart: [keeper, [224, 154], [262, 243], [463, 180], [213, 295]],
    moves: { 2: [[850, [280, 105]], [1450, [340, 120]], [3450, [484, 134]]], 4: [[1300, [410, 199]], [4150, [536, 234]]] },
    defence: { 0: [[3200, keeper], [4500, [588, 169]]], 3: [[1800, [463, 180]], [3400, [459, 138]]] },
    ball: [
      [0, startBall(1), "Win the ball and look up"], [500, startBall(1)], [850, startBall(2), "Release the left wing"],
      [1450, ballAt([340, 120]), "Drive at the last defender"], [3450, ballAt([484, 134]), "Square once the defender commits"],
      [4150, ballAt([536, 234]), "Finish across the keeper"], [4750, goal, "Goal!"],
    ],
  },
];

export const sixAsidePlay = {
  id: "beat-the-press",
  format: { size: 6, shape: "2–1–2" },
  title: "Play out through the free side",
  cue: "Both pressers shift toward the first pass.",
  instruction: "The left back returns the ball to the keeper while the midfielder shows inside. Switch to the right back when the far side opens. The right forward carries and cuts it back to the left forward. If the switch closes, keep possession.",
  source: [
    "https://www.fifatrainingcentre.com/en/practice/elite-sessions/in-possession/gabriele-playing-out-from-the-back.php",
    "Playing out from the back",
  ],
  players: [
    { number: 1, role: "Goalkeeper", start: [70, 199] },
    { number: 2, role: "Left back", start: [155, 115] },
    { number: 3, role: "Right back", start: [155, 283] },
    { number: 4, role: "Central midfielder", start: [280, 199] },
    { number: 5, role: "Left forward", start: [400, 112] },
    { number: 6, role: "Right forward", start: [400, 286] },
  ],
  opponentStart: [keeper, [215, 142], [238, 222], [360, 215], [470, 145], [470, 250]],
  moves: {
    3: [[850, [280, 199]], [2550, [230, 155]]],
    4: [[3800, [400, 112]], [6500, [532, 190]]],
    5: [[4300, [400, 286]], [5900, [545, 294]]],
  },
  defence: {
    0: [[5100, keeper], [6500, [591, 236]], [7100, [599, 226]]],
    1: [[1450, [169, 140]]],
    2: [[2600, [211, 162]]],
    3: [[3300, [360, 215]], [5100, [402, 251]]],
    4: [[3900, [470, 145]], [5900, [494, 160]]],
    5: [[4400, [470, 250]], [5800, [520, 265]]],
  },
  ball: [
    [0, ballAt([70, 199]), "Start with the goalkeeper"],
    [450, ballAt([70, 199])],
    [1250, ballAt([155, 115]), "Draw the first presser"],
    [1550, ballAt([155, 115]), "Return while the midfielder shows"],
    [2300, ballAt([70, 199]), "Switch to the right back"],
    [3350, ballAt([155, 283]), "Play forward on the free side"],
    [4300, ballAt([400, 286]), "Carry down the right"],
    [5900, ballAt([545, 294]), "Cut back to the arriving forward"],
    [6500, ballAt([532, 190]), "Finish across the keeper"],
    [7100, [620, 180], "Goal!"],
  ],
};

export function playDuration(play) {
  return Math.ceil(play.ball.at(-1)[0] / 100) * 100 + 600;
}

// Sample between timestamps so preview and GIF can draw the same authored action.
function sample(track, time) {
  const next = track.findIndex(([stamp]) => stamp > time);
  if (next === -1) return track.at(-1)[1];
  if (next === 0) return track[0][1];
  const [start, from] = track[next - 1];
  const [end, to] = track[next];
  const fraction = (time - start) / (end - start);
  return from.map((coordinate, axis) => coordinate + fraction * (to[axis] - coordinate));
}

export function playFrame(play, time) {
  const positions = (play.players ?? players).map(({ start }, index) => sample([[0, start], ...(play.moves[index] || [])], time));
  const defenders = play.opponentStart.map((start, index) => sample([[0, start], ...(play.defence[index] || [])], time));
  const step = play.ball.findLast(([stamp, , caption]) => stamp <= time && caption)?.[2] ?? play.ball[0][2];
  return { positions, defenders, ball: sample(play.ball, time), step };
}
