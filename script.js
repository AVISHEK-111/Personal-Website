// Draws the simulated wrist signal in the research section.
// Breathing changes a pulse signal in three ways, and all three are modelled here:
// the baseline drifts, beats get taller or shorter, and the gaps between beats vary.
(function () {
  const SECONDS = 30, STEPS = 1500, HEART_RATE = 70;
  const pulse = document.getElementById("pulse");
  const breath = document.getElementById("breath");
  const slider = document.getElementById("rate");
  const output = document.getElementById("rate-out");
  if (!pulse || !breath || !slider) return;

  // One heartbeat, for phase 0 to 1: a sharp main wave and a smaller second one.
  const beat = p =>
    Math.exp(-Math.pow((p - 0.22) / 0.09, 2)) +
    0.38 * Math.exp(-Math.pow((p - 0.52) / 0.13, 2));

  function draw() {
    const rate = Number(slider.value);
    let a = "", b = "", phase = 0;
    for (let i = 0; i <= STEPS; i++) {
      const t = (i / STEPS) * SECONDS;
      const x = ((i / STEPS) * 1000).toFixed(1);
      const wave = Math.sin((2 * Math.PI * rate * t) / 60);
      phase += (HEART_RATE / 60) * (1 + 0.1 * wave) * (SECONDS / STEPS);
      const value = beat(phase % 1) * (1 - 0.28 * wave) + 0.32 * wave;
      const cmd = i ? "L" : "M";
      a += cmd + x + " " + (140 - value * 105).toFixed(1);
      b += cmd + x + " " + (55 - wave * 45).toFixed(1);
    }
    pulse.setAttribute("d", a);
    breath.setAttribute("d", b);
    output.textContent = rate + " breaths a minute";
  }

  slider.addEventListener("input", draw);
  draw();
})();
