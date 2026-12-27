export const cozy = { chill: false };
export function gentle(n, key) {
  if (!cozy.chill || !(n < 0)) return n;
  return Math.max(key === "budget" ? -3000 : -2, Math.floor(n / 2));
}

export const photo = {
  active: false,
  enter() {
    this.active = true;
    document.body.classList.add("photo");
  },
  exit() {
    this.active = false;
    document.body.classList.remove("photo");
  },
  capture(renderCanvas) {
    if (!this.active) return;
    try {
      // Read before WebGL discards the freshly rendered framebuffer.
      const canvas = renderCanvas();
      const link = document.createElement("a");
      link.download = "Skyline-HQ.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } finally {
      this.exit();
    }
  },
};
