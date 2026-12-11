(() => {
  const $ = selector => document.querySelector(selector);
  const panels = [...document.querySelectorAll(".sheet")];
  const choices = [...document.querySelectorAll("[data-mode]")];
  const slider = $("#position");
  const play = $("#play-motion");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const modes = {
    fan: ["展开 / Fan", "三张色样绕同一枚轴钉错开，在展开尽头轻轻回弹。"],
    fold: ["翻折 / Fold", "上层色样沿着折线掀起，依次显露底下的银灰与墨色。"],
    stamp: ["落印 / Press", "朱红色样从上方落下，触底时短暂压扁，再恢复厚度。"]
  };
  let mode = "fan";
  let progress = 0;
  let request = 0;
  const duration = 1550;
  function draw(value) {
    progress = Math.max(0, Math.min(1, value));
    const pct = Math.round(progress * 100);
    slider.value = pct;
    $("#position-label").textContent = pct + "%";
    $("#sample-frame").textContent = String(pct).padStart(3, "0") + "%";
    const spring = 1 - Math.exp(-5 * progress) * Math.cos(7 * progress);
    panels.forEach((panel, index) => {
      const layer = index - 1;
      const lift = Math.max(0, 1 - progress / .62);
      const impact = progress < .62 ? 0 : Math.sin((progress - .62) * 22) * Math.exp(-9 * (progress - .62));
      let transform;
      if (mode === "fan") {
        transform = 'translate(' + layer*(4 + 12*spring) + '%,' + layer*(3 - 4*spring) + '%) rotate(' + layer*(3 + 18*spring) + 'deg)';
      } else if (mode === "fold") {
        transform = 'translate(' + layer*5 + '%,' + layer*4 + '%) rotateY(' + (-index*47*spring) + 'deg) rotate(' + layer*3 + 'deg)';
      } else {
        transform = 'translate(' + layer*4 + '%,' + (layer*4 - index*15*lift) + '%) scale(' + (1 + index*.07*impact) + ',' + (1 - index*.1*impact) + ')';
      }
      panel.style.transform = transform;
    });
  }
  function stop() {
    cancelAnimationFrame(request);
    request = 0;
    play.textContent = reduce.matches ? (progress >= 1 ? "查看起始帧" : "查看结束帧") : (progress >= 1 ? "重播动作" : progress > 0 ? "继续播放" : "播放动作");
  }
  function start() {
    if (request) { stop(); return; }
    if (reduce.matches) { draw(progress >= 1 ? 0 : 1); stop(); return; }
    if (progress >= 1) draw(0);
    const begin = performance.now() - progress * duration;
    play.textContent = "暂停播放";
    function frame(now) {
      draw((now - begin) / duration);
      if (progress < 1) request = requestAnimationFrame(frame);
      else stop();
    }
    request = requestAnimationFrame(frame);
  }
  function select(next, preview) {
    mode = next;
    choices.forEach(button => button.setAttribute("aria-pressed", button.dataset.mode === next));
    $("#sample-name").textContent = modes[next][0];
    $("#movement-note").textContent = modes[next][1];
    draw(0); stop();
    if (preview && !reduce.matches) start();
  }
  choices.forEach(button => button.addEventListener("click", () => select(button.dataset.mode, true)));
  play.addEventListener("click", start);
  slider.addEventListener("input", () => { draw(Number(slider.value) / 100); stop(); });
  reduce.addEventListener("change", stop);
  window.addEventListener("pagehide", stop);
  select("fan", false);
})();
