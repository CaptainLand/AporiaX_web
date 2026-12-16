import { meshGradientFragmentShader, getShaderColorFromString } from "@paper-design/shaders";
import { mountWelcomeShader } from "./paper-loop.js";

const sizing = {
  u_fit: 2,
  u_scale: 1.05,
  u_rotation: 0,
  u_offsetX: 0,
  u_offsetY: 0,
  u_originX: 0.5,
  u_originY: 0.5,
  u_worldWidth: 0,
  u_worldHeight: 0,
};

export function mountMeshFlow(host, hooks) {
  const color = getShaderColorFromString;
  const colors = ["#e0c4ff", "#ffcfd6", "#b3c4ff", "#f4e6ff", "#c2dcff"].map(color);
  return mountWelcomeShader(host, {
    fragmentShader: meshGradientFragmentShader,
    maxPixels: 420_000,
    timeScale: 0.07,
    uniforms: {
      u_colors: colors,
      u_colorsCount: colors.length,
      u_distortion: 0.62,
      u_swirl: 0.28,
      u_grainMixer: 0.06,
      u_grainOverlay: 0.1,
      ...sizing,
    },
    ...hooks,
  });
}
