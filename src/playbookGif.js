import { applyPalette, GIFEncoder, quantize } from "gifenc";
import { drawPlay, height, width } from "./playbookPitch.js";
import { playDuration } from "./playbookPlays.js";

export async function makePlayGif(play, lineup) {
  const duration = playDuration(play);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas unavailable");

  const gif = GIFEncoder();
  // Render offscreen, sampling the same play the viewer sees at 10 FPS.
  for (let time = 0; time <= duration; time += 100) {
    if (time % 400 === 0) await new Promise(resolve => setTimeout(resolve, 0));
    drawPlay(context, play, time, lineup);
    const { data } = context.getImageData(0, 0, width, height);
    const palette = quantize(data, 256);
    const index = applyPalette(data, palette);
    gif.writeFrame(index, width, height, {
      palette,
      delay: time === duration ? 1000 : time === 0 ? 500 : 100,
    });
  }
  gif.finish();
  return new Blob([gif.bytes()], { type: "image/gif" });
}
