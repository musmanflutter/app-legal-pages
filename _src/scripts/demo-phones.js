// Plays the animated phones (components/demo-phone.mjs). A scene is a list of [time, action] steps: actions add or
// remove classes, and the CSS transitions do the movement. A phone plays only while it is on screen.
// With "reduce motion" turned on, it shows the finished last frame instead.
(() => {
  const phones = [...document.querySelectorAll(".demo[data-scene]")];
  if (!phones.length) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Each scene adds its steps to the player "p" and returns its length in seconds.
  const SCENES = {
    picker(p) {
      let t = 0.7;
      for (let i = 0; i < 7; i++, t += 1.45) p.family(t, i);
      p.family(t, 1);
      p.at(t + 1.5, () => p.radio(1));
      return t + 3;
    },
    models(p) {
      p.tap(1, ".pill");
      p.at(1.35, () => p.add("open"));
      p.family(2.3, 0);
      p.family(3.6, 2);
      p.family(4.9, 1);
      p.tap(6.2, '[data-auto="1"]');
      p.at(6.5, () => p.radio(1));
      p.at(7.1, () => p.remove("open"));
      p.at(7.3, () => p.add("switched"));
      p.type(8, 9.2);
      p.tap(9.4, ".send");
      p.at(9.7, () => {
        p.remove("typing");
        p.add("sent", "busy");
        p.scrollTo(".f2");
      });
      p.at(10.4, () => p.add("ans"));
      p.words(10.5, 12.4);
      p.at(12.5, () => p.finish());
      return 15;
    },
    figure(p) {
      p.tap(1, ".t-action-figure");
      p.at(1.35, () => p.add("pick"));
      p.tap(3.1, ".send");
      p.at(3.45, () => p.add("sent", "busy"));
      p.at(5, () => p.add("half"));
      p.at(6.6, () => p.finish());
      return 10;
    },
    search(p) {
      p.type(0.6, 2.4);
      p.tap(2.6, ".send");
      p.at(2.9, () => {
        p.remove("typing");
        p.add("sent", "busy");
      });
      p.at(3.4, () => p.add("look"));
      p.at(5.2, () => {
        p.remove("look");
        p.add("ans");
      });
      p.words(5.2, 8.2);
      p.at(8.4, () => p.finish());
      return 12;
    },
    keep(p) {
      p.tap(0.9, ".m1");
      p.at(1.2, () => p.add("hold"));
      p.tap(2.3, ".kp");
      p.at(2.5, () => p.add("press"));
      p.at(2.9, () => {
        p.remove("hold", "press");
        p.add("kept");
      });
      p.tap(3.8, ".keep-btn");
      p.at(4.1, () => p.add("open"));
      p.at(6.6, () => p.remove("open"));
      p.type(7.2, 8.6);
      p.tap(8.8, ".send");
      p.at(9.1, () => {
        p.remove("typing");
        p.add("sent", "busy");
      });
      p.at(9.7, () => p.add("ans"));
      p.words(9.8, 11);
      p.at(11.1, () => p.finish());
      return 13;
    },
  };

  // Puts every word of an answer in its own <span class="w">, so the words can appear one by one.
  function splitWords(node) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.ELEMENT_NODE) return splitWords(child);
      if (child.nodeType !== Node.TEXT_NODE) return;
      const parts = child.textContent.split(/(\s+)/).filter(Boolean);
      child.replaceWith(
        ...parts.map((part) => {
          if (/^\s+$/.test(part)) return part;
          const word = document.createElement("span");
          word.className = "w";
          word.textContent = part;
          return word;
        }),
      );
    });
  }

  class Player {
    constructor(el) {
      this.el = el;
      this.startClass = el.className;
      this.steps = [];
      this.playing = false;
      this.onProgress = null; // called with 0 to 1 while playing
      this.onEnd = null; // return true to stop the scene from starting again

      const typed = this.find(".typ");
      if (typed) {
        this.typedText = typed.textContent;
        this.typed = document.createElement("span");
        typed.replaceChildren(this.typed);
      }
      el.querySelectorAll("[data-words]").forEach(splitWords);
      this.length = SCENES[el.dataset.scene](this);
      this.steps.sort((a, b) => a[0] - b[0]);
      this.reset();
    }

    find(selector) {
      return this.el.querySelector(selector);
    }
    findAll(selector) {
      return [...this.el.querySelectorAll(selector)];
    }
    at(time, action) {
      this.steps.push([time, action]);
    }
    add(...names) {
      this.el.classList.add(...names);
    }
    remove(...names) {
      this.el.classList.remove(...names);
    }
    finish() {
      this.remove("busy");
      this.add("done");
    }

    // Shows a finger tap on an element.
    tap(time, selector) {
      this.at(time, () => {
        const dot = this.find(".tap");
        const screen = this.find(".scr").getBoundingClientRect();
        const target = this.find(selector).getBoundingClientRect();
        dot.style.left = `${target.left + Math.min(target.width / 2, screen.width * 0.4) - screen.left}px`;
        dot.style.top = `${target.top + target.height / 2 - screen.top}px`;
        dot.classList.remove("go");
        void dot.offsetWidth; // restarts the tap animation
        dot.classList.add("go");
      });
    }

    // Model sheet: scroll to a family's button, tap it, show its models.
    family(time, i) {
      this.at(time, () => {
        const strip = this.find(".strip");
        const chip = this.find(`[data-chip="${i}"]`);
        const width = strip.parentNode.clientWidth;
        const x = Math.min(chip.offsetLeft - strip.offsetLeft - width * 0.32, strip.scrollWidth - width * 0.91);
        strip.style.transform = `translateX(${-Math.max(0, x)}px)`;
      });
      this.tap(time + 0.4, `[data-chip="${i}"]`);
      this.at(time + 0.62, () => this.showFamily(i));
    }
    showFamily(i) {
      this.findAll("[data-chip]").forEach((c) => c.classList.toggle("on", Number(c.dataset.chip) === i));
      this.findAll("[data-list]").forEach((l) => l.classList.toggle("on", Number(l.dataset.list) === i));
    }
    // Selects "Auto (family i)", or Auto-Detect for -1.
    radio(i) {
      this.find(".auto .rad").classList.toggle("on", i < 0);
      this.findAll("[data-auto]").forEach((row) =>
        row.querySelector(".rad").classList.toggle("on", Number(row.dataset.auto) === i),
      );
    }

    type(from, to) {
      this.at(from, () => this.add("typing"));
      const count = 30;
      for (let k = 1; k <= count; k++) {
        this.at(from + ((to - from) * k) / count, () => {
          this.typed.textContent = this.typedText.slice(0, Math.ceil((this.typedText.length * k) / count));
          const box = this.typed.parentNode;
          box.classList.toggle("is-long", this.typed.offsetWidth > box.clientWidth);
        });
      }
    }
    words(from, to) {
      const words = this.findAll(".a2 .w");
      words.forEach((word, k) => this.at(from + ((to - from) * k) / words.length, () => word.classList.add("on")));
    }
    scrollTo(selector) {
      const el = this.find(selector);
      const list = this.find(".in");
      const hidden = el.offsetTop + el.offsetHeight - list.parentNode.clientHeight + 4;
      list.style.transform = `translateY(${-Math.max(0, hidden)}px)`;
    }

    reset() {
      this.time = 0;
      this.next = 0;
      this.el.className = this.startClass;
      this.findAll(".w.on").forEach((w) => w.classList.remove("on"));
      if (this.typed) this.typed.textContent = "";
      const list = this.find(".in");
      if (list) list.style.transform = "";
      if (this.find(".strip")) {
        this.find(".strip").style.transform = "";
        this.showFamily(0);
        this.radio(-1);
      }
    }
    showLastFrame() {
      this.steps.forEach(([, action]) => action());
    }
    setPlaying(on) {
      this.playing = on && !still;
      if (this.playing) startClock();
    }
    advance(seconds) {
      this.time += seconds;
      while (this.next < this.steps.length && this.steps[this.next][0] <= this.time) this.steps[this.next++][1]();
      this.onProgress?.(Math.min(1, this.time / this.length));
      if (this.time >= this.length && !this.onEnd?.()) this.reset();
    }
  }

  // One clock for all phones. It stops when none is playing.
  let last = 0;
  let frame = 0;
  function tick(now) {
    const seconds = Math.min(0.1, (now - last) / 1000);
    last = now;
    const playing = players.filter((p) => p.playing);
    playing.forEach((p) => p.advance(seconds));
    frame = playing.length ? requestAnimationFrame(tick) : 0;
  }
  function startClock() {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  const players = phones.map((el) => (el.demo = new Player(el)));
  if (still) {
    players.forEach((p) => p.showLastFrame());
    return;
  }

  // The phones inside the Explore section are started by explore.js.
  const observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.demo.setPlaying(e.isIntersecting)),
    { threshold: 0.2 },
  );
  phones.filter((el) => !el.closest(".explore")).forEach((el) => observer.observe(el));
})();
