(() => {
  const views = {
    all: [50, 50, 1, "沿着红色折带，可以看见漆面在转角处连续翻向银色背面。"],
    lacquer: [42, 26, 2.5, "斜光在漆面上留下窄窄的亮带。沿着亮带向左看，朱红色逐渐变暗。"],
    grain: [61, 32, 3.1, "漆面下方露出银色背面。顺着折带的方向，可以看到细密、平行的拉丝纹理。"],
    seam: [56, 85, 2.8, "折带在底部收住，漆面的暗边和底座上沿形成一道很细的接缝。"]
  };
  const windowEl = document.querySelector("#viewport");
  const image = document.querySelector("#crop-image");
  const zoom = document.querySelector("#zoom");
  const buttons = Array.from(document.querySelectorAll("[data-view]"));
  let selected = views.all;

  function setCrop() {
    const factor = Number(zoom.value);
    // With a 4:3 viewport and source, the unit rectangle is shared at every size.
    const offset = focus => Math.min(0, Math.max(100 - factor * 100, 50 - focus * factor));
    image.style.transform = 'translate(' + offset(selected[0]) + '%, ' + offset(selected[1]) + '%) scale(' + factor + ')';
    document.querySelector("#zoom-text").value = factor.toFixed(1) + "×";
    const locator = document.querySelector("#locator-dot");
    locator.style.left = ((50 - offset(selected[0])) / factor) + "%";
    locator.style.top = ((50 - offset(selected[1])) / factor) + "%";
    windowEl.classList.toggle("is-detail", factor > 1);
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      selected = views[button.dataset.view];
      for (const option of buttons) option.setAttribute("aria-pressed", String(button === option));
      zoom.value = selected[2];
      document.querySelector("#view-note").textContent = selected[3];
      setCrop();
    });
  }
  zoom.addEventListener("input", setCrop);
  setCrop();
})();
