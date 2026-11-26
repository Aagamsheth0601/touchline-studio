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

const sixAsidePlay = {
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

export const sixAsidePlays = [
  sixAsidePlay,
  {
    ...sixAsidePlay,
    id: "overlap-cutback",
    title: "Overlap and cut back",
    cue: "The wide defender follows the left forward inside.",
    instruction: "The left forward carries inside to draw the defender. Send the left back around the outside when the lane opens. The right forward checks toward the cutback while the right back covers.",
    source: [fifa + "block-2/creating-chances-in-the-final-third.php", "Creating chances in the final third"],
    opponentStart: [keeper, [220, 165], [319, 218], [423, 148], [485, 213], [481, 272]],
    moves: {
      1: [[900, [155, 115]], [2400, [330, 76]], [4050, [522, 89]]],
      3: [[1450, [280, 199]], [3500, [321, 179]]],
      4: [[1600, [400, 112]], [2600, [436, 153]]],
      5: [[3100, [400, 286]], [4750, [518, 232]]],
    },
    defence: { 0: [[3600, keeper], [4700, [593, 172]]], 3: [[1550, [423, 148]], [2800, [460, 169]]] },
    ball: [
      [0, ballAt([155, 115]), "Find the left forward"],
      [700, ballAt([155, 115])], [1600, ballAt([400, 112]), "Carry inside and draw the defender"],
      [2600, ballAt([436, 153]), "Release the overlapping left back"],
      [4050, ballAt([522, 89]), "Cut the ball back"],
      [4750, ballAt([518, 232]), "Finish first time"],
      [5400, [620, 215], "Goal!"],
    ],
  },
  {
    ...sixAsidePlay,
    id: "switch-far-side",
    title: "Switch to the far side",
    cue: "A narrow block leaves the far forward free.",
    instruction: "Show on the crowded right, then set the ball back to the midfielder. Switch diagonally to the left forward. The right forward attacks the far post while both backs hold behind the ball.",
    source: [
      "https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/switch-of-play.php",
      "Switch of play",
    ],
    opponentStart: [keeper, [223, 256], [314, 272], [430, 248], [496, 235], [472, 295]],
    moves: {
      4: [[2600, [400, 112]], [3100, [446, 110]], [4000, [530, 107]]],
      5: [[2260, [400, 286]], [4800, [550, 249]]],
    },
    defence: {
      0: [[3350, keeper], [4550, [591, 161]]],
      3: [[1600, [417, 272]], [4350, [479, 189]]],
      4: [[2600, [496, 235]], [4600, [490, 142]]],
    },
    ball: [
      [0, ballAt([155, 283]), "Show on the crowded right"],
      [400, ballAt([155, 283])], [1400, ballAt([400, 286]), "Set back to the midfielder"],
      [2260, ballAt([280, 199]), "Switch diagonally to the left"],
      [3100, ballAt([446, 110]), "Attack the space out wide"],
      [4000, ballAt([530, 107]), "Cross low to the far post"],
      [4800, ballAt([550, 249]), "Finish from the far side"],
      [5400, [620, 218], "Goal!"],
    ],
  },
  {
    ...sixAsidePlay,
    id: "counter-after-regain",
    title: "Counter after winning the ball",
    cue: "The midfielder intercepts while the opposition is spread out.",
    instruction: "The midfielder intercepts and releases the left forward early. The right forward runs on a separate line and collects the diagonal pass. The backs stay behind the ball to cover a turnover.",
    source: [
      "https://www.fifatrainingcentre.com/en/practice/talent-coach-programme/transition-to-attacking/15-1-6v6-plus-2-team-game-transitioning-through-the-wings.php",
      "Transitioning through the wings",
    ],
    opponentStart: [keeper, [135, 145], [192, 244], [328, 254], [405, 204], [455, 268]],
    moves: {
      4: [[1150, [400, 112]], [1850, [437, 117]], [3250, [511, 128]]],
      5: [[1600, [400, 286]], [4250, [537, 241]]],
    },
    defence: { 0: [[3050, keeper], [4300, [580, 164]]], 4: [[1150, [405, 204]], [3120, [468, 153]]] },
    ball: [
      [0, ballAt([328, 254]), "Read the opponent’s pass"],
      [400, ballAt([328, 254])], [1100, ballAt([280, 199]), "Intercept and release the left forward"],
      [1850, ballAt([437, 117]), "Carry before the defence recovers"],
      [3250, ballAt([511, 128]), "Play across to the right forward"],
      [4250, ballAt([537, 241]), "Finish across the keeper"],
      [4900, [620, 211], "Goal!"],
    ],
  },
];

const elevenAsidePlay = {
  id: "switch-overlap-cutback",
  format: { size: 11, shape: "4–2–3–1" },
  title: "Switch, overlap and cut back",
  cue: "The defence crowds your left and leaves your right winger free.",
  instruction: "Use the two holding midfielders to move the ball away from pressure. The right winger moves inside after receiving and the right back overlaps. The striker runs toward the near post while the attacking midfielder arrives behind them for the cutback. The left back and centre-backs stay behind the ball.",
  source: [
    "https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/switch-of-play.php",
    "Switch of play",
  ],
  players: [
    { number: 1, role: "Goalkeeper", start: [65, 199] },
    { number: 3, role: "Left back", start: [145, 87] },
    { number: 4, role: "Left centre-back", start: [145, 154] },
    { number: 5, role: "Right centre-back", start: [145, 237] },
    { number: 2, role: "Right back", start: [145, 308] },
    { number: 6, role: "Left holding midfielder", start: [254, 146] },
    { number: 8, role: "Right holding midfielder", start: [254, 241] },
    { number: 11, role: "Left winger", start: [367, 93] },
    { number: 10, role: "Attacking midfielder", start: [367, 195] },
    { number: 7, role: "Right winger", start: [367, 288] },
    { number: 9, role: "Striker", start: [467, 195] },
  ],
  opponentStart: [
    keeper, [516, 106], [520, 150], [517, 202], [510, 245],
    [436, 105], [433, 152], [426, 233], [332, 129], [327, 200], [220, 179],
  ],
  moves: {
    4: [[2000, [145, 308]], [4300, [375, 322]], [5900, [550, 312]]],
    8: [[3650, [367, 195]], [6900, [519, 210]]],
    9: [[3300, [367, 288]], [4350, [429, 259]]],
    10: [[3400, [467, 195]], [6050, [567, 263]]],
  },
  defence: {
    0: [[4700, keeper], [6400, [583, 237]], [7500, [598, 240]]],
    3: [[3700, [517, 202]], [6050, [549, 241]]],
    4: [[3100, [510, 245]], [4900, [475, 268]]],
    7: [[2530, [426, 233]], [5000, [405, 234]]],
    8: [[1300, [310, 111]], [2750, [285, 133]]],
  },
  ball: [
    [0, ballAt([367, 93]), "Draw pressure on the left"],
    [550, ballAt([367, 93])], [1450, ballAt([254, 146]), "Recycle through the holding midfielders"],
    [2350, ballAt([254, 241]), "Switch to the right winger"],
    [3300, ballAt([367, 288]), "Winger carries inside"],
    [4350, ballAt([429, 259]), "Release the overlapping right back"],
    [5900, ballAt([550, 312]), "Cut back behind the striker"],
    [6900, ballAt([519, 210]), "The midfielder finishes"],
    [7500, [620, 183], "Goal!"],
  ],
};

export const elevenAsidePlays = [
  elevenAsidePlay,
  {
    ...elevenAsidePlay,
    id: "build-through-the-press",
    title: "Build through the press",
    cue: "A forward presses the keeper and a midfielder steps toward the centre-back.",
    instruction: "The left holding midfielder drops to receive from the centre-back and sets the ball across to the right holding midfielder. Play forward once the attacking midfielder is free beyond the press. The striker times their run off the last defender.",
    source: [
      "https://www.fifatrainingcentre.com/en/practice/elite-sessions/in-possession/gabriele-playing-out-from-the-back.php",
      "Playing out from the back",
    ],
    opponentStart: [
      keeper, [510, 104], [502, 148], [503, 208], [499, 264],
      [333, 112], [316, 152], [317, 253], [208, 114], [197, 205], [130, 191],
    ],
    moves: {
      5: [[650, [254, 146]], [1950, [221, 142]]],
      8: [[2550, [367, 195]], [3950, [405, 177]]],
      10: [[3900, [467, 195]], [5300, [551, 167]]],
    },
    defence: {
      0: [[4400, keeper], [5850, [590, 174]]],
      3: [[3850, [503, 208]], [5200, [523, 221]]],
      9: [[900, [197, 205]], [2050, [165, 183]]],
      10: [[950, [95, 213]]],
    },
    ball: [
      [0, ballAt([65, 199]), "Invite the first presser"],
      [480, ballAt([65, 199])], [1250, ballAt([145, 154]), "Find the dropping midfielder"],
      [1950, ballAt([221, 142]), "Set it across to the other holding midfielder"],
      [2750, ballAt([254, 241]), "Play beyond the press"],
      [3950, ballAt([405, 177]), "Release the striker behind the line"],
      [5300, ballAt([551, 167]), "Finish across goal"],
      [5950, [620, 216], "Goal!"],
    ],
  },
  {
    ...elevenAsidePlay,
    id: "third-player-run",
    title: "Find the third-player run",
    cue: "A centre-back follows the striker as they drop toward the ball.",
    instruction: "Play into the striker’s feet. The striker lays it off to the attacking midfielder, who can face goal. The left winger waits for the defender to step before running diagonally into the channel.",
    source: [
      "https://www.fifatrainingcentre.com/en/game/game-analysis/in-possession/third-player-combinations.php",
      "Third-player combinations",
    ],
    opponentStart: [
      keeper, [506, 102], [493, 156], [509, 223], [507, 272],
      [438, 112], [390, 149], [419, 240], [331, 109], [320, 213], [218, 199],
    ],
    moves: {
      7: [[1750, [367, 93]], [3350, [504, 119]], [4300, [551, 133]]],
      8: [[900, [367, 195]], [2250, [407, 175]]],
      10: [[450, [467, 195]], [1500, [438, 186]]],
    },
    defence: {
      0: [[3200, keeper], [4600, [590, 160]]],
      2: [[450, [493, 156]], [1800, [460, 174]]],
      5: [[1800, [438, 112]], [3250, [466, 102]]],
    },
    ball: [
      [0, ballAt([254, 146]), "Play into the dropping striker"],
      [460, ballAt([254, 146])], [1500, ballAt([438, 186]), "Lay it off to the attacking midfielder"],
      [2250, ballAt([407, 175]), "Find the winger’s diagonal run"],
      [3350, ballAt([504, 119]), "Take the ball into shooting range"],
      [4300, ballAt([551, 133]), "Finish across the keeper"],
      [5000, [620, 216], "Goal!"],
    ],
  },
  {
    ...elevenAsidePlay,
    id: "counter-through-the-wing",
    title: "Counter through the wing",
    cue: "Your holding midfielder intercepts while the opposition’s wide defender is high.",
    instruction: "Release the right winger early into the space behind the advanced defender. The striker stays behind the ball until the winger can square it. The other holding midfielder stays central to cover another turnover.",
    source: [
      "https://www.fifatrainingcentre.com/en/practice/elite-sessions/transition-to-attacking/opening-space-on-the-counter-attack.php",
      "Opening space on the counter-attack",
    ],
    opponentStart: [
      keeper, [485, 96], [494, 163], [488, 246], [298, 302],
      [372, 126], [327, 202], [310, 250], [220, 111], [175, 199], [203, 266],
    ],
    moves: {
      9: [[900, [367, 288]], [2200, [485, 305]], [3550, [557, 297]]],
      10: [[1900, [467, 195]], [4350, [525, 218]]],
    },
    defence: {
      0: [[2850, keeper], [4200, [586, 246]]],
      3: [[1100, [488, 246]], [3500, [510, 273]]],
      4: [[1000, [298, 302]], [3500, [451, 302]]],
    },
    ball: [
      [0, ballAt([327, 202]), "Read the opponent’s pass"],
      [380, ballAt([327, 202])], [930, ballAt([254, 241]), "Intercept and release the right winger"],
      [2200, ballAt([485, 305]), "Carry into the space behind"],
      [3550, ballAt([557, 297]), "Square to the arriving striker"],
      [4350, ballAt([525, 218]), "Finish first time"],
      [5000, [620, 181], "Goal!"],
    ],
  },
];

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
