// "See it in action" on the homepage: tabs that move on by themselves, pause, and the full launch video.
document.querySelectorAll(".explore").forEach((section) => {
  const find = (selector) => section.querySelector(selector);
  const findAll = (selector) => [...section.querySelectorAll(selector)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tabs = findAll(".explore-tabs button");
  const panels = findAll(".explore-panel");
  const dots = findAll(".explore-dots button");
  const pause = find(".explore-pause");
  const demos = panels.map((panel) => panel.querySelector(".demo").demo);
  let current = 0;
  let paused = false;
  let visible = false;

  const update = () => {
    section.classList.toggle("is-paused", paused);
    pause.setAttribute("aria-label", paused ? "Play" : "Pause");
    demos.forEach((demo, i) => demo.setPlaying(i === current && visible && !paused));
  };

  const show = (index) => {
    current = (index + tabs.length) % tabs.length;
    panels.forEach((p, i) => p.classList.toggle("is-off", i !== current));
    tabs.forEach((t, i) => {
      t.setAttribute("aria-selected", String(i === current));
      t.tabIndex = i === current ? 0 : -1;
    });
    dots.forEach((d, i) => {
      d.classList.toggle("on", i === current);
      d.style.setProperty("--progress", still && i === current ? "100%" : "0%");
    });
    if (!still) demos[current].reset();
    // On phones the tabs scroll sideways: bring the current one to the middle.
    const tab = tabs[current];
    const row = tab.parentNode;
    row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: "smooth" });
    update();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => show(i));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      show(i + step);
      tabs[current].focus();
    });
  });
  dots.forEach((dot, i) => dot.addEventListener("click", () => show(i)));
  demos.forEach((demo, i) => {
    demo.onProgress = (p) => dots[i].style.setProperty("--progress", `${p * 100}%`);
    demo.onEnd = () => {
      show(i + 1);
      return true;
    };
  });
  pause.hidden = still;
  pause.addEventListener("click", () => {
    paused = !paused;
    update();
  });

  new IntersectionObserver(
    (entries) => {
      visible = entries.at(-1).isIntersecting;
      update();
    },
    { threshold: 0.2 },
  ).observe(find(".explore-panels"));

  // The button is a normal YouTube link. Here it opens the video on the page instead;
  // nothing is loaded from YouTube before the click.
  const open = find(".explore-video");
  const dialog = find(".video-dialog");
  const frame = dialog.querySelector("div");
  open.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !dialog.showModal) return;
    e.preventDefault();
    const player = document.createElement("iframe");
    player.src = `https://www.youtube-nocookie.com/embed/${open.dataset.video}?autoplay=1&rel=0&playsinline=1`;
    player.title = "Hubnex AI launch video";
    player.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    frame.replaceChildren(player);
    dialog.showModal();
    visible = false;
    update();
  });
  dialog.addEventListener("close", () => {
    frame.replaceChildren();
    visible = true;
    update();
  });
  dialog.querySelector("button").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());

  show(0);
});
