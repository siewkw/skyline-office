// Coordinates stay in paper space even on high-density touch screens.
export function bindSignature(sheet) {
  const pad = sheet.querySelector(".sig-pad"),
    ctx = pad.getContext("2d");
  const confirm = sheet.querySelector('[data-action="confirm"]'),
    hold = sheet.querySelector(".hold");
  ctx.scale(2, 2);
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.strokeStyle = "#163657";
  ctx.lineWidth = 2.3;
  const clear = () => {
    ctx.clearRect(0, 0, 320, 108);
    confirm.disabled = true;
  };
  let pointer, last, frame;
  function point(e) {
    const box = pad.getBoundingClientRect();
    return [
      ((e.clientX - box.left) * 320) / box.width,
      ((e.clientY - box.top) * 108) / box.height,
    ];
  }
  pad.onpointerdown = (e) => {
    if (pointer != null || frame) return;
    pointer = e.pointerId;
    pad.setPointerCapture(pointer);
    last = point(e);
    ctx.beginPath();
    ctx.moveTo(...last);
  };
  pad.onpointermove = (e) => {
    if (e.pointerId !== pointer) return;
    const [x, y] = point(e);
    if (Math.hypot(x - last[0], y - last[1]) < 1) return;
    ctx.quadraticCurveTo(...last, (last[0] + x) / 2, (last[1] + y) / 2);
    ctx.stroke();
    last = [x, y];
    confirm.disabled = false;
  };
  pad.onlostpointercapture = () => {
    pointer = null;
  };
  const ink = new Path2D(
    "M38 81 Q65 76 96 20 Q103 13 98 29 L83 80 M55 62 Q81 51 121 50 M128 56 C111 41 97 82 115 73 C135 62 150 12 142 20 S115 95 144 66 Q159 45 151 51 L144 74 Q160 45 168 56 Q173 59 179 51 Q156 91 193 62 C209 39 188 47 184 66 S196 77 210 51 Q192 94 229 52 L218 75 Q248 34 240 61 T286 52 M180 39 l3 -4 M84 92 Q184 77 259 83",
  );
  function start() {
    if (frame || pointer != null) return;
    clear();
    const startTime = performance.now();
    function draw(now) {
      if (!pad.isConnected) return;
      const progress = Math.min(1, (now - startTime) / 450);
      hold.style.setProperty("--fill", progress * 100 + "%");
      clear();
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 320 * progress, 108);
      ctx.clip();
      ctx.stroke(ink);
      ctx.restore();
      if (progress < 1) frame = requestAnimationFrame(draw);
      else {
        frame = null;
        confirm.disabled = false;
      }
    }
    frame = requestAnimationFrame(draw);
  }
  function stop() {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = null;
      clear();
    }
    hold.style.removeProperty("--fill");
  }
  hold.onpointerdown = (e) => {
    hold.setPointerCapture(e.pointerId);
    start();
  };
  hold.onlostpointercapture = hold.onblur = stop;
  hold.onkeydown = (e) => {
    if ([" ", "Enter"].includes(e.key)) {
      e.preventDefault();
      if (!e.repeat) start();
    }
  };
  hold.onkeyup = stop;
  sheet.querySelector(".erase").onclick = () => {
    stop();
    clear();
  };
}
