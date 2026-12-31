const canvas = document.querySelector("canvas");
const pen = canvas?.getContext("2d");
const slider = document.querySelector("#phase");
const readout = document.querySelector("output");
if (canvas && pen && slider instanceof HTMLInputElement && readout) {
  let pending = false;
  const draw = () => {
    pending = false;
    const phase = (Number(slider.value) * Math.PI) / 180;
    readout.value = slider.value.padStart(3, "0") + "°";
    pen.setTransform(2, 0, 0, 2, 540, 450);
    pen.clearRect(-270, -225, 540, 450);
    pen.rotate(-0.44);
    pen.strokeStyle = "#2445d9";
    pen.lineWidth = 1.05;
    // Each elliptical section turns as it travels around the loop.
    for (let i = 0; i < 156; i++) {
      const t = (2 * Math.PI * i) / 156;
      const twist = 1.5 * t + phase;
      pen.beginPath();
      pen.ellipse(
        155 * Math.cos(t),
        101 * Math.sin(t) + 29 * Math.sin(2 * t + phase),
        82 + 12 * Math.cos(3 * t),
        29 + 13 * Math.sin(3 * t),
        twist,
        0,
        2 * Math.PI,
      );
      pen.stroke();
    }
  };
  canvas.closest("figure")?.removeAttribute("hidden");
  // Coalesce rapid pointer events without running an idle animation loop.
  slider.addEventListener("input", () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(draw);
  });
  draw();
}
