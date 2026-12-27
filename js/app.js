/* Game loop, long-press drinking, and selection UI. */
(function () {
  const C = window.DrinkCatalog;
  const D = window.DrinkDraw;
  const A = window.DrinkAudio;

  const STORE = "slowly-sip-v1";
  const DRINK_SECONDS = 9.2;

  const state = {
    family: "bottle",
    shapeId: "cylinder",
    patternId: "dots",
    strawShapeId: "bent",
    strawPatternId: "candy",
    level: 1,
    drinking: false,
    flow: 0,
    finished: false,
    cups: 0,
    sound: true,
    sheet: false,
  };

  const els = {
    scene: document.getElementById("scene"),
    defs: document.getElementById("defs"),
    world: document.getElementById("world"),
    hint: document.getElementById("hint"),
    status: document.getElementById("status"),
    cups: document.getElementById("cups"),
    pick: document.getElementById("pick"),
    refill: document.getElementById("refill"),
    random: document.getElementById("random"),
    sound: document.getElementById("sound"),
    sheet: document.getElementById("sheet"),
    sheetClose: document.getElementById("sheet-close"),
    families: document.getElementById("families"),
    shapes: document.getElementById("shapes"),
    patterns: document.getElementById("patterns"),
    strawBlock: document.getElementById("straw-block"),
    strawShapes: document.getElementById("straw-shapes"),
    strawPatterns: document.getElementById("straw-patterns"),
    current: document.getElementById("current"),
  };

  let sceneInfo = null;
  let bubbles = [];
  let lastTs = 0;
  let bubbleTimer = 0;
  let emptyPlayed = false;
  let pointerId = null;

  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return;
      const saved = JSON.parse(raw);
      ["family", "shapeId", "patternId", "strawShapeId", "strawPatternId", "cups", "sound"].forEach((k) => {
        if (saved[k] !== undefined) state[k] = saved[k];
      });
    } catch (err) {
      /* ignore broken saves */
    }
    const shape = C.findShape(state.shapeId);
    state.family = shape.family;
    A.setEnabled(state.sound !== false);
  }

  function save() {
    localStorage.setItem(
      STORE,
      JSON.stringify({
        family: state.family,
        shapeId: state.shapeId,
        patternId: state.patternId,
        strawShapeId: state.strawShapeId,
        strawPatternId: state.strawPatternId,
        cups: state.cups,
        sound: state.sound,
      })
    );
  }

  function familyHint() {
    const fam = C.FAMILIES.find((f) => f.id === state.family);
    return fam ? fam.hint : "長按喝水";
  }

  function currentLabel() {
    const shape = C.findShape(state.shapeId);
    const pattern = C.findPattern(state.patternId);
    if (shape.family === "bottle") {
      const ss = C.findStrawShape(state.strawShapeId);
      const sp = C.findStrawPattern(state.strawPatternId);
      return `${shape.name} · ${pattern.name} · ${ss.name} · ${sp.name}`;
    }
    return `${shape.name} · ${pattern.name}`;
  }

  function rebuild() {
    sceneInfo = D.buildScene(state);
    els.defs.innerHTML = sceneInfo.defs;
    els.world.innerHTML = sceneInfo.world;
    els.current.textContent = currentLabel();
    els.hint.textContent = state.level <= 0 ? "喝完了，再倒一杯吧" : familyHint();
    updateChrome();
    paint(0);
  }

  function updateChrome() {
    els.cups.textContent = `已喝 ${state.cups} 杯`;
    els.sound.textContent = state.sound ? "聲音開" : "聲音關";
    els.sound.setAttribute("aria-pressed", state.sound ? "true" : "false");
    els.refill.hidden = state.level > 0.001;
    if (state.finished && state.level <= 0) {
      els.status.textContent = "空杯了，吸管咕嚕咕嚕";
      if (state.family === "baby") els.status.textContent = "奶瓶喝完了";
      if (state.family === "duckbill") els.status.textContent = "鴨嘴杯喝完了";
    } else if (state.drinking) {
      els.status.textContent = "咕嚕咕嚕…";
    } else if (state.level <= 0.001) {
      els.status.textContent = "喝完了，按再倒一杯";
    } else if (state.level < 1) {
      els.status.textContent = "放開就停，再長按繼續";
    } else {
      els.status.textContent = "按住容器，慢慢喝";
    }
  }

  function liquidPath(shape, level, t) {
    const top = shape.liquidTop;
    const bot = shape.liquidBottom;
    const y = bot - (bot - top) * level;
    const wobble = state.drinking ? Math.sin(t * 9) * 2.2 : Math.sin(t * 2.1) * 0.7;
    const left = 70;
    const right = 290;
    return {
      y,
      d: `M ${left} ${y + wobble} Q 180 ${y - wobble} ${right} ${y + wobble} L ${right} ${bot + 20} L ${left} ${bot + 20} Z`,
      surface: `M ${left} ${y + wobble} Q 180 ${y - 5 - wobble} ${right} ${y + wobble}`,
    };
  }

  function paint(t) {
    if (!sceneInfo) return;
    const shape = sceneInfo.shape;
    const liquid = document.getElementById("liquid");
    const surface = document.getElementById("surface");
    const bubbleG = document.getElementById("bubbles");
    if (!liquid || !surface) return;
    const lp = liquidPath(shape, state.level, t);
    liquid.setAttribute("d", state.level > 0.01 ? lp.d : "");
    surface.setAttribute("d", state.level > 0.01 ? lp.surface : "");
    surface.setAttribute("opacity", state.level > 0.01 ? "0.85" : "0");

    const flow = state.flow;
    const strawWater = document.getElementById("straw-water");
    const strawWaterIn = document.getElementById("straw-water-in");
    if (strawWater && sceneInfo.strawD) {
      const len = strawWater.getTotalLength ? strawWater.getTotalLength() : 280;
      const shown = Math.max(0, len * flow);
      const offset = shown - len;
      strawWater.setAttribute("opacity", flow > 0.02 ? "0.95" : "0");
      strawWater.setAttribute("stroke-dasharray", `${shown} ${len}`);
      strawWater.setAttribute("stroke-dashoffset", String(offset));
      if (strawWaterIn) {
        strawWaterIn.setAttribute("stroke-dasharray", `${shown} ${len}`);
        strawWaterIn.setAttribute("stroke-dashoffset", String(offset));
        strawWaterIn.setAttribute("opacity", flow > 0.02 ? "0.9" : "0");
      }
    }

    const nippleFlow = document.getElementById("nipple-flow");
    const nipple = document.getElementById("nipple");
    if (nippleFlow) nippleFlow.setAttribute("opacity", String(flow * 0.9));
    if (nipple) {
      const squash = 1 - flow * 0.08;
      const mx = shape.mouthX || shape.cx;
      nipple.setAttribute("transform", `translate(${mx} ${shape.mouthY}) scale(1 ${squash}) translate(${-mx} ${-shape.mouthY})`);
    }

    const spout = document.getElementById("spout-flow");
    const bill = document.getElementById("duckbill");
    if (spout) spout.setAttribute("opacity", String(flow * 0.95));
    if (bill) {
      const open = 1 + flow * 0.08;
      bill.setAttribute("transform", `translate(180 ${shape.mouthY - 20}) scale(${open} 1) translate(-180 ${-(shape.mouthY - 20)})`);
    }

    if (bubbleG) {
      bubbleG.innerHTML = bubbles
        .map((b) => `<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="#ffffff" opacity="${b.a.toFixed(2)}"/>`)
        .join("");
    }

    const vessel = document.getElementById("vessel");
    if (vessel) {
      const tilt = state.drinking ? -2.4 : 0;
      vessel.setAttribute("transform", `rotate(${tilt} 180 300)`);
    }
  }

  function spawnBubble() {
    const shape = sceneInfo.shape;
    const top = shape.liquidTop;
    const bot = shape.liquidBottom;
    const ySurf = bot - (bot - top) * state.level;
    bubbles.push({
      x: 150 + Math.random() * 60,
      y: ySurf + 16 + Math.random() * Math.max(10, bot - ySurf - 24),
      r: 1.6 + Math.random() * 2.8,
      v: 18 + Math.random() * 22,
      a: 0.7,
    });
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const t = ts / 1000;

    if (state.drinking && state.level > 0) {
      state.level = Math.max(0, state.level - dt / DRINK_SECONDS);
      state.flow = Math.min(1, state.flow + dt / 0.28);
      bubbleTimer += dt;
      if (bubbleTimer > 0.12) {
        bubbleTimer = 0;
        if (state.level > 0.02) spawnBubble();
        if (state.sound && Math.random() < 0.45) A.bubble();
      }
      if (state.level <= 0 && !emptyPlayed) {
        emptyPlayed = true;
        state.finished = true;
        state.cups += 1;
        save();
        if (state.sound) A.emptyFinish();
        els.hint.textContent = "喝完了，再倒一杯吧";
      }
    } else {
      state.flow = Math.max(0, state.flow - dt / 0.22);
      if (!state.drinking) A.stopSlurp();
    }

    if (state.drinking && state.level <= 0) {
      bubbleTimer += dt;
      if (bubbleTimer > 0.16) {
        bubbleTimer = 0;
        bubbles.push({
          x: 168 + Math.random() * 24,
          y: sceneInfo.shape.liquidBottom - 8,
          r: 2 + Math.random() * 3,
          v: 26,
          a: 0.65,
        });
      }
    }

    bubbles = bubbles
      .map((b) => ({ ...b, y: b.y - b.v * dt, a: b.a - dt * 0.35 }))
      .filter((b) => b.a > 0.05 && b.y > sceneInfo.shape.liquidTop - 10);

    paint(t);
    updateChrome();
    requestAnimationFrame(tick);
  }

  function startDrink(e) {
    if (state.sheet) return;
    if (e.target.closest("button, a, .sheet")) return;
    e.preventDefault();
    pointerId = e.pointerId;
    try {
      els.scene.setPointerCapture(e.pointerId);
    } catch (err) {
      /* ignore */
    }
    A.ensure();
    if (state.level <= 0) {
      state.drinking = true;
      if (state.sound) A.emptyFinish();
      return;
    }
    state.drinking = true;
    emptyPlayed = state.level <= 0;
    if (state.sound) A.startSlurp();
  }

  function stopDrink(e) {
    if (pointerId !== null && e && e.pointerId !== pointerId) return;
    pointerId = null;
    state.drinking = false;
    A.stopSlurp();
  }

  function refill() {
    state.level = 1;
    state.finished = false;
    emptyPlayed = false;
    bubbles = [];
    els.hint.textContent = familyHint();
    A.click();
  }

  function openSheet() {
    state.sheet = true;
    els.sheet.hidden = false;
    document.body.classList.add("sheet-open");
    renderSheet();
    A.click();
  }

  function closeSheet() {
    state.sheet = false;
    els.sheet.hidden = true;
    document.body.classList.remove("sheet-open");
  }

  function renderSheet() {
    els.families.innerHTML = C.FAMILIES.map(
      (f) => `<button type="button" class="chip ${state.family === f.id ? "on" : ""}" data-family="${f.id}">${f.name}</button>`
    ).join("");

    const pattern = C.findPattern(state.patternId);
    els.shapes.innerHTML = C.shapesFor(state.family)
      .map(
        (s) => `<button type="button" class="pick-card ${state.shapeId === s.id ? "on" : ""}" data-shape="${s.id}">
          ${D.thumbShape(s, pattern)}
          <span>${D.esc(s.name)}</span>
        </button>`
      )
      .join("");

    els.patterns.innerHTML = C.PATTERNS.map(
      (p) => `<button type="button" class="swatch ${state.patternId === p.id ? "on" : ""}" data-pattern="${p.id}" title="${D.esc(p.name)}">
        ${D.thumbPattern(p)}
        <span>${D.esc(p.name)}</span>
      </button>`
    ).join("");

    const showStraw = state.family === "bottle";
    els.strawBlock.hidden = !showStraw;
    if (showStraw) {
      const sp = C.findStrawPattern(state.strawPatternId);
      const shapePreview = { id: "preview", name: "預覽", kind: "solid", color: "#ef8b7a", accent: "#b85a4c" };
      els.strawShapes.innerHTML = C.STRAW_SHAPES.map(
        (s) => `<button type="button" class="pick-card slim ${state.strawShapeId === s.id ? "on" : ""}" data-straw-shape="${s.id}">
          ${D.thumbStraw(s, shapePreview)}
          <span>${D.esc(s.name)}</span>
        </button>`
      ).join("");
      const ss = C.findStrawShape(state.strawShapeId);
      els.strawPatterns.innerHTML = C.STRAW_PATTERNS.map(
        (p) => `<button type="button" class="swatch ${state.strawPatternId === p.id ? "on" : ""}" data-straw-pattern="${p.id}">
          ${D.thumbStraw(ss, p)}
          <span>${D.esc(p.name)}</span>
        </button>`
      ).join("");
    }
  }

  function chooseFamily(family) {
    state.family = family;
    const shapes = C.shapesFor(family);
    if (!shapes.some((s) => s.id === state.shapeId)) state.shapeId = shapes[0].id;
    save();
    rebuild();
    renderSheet();
  }

  function randomize() {
    const fam = C.FAMILIES[Math.floor(Math.random() * C.FAMILIES.length)].id;
    const shapes = C.shapesFor(fam);
    state.family = fam;
    state.shapeId = shapes[Math.floor(Math.random() * shapes.length)].id;
    state.patternId = C.PATTERNS[Math.floor(Math.random() * C.PATTERNS.length)].id;
    state.strawShapeId = C.STRAW_SHAPES[Math.floor(Math.random() * C.STRAW_SHAPES.length)].id;
    state.strawPatternId = C.STRAW_PATTERNS[Math.floor(Math.random() * C.STRAW_PATTERNS.length)].id;
    save();
    rebuild();
    if (state.sheet) renderSheet();
    A.click();
  }

  function bind() {
    els.scene.addEventListener("pointerdown", startDrink);
    window.addEventListener("pointerup", stopDrink);
    window.addEventListener("pointercancel", stopDrink);
    els.scene.addEventListener("contextmenu", (e) => e.preventDefault());

    els.pick.addEventListener("click", openSheet);
    els.sheetClose.addEventListener("click", closeSheet);
    els.sheet.addEventListener("click", (e) => {
      if (e.target === els.sheet) closeSheet();
    });
    els.refill.addEventListener("click", refill);
    els.random.addEventListener("click", randomize);
    els.sound.addEventListener("click", () => {
      state.sound = !state.sound;
      A.setEnabled(state.sound);
      if (state.sound) A.ensure();
      save();
      updateChrome();
    });

    els.sheet.addEventListener("click", (e) => {
      const fam = e.target.closest("[data-family]");
      const shape = e.target.closest("[data-shape]");
      const pattern = e.target.closest("[data-pattern]");
      const strawShape = e.target.closest("[data-straw-shape]");
      const strawPattern = e.target.closest("[data-straw-pattern]");
      if (fam) chooseFamily(fam.getAttribute("data-family"));
      if (shape) {
        state.shapeId = shape.getAttribute("data-shape");
        save();
        rebuild();
        renderSheet();
        A.click();
      }
      if (pattern) {
        state.patternId = pattern.getAttribute("data-pattern");
        save();
        rebuild();
        renderSheet();
        A.click();
      }
      if (strawShape) {
        state.strawShapeId = strawShape.getAttribute("data-straw-shape");
        save();
        rebuild();
        renderSheet();
        A.click();
      }
      if (strawPattern) {
        state.strawPatternId = strawPattern.getAttribute("data-straw-pattern");
        save();
        rebuild();
        renderSheet();
        A.click();
      }
    });
  }

  function applyQuery() {
    const q = new URLSearchParams(location.search);
    const family = q.get("family");
    if (family && C.shapesFor(family).length) {
      state.family = family;
      const shapes = C.shapesFor(family);
      const shape = q.get("shape");
      state.shapeId = shapes.some((s) => s.id === shape) ? shape : shapes[0].id;
    }
    if (q.get("pattern") && C.findPattern(q.get("pattern")).id === q.get("pattern")) {
      state.patternId = q.get("pattern");
    }
    if (q.get("straw") && C.findStrawShape(q.get("straw")).id === q.get("straw")) {
      state.strawShapeId = q.get("straw");
    }
    if (q.get("strawPattern") && C.findStrawPattern(q.get("strawPattern")).id === q.get("strawPattern")) {
      state.strawPatternId = q.get("strawPattern");
    }
    if (q.get("level")) {
      const lv = Number(q.get("level"));
      if (!Number.isNaN(lv)) state.level = Math.max(0, Math.min(1, lv));
    }
    if (q.get("sheet") === "1") {
      state.sheet = true;
    }
  }

  load();
  applyQuery();
  bind();
  rebuild();
  if (state.sheet) openSheet();
  requestAnimationFrame(tick);

  window.__drinkGame = {
    state,
    startDrink() {
      state.drinking = true;
      if (state.sound) A.startSlurp();
    },
    stopDrink() {
      state.drinking = false;
      A.stopSlurp();
    },
    openSheet,
    closeSheet,
  };
})();
