/* Wires the UI to the audio engine, renderer and recorder. */
(function () {
  const $ = (id) => document.getElementById(id);
  const STORE_STATE = "viz.state.v1";
  const STORE_PRESETS = "viz.presets.v1";

  const defaults = () => ({
    layers: [Viz.applySceneDefaults(Viz.newLayer("bars"))],
    active: 0,
    trail: 0.25,
    palette: "ember",
    customColors: null,
    react: { sensitivity: 1.1, smoothing: 0.72, bassBoost: 1.25, beatSens: 1.35 },
    bg: {
      mode: "gradient", color: "#07080b", imageData: null,
      fit: "cover", zoom: 1, dim: 0.3, blur: 0, pulse: false,
      vignette: 0.45, grain: 0.05
    },
    overlay: {
      showText: true, title: "", artist: "", size: 1, pos: "bottom-left",
      logoData: null, logoPos: "none", logoSize: 0.28, logoPulse: true
    },
    exportSize: "1920x1080",
    fps: 60,
    format: "webm",
    clip: { on: false, start: 0, len: 30 },
    texts: [],
    activeText: 0
  });

  let state = defaults();

  const engine = new Viz.AudioEngine();
  const renderer = new Viz.Renderer($("viz"), state, engine);
  const recorder = new Viz.Recorder($("viz"), engine);

  const syncFns = [];
  let seeking = false;

  /* The layer being edited. */
  const L = () => state.layers[state.active] || null;

  /* The text overlay being edited. */
  const T = () => state.texts[state.activeText] || null;

  /* Outlining a region on the preview, for the flow scene. */
  let pathEdit = null;

  function startPathEdit(layer, key) {
    pathEdit = { layer, key, points: [] };
    renderer.pathPreview = { points: [], closed: true };
    $("stageInner").classList.add("path-mode");
    $("pathHint").hidden = false;
    buildSceneOpts();
  }

  function addPathPoint(clientX, clientY) {
    const r = $("viz").getBoundingClientRect();
    if (!r.width || !r.height) return;
    const x = Viz.clamp((clientX - r.left) / r.width, 0, 1);
    const y = Viz.clamp((clientY - r.top) / r.height, 0, 1);
    pathEdit.points.push([+x.toFixed(4), +y.toFixed(4)]);
    renderer.pathPreview = { points: pathEdit.points.slice(), closed: true };
  }

  function endPathEdit(commit) {
    if (!pathEdit) return;
    if (commit && pathEdit.points.length >= 2) {
      pathEdit.layer.opts[pathEdit.key] = pathEdit.points;
    }
    pathEdit = null;
    renderer.pathPreview = null;
    $("stageInner").classList.remove("path-mode");
    $("pathHint").hidden = true;
    buildSceneOpts();
    save();
  }

  /* ---------- persistence ---------- */

  function save() {
    try { localStorage.setItem(STORE_STATE, JSON.stringify(state)); } catch (e) { /* quota: skip */ }
  }

  function normalise(saved) {
    const base = defaults();
    Viz.migrateState(saved);
    const merged = Object.assign(base, saved, {
      react: Object.assign(base.react, saved.react),
      bg: Object.assign(base.bg, saved.bg),
      overlay: Object.assign(base.overlay, saved.overlay)
    });
    if (!Array.isArray(merged.layers) || !merged.layers.length) {
      merged.layers = [Viz.applySceneDefaults(Viz.newLayer("bars"))];
    }
    merged.layers = merged.layers.map((l) => {
      const fresh = Viz.newLayer(l.scene);
      const layer = Object.assign(fresh, l, {
        params: Object.assign(fresh.params, l.params),
        opts: Object.assign({}, l.opts)
      });
      if (!Viz.scenes[layer.scene]) layer.scene = "bars";
      return Viz.applySceneDefaults(layer);
    });
    merged.active = Viz.clamp(merged.active | 0, 0, merged.layers.length - 1);

    merged.clip = Object.assign(base.clip, saved.clip);
    merged.texts = Array.isArray(saved.texts)
      ? saved.texts.map((t) => Object.assign(Viz.newText(), t))
      : [];
    merged.activeText = Viz.clamp(merged.activeText | 0, 0, Math.max(0, merged.texts.length - 1));
    return merged;
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORE_STATE);
      state = normalise(raw ? JSON.parse(raw) : {});
    } catch (e) {
      state = defaults();
    }
  }

  function getPresets() {
    try { return JSON.parse(localStorage.getItem(STORE_PRESETS)) || {}; } catch (e) { return {}; }
  }

  function setPresets(p) {
    try { localStorage.setItem(STORE_PRESETS, JSON.stringify(p)); } catch (e) {
      alert("Could not save the preset — browser storage is full. Try removing a background or artwork image first.");
    }
  }

  /* ---------- control binding ---------- */

  function bind(id, getter, setter, opts) {
    opts = opts || {};
    const el = $(id);
    if (!el) return;
    const isCheck = el.type === "checkbox";
    const isRange = el.type === "range";
    const label = opts.label ? $(opts.label) : null;

    const paint = () => {
      const v = getter();
      if (isCheck) el.checked = !!v; else el.value = v;
      if (label) label.textContent = opts.fmt ? opts.fmt(v) : v;
    };

    el.addEventListener("input", () => {
      setter(isCheck ? el.checked : isRange ? parseFloat(el.value) : el.value);
      if (label) label.textContent = opts.fmt ? opts.fmt(getter()) : getter();
      if (opts.after) opts.after();
      save();
    });

    syncFns.push(paint);
    paint();
  }

  /* Colour the travelled portion of every slider. */
  function paintRange(el) {
    const min = parseFloat(el.min) || 0;
    const max = parseFloat(el.max);
    const span = (isNaN(max) ? 100 : max) - min;
    const v = parseFloat(el.value) || 0;
    el.style.setProperty("--fill", (span ? ((v - min) / span) * 100 : 0) + "%");
  }

  function paintAllRanges() {
    document.querySelectorAll('input[type="range"]').forEach(paintRange);
  }

  document.addEventListener("input", (e) => {
    if (e.target && e.target.type === "range") paintRange(e.target);
  }, true);

  function paintStageBadge() {
    const [w, h] = state.exportSize.split("x");
    const g = (a, b) => (b ? g(b, a % b) : a);
    const d = g(Number(w), Number(h));
    $("stageBadge").innerHTML =
      `<b>${w}×${h}</b><span>·</span>${Number(w) / d}:${Number(h) / d}` +
      `<span>·</span>${state.fps} fps<span>·</span>${state.format.toUpperCase()}`;
  }

  const pct = (v) => Math.round(v * 100) + "%";
  const deg = (v) => Math.round(v) + "°";
  const mult = (v) => Number(v).toFixed(2) + "×";
  const FMT = { pct, deg, x: mult };

  /* ---------- layers ---------- */

  function layerLabel(layer, index) {
    const scene = Viz.scenes[layer.scene];
    const name = scene ? scene.name : layer.scene;
    const sameScene = state.layers.filter((l) => l.scene === layer.scene);
    if (sameScene.length < 2) return name;
    return name + " " + (sameScene.indexOf(layer) + 1);
  }

  function selectLayer(i) {
    if (pathEdit) endPathEdit(true);
    state.active = Viz.clamp(i, 0, state.layers.length - 1);
    refreshLayerUI();
    save();
  }

  function refreshLayerUI() {
    renderLayerList();
    syncFns.forEach((fn) => fn());
    buildSceneOpts();
    paintAllRanges();
    const has = !!L();
    $("layerEditor").hidden = !has;
    $("noLayerHint").hidden = has;
  }

  function renderLayerList() {
    const list = $("layerList");
    list.innerHTML = "";
    /* Drawn back to front, so show the topmost layer at the top. */
    for (let i = state.layers.length - 1; i >= 0; i--) {
      const layer = state.layers[i];
      const li = document.createElement("li");
      li.className = "layer-row" + (layer.on ? "" : " off");
      li.setAttribute("aria-selected", String(i === state.active));

      const name = document.createElement("button");
      name.type = "button";
      name.className = "layer-name";
      name.textContent = layerLabel(layer, i);
      name.addEventListener("click", () => selectLayer(i));
      li.appendChild(name);

      const mk = (glyph, title, fn, disabled) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "layer-btn";
        b.title = title;
        b.textContent = glyph;
        b.disabled = !!disabled;
        b.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
        li.appendChild(b);
      };

      mk(layer.on ? "👁" : "◌", layer.on ? "Hide layer" : "Show layer", () => {
        layer.on = !layer.on;
        refreshLayerUI();
        save();
      });
      mk("↑", "Move up", () => moveLayer(i, 1), i === state.layers.length - 1);
      mk("↓", "Move down", () => moveLayer(i, -1), i === 0);
      mk("⧉", "Duplicate", () => duplicateLayer(i));
      mk("✕", "Delete", () => deleteLayer(i), state.layers.length < 2);

      list.appendChild(li);
    }
  }

  function moveLayer(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= state.layers.length) return;
    const [layer] = state.layers.splice(i, 1);
    state.layers.splice(j, 0, layer);
    state.active = j;
    refreshLayerUI();
    save();
  }

  function duplicateLayer(i) {
    const copy = JSON.parse(JSON.stringify(state.layers[i]));
    copy.id = Viz.newLayer().id;
    state.layers.splice(i + 1, 0, copy);
    state.active = i + 1;
    refreshLayerUI();
    save();
  }

  function deleteLayer(i) {
    if (state.layers.length < 2) return;
    state.layers.splice(i, 1);
    state.active = Viz.clamp(state.active > i ? state.active - 1 : state.active, 0, state.layers.length - 1);
    refreshLayerUI();
    save();
  }

  function addLayer() {
    const layer = Viz.applySceneDefaults(Viz.newLayer($("addScene").value));
    state.layers.push(layer);
    state.active = state.layers.length - 1;
    refreshLayerUI();
    save();
  }

  /* Controls declared by the active scene, rebuilt whenever it changes. */
  function buildSceneOpts() {
    const host = $("sceneOpts");
    host.innerHTML = "";
    const layer = L();
    const scene = layer && Viz.scenes[layer.scene];
    const options = (scene && scene.options) || [];
    $("sceneOptsHead").hidden = !options.length;
    if (!layer) return;

    options.forEach((o) => {
      if (layer.opts[o.key] === undefined) layer.opts[o.key] = o.def;

      if (o.type === "path") {
        const editing = pathEdit && pathEdit.layer === layer && pathEdit.key === o.key;
        const stored = layer.opts[o.key];
        const wrap = document.createElement("div");
        wrap.className = "field";
        const head = document.createElement("span");
        head.textContent = o.label + " ";
        const state_b = document.createElement("b");
        state_b.textContent = editing
          ? pathEdit.points.length + " points…"
          : (stored && stored.length ? stored.length + " points" : "whole frame");
        head.appendChild(state_b);
        wrap.appendChild(head);

        const row = document.createElement("div");
        row.className = "row";
        const draw = document.createElement("button");
        draw.type = "button";
        draw.className = "btn" + (editing ? " record armed" : "");
        draw.textContent = editing ? "Finish" : (stored && stored.length ? "Redraw region" : "Draw region");
        draw.addEventListener("click", () => {
          if (editing) endPathEdit(true);
          else startPathEdit(layer, o.key);
        });
        row.appendChild(draw);

        const clear = document.createElement("button");
        clear.type = "button";
        clear.className = "btn ghost";
        clear.textContent = "Clear";
        clear.disabled = !stored && !editing;
        clear.addEventListener("click", () => {
          if (editing) endPathEdit(false);
          layer.opts[o.key] = null;
          buildSceneOpts();
          save();
        });
        row.appendChild(clear);
        wrap.appendChild(row);
        host.appendChild(wrap);
        return;
      }

      if (o.type === "check") {
        const label = document.createElement("label");
        label.className = "check";
        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = !!layer.opts[o.key];
        input.addEventListener("input", () => { layer.opts[o.key] = input.checked; save(); });
        const span = document.createElement("span");
        span.textContent = o.label;
        label.append(input, span);
        host.appendChild(label);
        return;
      }

      const label = document.createElement("label");
      label.className = "field" + (o.type === "range" ? " range" : "");
      const head = document.createElement("span");
      const title = document.createTextNode(o.label + " ");
      head.appendChild(title);
      label.appendChild(head);

      if (o.type === "select") {
        const sel = document.createElement("select");
        o.choices.forEach(([value, text]) => {
          const opt = document.createElement("option");
          opt.value = value;
          opt.textContent = text;
          sel.appendChild(opt);
        });
        sel.value = layer.opts[o.key];
        sel.addEventListener("input", () => { layer.opts[o.key] = sel.value; save(); });
        label.appendChild(sel);
      } else {
        const out = document.createElement("b");
        const fmt = FMT[o.fmt] || ((v) => Number(v).toFixed(2).replace(/\.00$/, ""));
        out.textContent = fmt(layer.opts[o.key]);
        head.appendChild(out);
        const input = document.createElement("input");
        input.type = "range";
        input.min = o.min; input.max = o.max; input.step = o.step;
        input.value = layer.opts[o.key];
        input.addEventListener("input", () => {
          layer.opts[o.key] = parseFloat(input.value);
          out.textContent = fmt(layer.opts[o.key]);
          save();
        });
        label.appendChild(input);
      }
      host.appendChild(label);
    });
  }

  function buildSceneSelects() {
    const keys = Object.keys(Viz.scenes);
    [["addScene", null], ["lscene", null]].forEach(([id]) => {
      const sel = $(id);
      sel.innerHTML = "";
      keys.forEach((k) => {
        const o = document.createElement("option");
        o.value = k;
        o.textContent = Viz.scenes[k].name;
        sel.appendChild(o);
      });
    });

    $("addLayer").addEventListener("click", addLayer);
    $("lscene").addEventListener("input", () => {
      const layer = L();
      if (!layer) return;
      layer.scene = $("lscene").value;
      Viz.applySceneDefaults(layer);
      refreshLayerUI();
      save();
    });

    const grid = $("anchorGrid");
    Viz.ANCHORS.forEach(([title, x, y]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.title = title;
      /* Show where in the frame this button puts the layer. */
      const dot = document.createElement("span");
      dot.className = "anchor-dot";
      dot.style.left = (x * 100 - 17) + "%";
      dot.style.top = (y * 100 - 17) + "%";
      b.appendChild(dot);
      b.addEventListener("click", () => {
        const layer = L();
        if (!layer) return;
        layer.x = x;
        layer.y = y;
        /* A corner placement wants a smaller box than a full-frame one. */
        if (layer.w > 0.6 && layer.h > 0.6) { layer.w = 0.5; layer.h = 0.5; }
        refreshLayerUI();
        save();
      });
      grid.appendChild(b);
    });

    const blend = $("lblend");
    Viz.BLENDS.forEach(([value, text]) => {
      const o = document.createElement("option");
      o.value = value;
      o.textContent = text;
      blend.appendChild(o);
    });
  }

  /* ---------- text overlays ---------- */

  function textLabel(tx) {
    const first = (tx.content || "").split("\n")[0].trim();
    return first ? (first.length > 22 ? first.slice(0, 22) + "…" : first) : "(empty)";
  }

  function selectText(i) {
    state.activeText = Viz.clamp(i, 0, state.texts.length - 1);
    refreshTextUI();
    save();
  }

  function refreshTextUI() {
    renderTextList();
    syncFns.forEach((fn) => fn());
    const has = !!T();
    $("textEditor").hidden = !has;
    $("noTextHint").hidden = has;
    $("dupText").disabled = !has;
    if (has) {
      $("txBoxOpts").hidden = !T().boxOn;
      $("txTimeOpts").hidden = !T().timed;
      $("txFrom").value = Viz.fmtTime(T().from);
      $("txTo").value = Viz.fmtTime(T().to);
    }
    paintAllRanges();
  }

  function renderTextList() {
    const list = $("textList");
    list.innerHTML = "";
    for (let i = state.texts.length - 1; i >= 0; i--) {
      const tx = state.texts[i];
      const li = document.createElement("li");
      li.className = "layer-row" + (tx.on ? "" : " off");
      li.setAttribute("aria-selected", String(i === state.activeText));

      const name = document.createElement("button");
      name.type = "button";
      name.className = "layer-name";
      name.textContent = textLabel(tx);
      name.addEventListener("click", () => selectText(i));
      li.appendChild(name);

      const mk = (glyph, title, fn, disabled) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "layer-btn";
        b.title = title;
        b.textContent = glyph;
        b.disabled = !!disabled;
        b.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
        li.appendChild(b);
      };

      mk(tx.on ? "👁" : "◌", tx.on ? "Hide" : "Show", () => {
        tx.on = !tx.on; refreshTextUI(); save();
      });
      mk("↑", "Move up", () => moveText(i, 1), i === state.texts.length - 1);
      mk("↓", "Move down", () => moveText(i, -1), i === 0);
      mk("✕", "Delete", () => deleteText(i));
      list.appendChild(li);
    }
  }

  function moveText(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= state.texts.length) return;
    const [tx] = state.texts.splice(i, 1);
    state.texts.splice(j, 0, tx);
    state.activeText = j;
    refreshTextUI();
    save();
  }

  function deleteText(i) {
    state.texts.splice(i, 1);
    state.activeText = Viz.clamp(state.activeText > i ? state.activeText - 1 : state.activeText,
      0, Math.max(0, state.texts.length - 1));
    refreshTextUI();
    save();
  }

  function addText() {
    const tx = Viz.newText(state.texts.length ? "New text" : (state.overlay.title || "Your text"));
    state.texts.push(tx);
    state.activeText = state.texts.length - 1;
    refreshTextUI();
    save();
  }

  function buildTextPanel() {
    const fontSel = $("txFont");
    Viz.FONTS.forEach(([key, label]) => {
      const o = document.createElement("option");
      o.value = key;
      o.textContent = label;
      fontSel.appendChild(o);
    });

    $("addText").addEventListener("click", addText);
    $("dupText").addEventListener("click", () => {
      const cur = T();
      if (!cur) return;
      const copy = JSON.parse(JSON.stringify(cur));
      copy.id = Viz.newText().id;
      copy.y = Viz.clamp(copy.y + 0.08, 0, 1);
      state.texts.splice(state.activeText + 1, 0, copy);
      state.activeText += 1;
      refreshTextUI();
      save();
    });

    const parseInto = (id, key) => {
      $(id).addEventListener("input", () => {
        const v = Viz.parseTime($(id).value);
        const tx = T();
        if (tx && v !== null && v >= 0) { tx[key] = v; save(); }
      });
    };
    parseInto("txFrom", "from");
    parseInto("txTo", "to");

    $("txMatchClip").addEventListener("click", () => {
      const tx = T();
      if (!tx) return;
      tx.from = state.clip.start;
      tx.to = clipEnd();
      $("txFrom").value = Viz.fmtTime(tx.from);
      $("txTo").value = Viz.fmtTime(tx.to);
      save();
    });
  }

  /* ---------- palette ---------- */

  function buildPalettePicker() {
    const sel = $("paletteSel");
    sel.innerHTML = "";
    Object.keys(Viz.palettes).forEach((key) => {
      const o = document.createElement("option");
      o.value = key;
      o.textContent = Viz.palettes[key].name;
      sel.appendChild(o);
    });

    const swatches = $("swatches");
    const inputs = [0, 1, 2].map((i) => {
      const c = document.createElement("input");
      c.type = "color";
      c.title = ["Low frequencies", "Mid frequencies", "High frequencies"][i];
      c.addEventListener("input", () => {
        const cur = (state.customColors || Viz.palettes[state.palette].colors).slice();
        cur[i] = c.value;
        state.customColors = cur;
        save();
      });
      swatches.appendChild(c);
      return c;
    });

    const paintSwatches = () => {
      const cols = state.customColors || Viz.palettes[state.palette].colors;
      inputs.forEach((c, i) => { c.value = cols[i]; });
      sel.value = state.palette;
    };

    sel.addEventListener("change", () => {
      state.palette = sel.value;
      state.customColors = null;
      paintSwatches();
      save();
    });

    syncFns.push(paintSwatches);
    paintSwatches();
  }

  /* ---------- images ---------- */

  function loadImageData(dataUrl, which) {
    if (!dataUrl) { renderer.setImage(which, null); return; }
    const img = new Image();
    img.onload = () => renderer.setImage(which, img);
    img.src = dataUrl;
  }

  function handleImageInput(input, labelEl, apply) {
    input.addEventListener("change", () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        apply(reader.result);
        labelEl.textContent = file.name;
        labelEl.parentElement.classList.add("loaded");
        /* Clear the input so picking the same file again still fires. */
        input.value = "";
        save();
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- transport ---------- */

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  async function togglePlay() {
    if (!engine.ready) return;
    if (engine.playing) engine.pause();
    else { try { await engine.play(); } catch (e) { console.warn(e); } }
    paintPlayButton();
  }

  function paintPlayButton() {
    $("playBtn").textContent = engine.playing ? "❚❚" : "▶";
    $("playBtn").setAttribute("aria-label", engine.playing ? "Pause" : "Play");
  }

  async function loadTrack(file) {
    try {
      await engine.load(file);
    } catch (e) {
      alert(e.message || "Could not load that file.");
      return;
    }
    $("audioFileLabel").textContent = file.name;
    $("audioFileLabel").parentElement.classList.add("loaded");
    $("dropzone").hidden = true;
    $("playBtn").disabled = false;
    $("seek").disabled = false;
    $("durTime").textContent = fmtTime(engine.duration);
    engine.setVolume(parseFloat($("volume").value));
    paintClipRange();

    if (!state.overlay.title) {
      state.overlay.title = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
      $("ovTitle").value = state.overlay.title;
      save();
    }
    paintPlayButton();
  }

  /* ---------- recording ---------- */

  let recordingStopping = false;

  async function startRecording() {
    if (!engine.ready) { alert("Load a track first."); return; }
    if (!Viz.Recorder.supported) { alert("This browser cannot record canvas video. Chrome or Edge work best."); return; }

    engine.currentTime = state.clip.on ? state.clip.start : 0;
    try { await engine.play(); } catch (e) { alert("Could not start playback."); return; }
    try {
      recorder.start(state.fps, state.format);
    } catch (e) {
      engine.pause();
      alert(e.message + "\n\nIf you are in Safari, try Chrome or Edge — their canvas recording is more reliable.");
      return;
    }

    recordingStopping = false;
    $("recordBtn").classList.add("armed");
    $("recordLabel").textContent = "Stop & save";
    $("recBadge").hidden = false;
    $("recordHint").textContent = state.clip.on
      ? `Recording ${state.clip.len}s from ${Viz.fmtTime(state.clip.start)} — keep this tab in front.`
      : "Recording — leave this tab visible and in the foreground.";
    engine.el.addEventListener("ended", onTrackEnded);
    paintPlayButton();
  }

  function onTrackEnded() { stopRecording(); }

  async function stopRecording() {
    if (recordingStopping || !recorder.active) return;
    recordingStopping = true;
    engine.el.removeEventListener("ended", onTrackEnded);

    const blob = await recorder.stop();
    engine.pause();
    paintPlayButton();

    $("recordBtn").classList.remove("armed");
    $("recordLabel").textContent = "Record video";
    $("recBadge").hidden = true;
    paintClip();

    if (!blob || !blob.size) {
      $("recordHint").textContent = "Recording produced no data — try again.";
      return;
    }

    const [w, h] = state.exportSize.split("x");
    const base = (state.overlay.title || "visualizer").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const ext = recorder.extension;
    /* Name clips by where they start, so several from one track stay apart. */
    const clipTag = state.clip.on
      ? `-${Math.round(state.clip.start)}s-${state.clip.len}s`
      : "";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${base || "visualizer"}${clipTag}-${w}x${h}.${ext}`;
    a.textContent = `⬇ ${a.download} — ${(blob.size / 1048576).toFixed(1)} MB`;
    $("downloads").prepend(a);
  }

  /* ---------- wiring ---------- */

  function applyStateToEngineAndUI() {
    renderer.state = state;
    syncFns.forEach((fn) => fn());
    loadImageData(state.bg.imageData, "bg");
    loadImageData(state.overlay.logoData, "logo");
    paintImageLabels();
    updateBgFields();
    paintFormatHint();
    applyExportSize();
    refreshLayerUI();
    refreshTextUI();
    paintClip();
    paintAllRanges();
    paintStageBadge();
    /* Last: refreshLayerUI repaints every bound label, which would
       otherwise overwrite the "unsupported" note. */
    paintBlurSupport();
  }

  /* Background blur needs canvas filters; say so rather than moving a
     slider that quietly does nothing. */
  function paintBlurSupport() {
    if (Viz.supportsCanvasFilter()) return;
    const el = $("bgBlur");
    el.disabled = true;
    el.value = 0;
    state.bg.blur = 0;
    $("vBgBlur").textContent = "unsupported";
    $("vBgBlur").title = "This browser cannot blur canvas content.";
  }

  /* ---------- clip range ---------- */

  function clipEnd() { return state.clip.start + state.clip.len; }

  function buildClipLengths() {
    const sel = $("clipLen");
    sel.innerHTML = "";
    Viz.CLIP_LENGTHS.forEach((n) => {
      const o = document.createElement("option");
      o.value = String(n);
      o.textContent = n + " seconds";
      sel.appendChild(o);
    });
    const custom = document.createElement("option");
    custom.value = "custom";
    custom.textContent = "Custom…";
    sel.appendChild(custom);

    sel.addEventListener("input", () => {
      if (sel.value === "custom") {
        $("clipCustomField").hidden = false;
        $("clipCustom").value = String(state.clip.len);
      } else {
        $("clipCustomField").hidden = true;
        state.clip.len = Number(sel.value);
      }
      paintClip();
      save();
    });

    $("clipCustom").addEventListener("input", () => {
      const v = Viz.parseTime($("clipCustom").value);
      if (v !== null && v > 0) {
        state.clip.len = Math.min(v, 3600);
        paintClip();
        save();
      }
    });

    $("clipStart").addEventListener("input", () => {
      const v = Viz.parseTime($("clipStart").value);
      if (v !== null && v >= 0) {
        state.clip.start = v;
        paintClip(true);
        save();
      }
    });

    $("clipHere").addEventListener("click", () => {
      state.clip.start = engine.ready ? engine.currentTime : 0;
      $("clipStart").value = Viz.fmtTime(state.clip.start);
      paintClip();
      save();
    });

    $("clipPreview").addEventListener("click", previewClip);
  }

  /* `keepField` avoids rewriting the box the user is typing into. */
  function paintClip(keepField) {
    const on = state.clip.on;
    $("clipOpts").hidden = !on;
    if (!keepField) $("clipStart").value = Viz.fmtTime(state.clip.start);
    $("vClipStart").textContent = on ? Viz.fmtTime(state.clip.start) + " → " + Viz.fmtTime(clipEnd()) : "";

    const sel = $("clipLen");
    const preset = Viz.CLIP_LENGTHS.indexOf(state.clip.len) >= 0;
    sel.value = preset ? String(state.clip.len) : "custom";
    $("clipCustomField").hidden = preset;
    if (!preset && document.activeElement !== $("clipCustom")) $("clipCustom").value = String(state.clip.len);

    paintPlatformNotes();
    paintClipRange();
    /* Keep the idle hint honest about what Record will actually capture. */
    if (!recorder.active) {
      $("recordHint").textContent = on
        ? `Records ${state.clip.len}s from ${Viz.fmtTime(state.clip.start)}, in real time.`
        : "Records in real time, from the start of the track.";
    }
  }

  function paintPlatformNotes() {
    const host = $("platformNotes");
    host.innerHTML = "";
    if (!state.clip.on) return;
    Viz.platformFit(state.clip.len).forEach((pf) => {
      const row = document.createElement("div");
      row.className = pf.ok ? "yes" : "no";
      row.title = pf.note;
      const mark = document.createElement("span");
      mark.className = "mark";
      mark.textContent = pf.ok ? "✓" : "✕";
      const name = document.createElement("span");
      name.className = "pname" + (pf.firm ? "" : " soft");
      name.textContent = pf.name;
      const why = document.createElement("span");
      why.className = "why";
      why.textContent = pf.ok ? pf.note : pf.why;
      row.append(mark, name, why);
      host.appendChild(row);
    });
    const caveat = document.createElement("p");
    caveat.className = "platform-caveat";
    caveat.textContent = "Checked Oct 2026. Names marked ~ vary by account and change often — the upload screen is the real answer. Shorter nearly always performs better than the maximum.";
    host.appendChild(caveat);
  }

  function paintClipRange() {
    const bar = $("clipRange");
    const d = engine.duration;
    if (!state.clip.on || !d) { bar.hidden = true; return; }
    const from = Viz.clamp(state.clip.start / d, 0, 1);
    const to = Viz.clamp(clipEnd() / d, 0, 1);
    bar.hidden = false;
    bar.style.left = (from * 100) + "%";
    bar.style.width = Math.max(0.5, (to - from) * 100) + "%";
  }

  let previewing = false;

  async function previewClip() {
    if (!engine.ready) { alert("Load a track first."); return; }
    engine.currentTime = state.clip.start;
    previewing = true;
    try { await engine.play(); } catch (e) { previewing = false; }
    paintPlayButton();
  }

  /* MP4 is only offered when the browser can really encode H.264. */
  function paintFormatHint() {
    const mp4 = Viz.Recorder.mp4Mime();
    const opt = document.querySelector('#exFormat option[value="mp4"]');
    if (opt) {
      opt.disabled = !mp4;
      opt.textContent = mp4 ? "MP4 — H.264 + AAC" : "MP4 — not available in this browser";
    }
    if (!mp4 && state.format === "mp4") {
      state.format = "webm";
      $("exFormat").value = "webm";
    }
    const hint = $("formatHint");
    if (state.format === "mp4") {
      hint.textContent = "MP4 plays everywhere and imports straight into editors.";
    } else if (mp4) {
      hint.textContent = "WebM is smaller; switch to MP4 for editors and phones.";
    } else {
      hint.textContent = "This browser can only record WebM. Chrome or Edge on macOS or Windows can record MP4; otherwise convert afterwards (see the README).";
    }
  }

  function updateBgFields() {
    $("bgColorField").hidden = state.bg.mode !== "solid";
    $("bgImageOpts").hidden = state.bg.mode !== "image";
  }

  function paintImageLabel(labelEl, data, placeholder, loadedText) {
    labelEl.textContent = data ? loadedText : placeholder;
    labelEl.parentElement.classList.toggle("loaded", !!data);
  }

  function paintImageLabels() {
    paintImageLabel($("bgImageLabel"), state.bg.imageData, "Choose background image…", "Background image loaded");
    paintImageLabel($("ovLogoLabel"), state.overlay.logoData, "Choose cover art / logo…", "Artwork loaded");
  }

  function clearBgImage() {
    state.bg.imageData = null;
    renderer.setImage("bg", null);
    $("bgImage").value = "";
    if (state.bg.mode === "image") {
      state.bg.mode = "gradient";
      $("bgMode").value = "gradient";
    }
    paintImageLabels();
    updateBgFields();
    save();
  }

  function clearLogo() {
    state.overlay.logoData = null;
    renderer.setImage("logo", null);
    $("ovLogo").value = "";
    state.overlay.logoPos = "none";
    $("ovLogoPos").value = "none";
    paintImageLabels();
    save();
  }

  function applyExportSize() {
    const [w, h] = state.exportSize.split("x").map(Number);
    renderer.setSize(w, h);
  }

  function bindAll() {
    /* Layer placement. Getters read whichever layer is selected, so the
       same controls serve every layer. */
    const lset = (key) => (v) => { const l = L(); if (l) l[key] = v; };
    const lget = (key, fallback) => () => { const l = L(); return l ? l[key] : fallback; };

    bind("lscene", lget("scene", "bars"), lset("scene"));
    bind("lx", lget("x", 0.5), lset("x"), { label: "vLx", fmt: pct });
    bind("ly", lget("y", 0.5), lset("y"), { label: "vLy", fmt: pct });
    bind("lw", lget("w", 1), (v) => {
      const l = L();
      if (!l) return;
      if ($("lLock").checked && l.w) l.h = Viz.clamp(l.h * (v / l.w), 0.05, 2);
      l.w = v;
      syncFns.forEach((f) => f());
    }, { label: "vLw", fmt: pct });
    bind("lh", lget("h", 1), (v) => {
      const l = L();
      if (!l) return;
      if ($("lLock").checked && l.h) l.w = Viz.clamp(l.w * (v / l.h), 0.05, 2);
      l.h = v;
      syncFns.forEach((f) => f());
    }, { label: "vLh", fmt: pct });
    bind("lrot", lget("rot", 0), lset("rot"), { label: "vLrot", fmt: deg });
    bind("lop", lget("opacity", 1), lset("opacity"), { label: "vLop", fmt: pct });
    bind("lblend", lget("blend", "source-over"), lset("blend"));

    const pset = (key) => (v) => { const l = L(); if (l) l.params[key] = v; };
    const pget = (key, fallback) => () => { const l = L(); return l ? l.params[key] : fallback; };

    bind("pCount", pget("count", 96), (v) => pset("count")(Math.round(v)), { label: "vCount", fmt: (v) => Math.round(v) });
    bind("pThickness", pget("thickness", 0.6), pset("thickness"), { label: "vThickness", fmt: pct });
    bind("pGlow", pget("glow", 0.5), pset("glow"), { label: "vGlow", fmt: pct });
    bind("pSpin", pget("spin", 0.1), pset("spin"), { label: "vSpin", fmt: (v) => Number(v).toFixed(2) });
    bind("pMirror", pget("mirror", true), pset("mirror"));

    bind("gTrail", () => state.trail, (v) => (state.trail = v), { label: "vTrail", fmt: pct });

    bind("rSens", () => state.react.sensitivity, (v) => (state.react.sensitivity = v), { label: "vSens", fmt: mult });
    bind("rSmooth", () => state.react.smoothing, (v) => (state.react.smoothing = v), { label: "vSmooth", fmt: pct });
    bind("rBass", () => state.react.bassBoost, (v) => (state.react.bassBoost = v), { label: "vBass", fmt: mult });
    bind("rBeat", () => state.react.beatSens, (v) => (state.react.beatSens = v), { label: "vBeat", fmt: (v) => Number(v).toFixed(2) });

    bind("bgMode", () => state.bg.mode, (v) => (state.bg.mode = v), { after: updateBgFields });
    bind("bgColor", () => state.bg.color, (v) => (state.bg.color = v));
    bind("bgFit", () => state.bg.fit, (v) => (state.bg.fit = v));
    bind("bgZoom", () => state.bg.zoom, (v) => (state.bg.zoom = v), { label: "vBgZoom", fmt: mult });
    bind("bgDim", () => state.bg.dim, (v) => (state.bg.dim = v), { label: "vBgDim", fmt: pct });
    bind("bgBlur", () => state.bg.blur, (v) => (state.bg.blur = v), { label: "vBgBlur", fmt: (v) => Math.round(v) + "px" });
    bind("bgPulse", () => state.bg.pulse, (v) => (state.bg.pulse = v));
    bind("bgVignette", () => state.bg.vignette, (v) => (state.bg.vignette = v), { label: "vVignette", fmt: pct });
    bind("bgGrain", () => state.bg.grain, (v) => (state.bg.grain = v), { label: "vGrain", fmt: pct });

    bind("ovShow", () => state.overlay.showText, (v) => (state.overlay.showText = v));
    bind("ovTitle", () => state.overlay.title, (v) => (state.overlay.title = v));
    bind("ovArtist", () => state.overlay.artist, (v) => (state.overlay.artist = v));
    bind("ovPos", () => state.overlay.pos, (v) => (state.overlay.pos = v));
    bind("ovSize", () => state.overlay.size, (v) => (state.overlay.size = v), { label: "vOvSize", fmt: mult });
    bind("ovLogoPos", () => state.overlay.logoPos, (v) => (state.overlay.logoPos = v));
    bind("ovLogoSize", () => state.overlay.logoSize, (v) => (state.overlay.logoSize = v), { label: "vLogoSize", fmt: pct });
    bind("ovLogoPulse", () => state.overlay.logoPulse, (v) => (state.overlay.logoPulse = v));

    const tset = (key) => (v) => { const t = T(); if (t) t[key] = v; };
    const tget = (key, fallback) => () => { const t = T(); return t ? t[key] : fallback; };

    bind("txContent", tget("content", ""), (v) => { tset("content")(v); renderTextList(); });
    bind("txFont", tget("font", "system"), tset("font"));
    bind("txWeight", tget("weight", "700"), tset("weight"));
    bind("txSize", tget("size", 0.07), tset("size"), { label: "vTxSize", fmt: pct });
    bind("txTracking", tget("tracking", 0), tset("tracking"), { label: "vTxTrack", fmt: (v) => Number(v).toFixed(3) + "em" });
    bind("txLineHeight", tget("lineHeight", 1.15), tset("lineHeight"), { label: "vTxLH", fmt: mult });
    bind("txItalic", tget("italic", false), tset("italic"));
    bind("txCaps", tget("caps", false), tset("caps"));
    bind("txAlign", tget("align", "left"), tset("align"));
    bind("txX", tget("x", 0.08), tset("x"), { label: "vTxX", fmt: pct });
    bind("txY", tget("y", 0.82), tset("y"), { label: "vTxY", fmt: pct });
    bind("txRot", tget("rot", 0), tset("rot"), { label: "vTxRot", fmt: deg });
    bind("txColor", tget("color", "#ffffff"), tset("color"));
    bind("txOpacity", tget("opacity", 1), tset("opacity"), { label: "vTxOp", fmt: pct });
    bind("txStrokeWidth", tget("strokeWidth", 0), tset("strokeWidth"), { label: "vTxStroke", fmt: pct });
    bind("txStrokeColor", tget("strokeColor", "#000000"), tset("strokeColor"));
    bind("txShadow", tget("shadow", 0.45), tset("shadow"), { label: "vTxShadow", fmt: mult });
    bind("txShadowColor", tget("shadowColor", "#000000"), tset("shadowColor"));
    bind("txBoxOn", tget("boxOn", false), tset("boxOn"), {
      after: () => { const t = T(); $("txBoxOpts").hidden = !(t && t.boxOn); }
    });
    bind("txBoxColor", tget("boxColor", "#000000"), tset("boxColor"));
    bind("txBoxOpacity", tget("boxOpacity", 0.55), tset("boxOpacity"), { label: "vTxBoxOp", fmt: pct });
    bind("txBoxPad", tget("boxPad", 0.4), tset("boxPad"), { label: "vTxBoxPad", fmt: mult });
    bind("txBoxRadius", tget("boxRadius", 0.25), tset("boxRadius"), { label: "vTxBoxRad", fmt: mult });
    bind("txPulse", tget("pulse", false), tset("pulse"));
    bind("txTimed", tget("timed", false), tset("timed"), {
      after: () => { const t = T(); $("txTimeOpts").hidden = !(t && t.timed); }
    });

    bind("clipOn", () => state.clip.on, (v) => (state.clip.on = v), { after: () => paintClip() });

    bind("exSize", () => state.exportSize, (v) => (state.exportSize = v), {
      after: () => { applyExportSize(); paintStageBadge(); }
    });
    bind("exFps", () => String(state.fps), (v) => (state.fps = Number(v)), { after: paintStageBadge });
    bind("exFormat", () => state.format, (v) => (state.format = v), {
      after: () => { paintFormatHint(); paintStageBadge(); }
    });
  }

  function bindPanels() {
    const panels = [...document.querySelectorAll(".panel")];
    /* Only one section open at a time, so the sidebar stays short. */
    panels.forEach((panel) => {
      panel.querySelector(".panel-head").addEventListener("click", () => {
        const wasOpen = panel.dataset.open === "true";
        panels.forEach((other) => { other.dataset.open = "false"; });
        panel.dataset.open = wasOpen ? "false" : "true";
        if (!wasOpen) panel.scrollIntoView({ block: "nearest" });
      });
    });
    /* The markup opens two by default; collapse to the first. */
    let seen = false;
    panels.forEach((panel) => {
      if (panel.dataset.open === "true" && seen) panel.dataset.open = "false";
      else if (panel.dataset.open === "true") seen = true;
    });
  }

  function bindPresets() {
    const listEl = $("presetList");

    const refresh = () => {
      const presets = getPresets();
      listEl.innerHTML = "";
      const names = Object.keys(presets);
      if (!names.length) {
        const o = document.createElement("option");
        o.textContent = "No saved presets";
        o.value = "";
        listEl.appendChild(o);
        return;
      }
      names.forEach((n) => {
        const o = document.createElement("option");
        o.value = o.textContent = n;
        listEl.appendChild(o);
      });
    };

    $("presetSave").addEventListener("click", () => {
      const name = $("presetName").value.trim();
      if (!name) { alert("Give the preset a name first."); return; }
      const presets = getPresets();
      /* Track title and artist belong to the song, not the look. */
      const snapshot = JSON.parse(JSON.stringify(state));
      snapshot.overlay.title = "";
      snapshot.overlay.artist = "";
      presets[name] = snapshot;
      setPresets(presets);
      refresh();
      listEl.value = name;
    });

    $("presetLoad").addEventListener("click", () => {
      const presets = getPresets();
      const chosen = presets[listEl.value];
      if (!chosen) return;
      const title = state.overlay.title, artist = state.overlay.artist;
      state = normalise(JSON.parse(JSON.stringify(chosen)));
      state.overlay.title = title;
      state.overlay.artist = artist;
      applyStateToEngineAndUI();
      save();
    });

    $("presetDelete").addEventListener("click", () => {
      const presets = getPresets();
      if (!presets[listEl.value]) return;
      delete presets[listEl.value];
      setPresets(presets);
      refresh();
    });

    $("presetReset").addEventListener("click", () => {
      const title = state.overlay.title, artist = state.overlay.artist;
      state = defaults();
      state.overlay.title = title;
      state.overlay.artist = artist;
      renderer.setImage("bg", null);
      renderer.setImage("logo", null);
      applyStateToEngineAndUI();
      save();
    });

    refresh();
  }

  function bindTransport() {
    $("playBtn").addEventListener("click", togglePlay);
    engine.el.addEventListener("play", paintPlayButton);
    engine.el.addEventListener("pause", paintPlayButton);
    engine.el.addEventListener("ended", paintPlayButton);

    const seek = $("seek");
    seek.addEventListener("input", () => { seeking = true; });
    seek.addEventListener("change", () => {
      if (engine.duration) engine.currentTime = (seek.value / 1000) * engine.duration;
      seeking = false;
    });

    $("volume").addEventListener("input", (e) => engine.setVolume(parseFloat(e.target.value)));

    $("fullBtn").addEventListener("click", () => {
      if (Viz.fullscreenElement()) Viz.exitFullscreen();
      else Viz.requestFullscreen($("stageInner"));
    });

    document.addEventListener("keydown", (e) => {
      /* While outlining, Enter commits and Escape abandons; nothing else. */
      if (pathEdit) {
        if (e.key === "Enter") { e.preventDefault(); endPathEdit(true); }
        if (e.key === "Escape") { e.preventDefault(); endPathEdit(false); }
        return;
      }
      const tag = (e.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "select" || tag === "textarea") return;
      if (e.code === "Space") { e.preventDefault(); togglePlay(); }
      if (e.key === "f" || e.key === "F") $("fullBtn").click();
    });
  }

  function bindFiles() {
    $("audioFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) loadTrack(file);
    });

    const stage = $("stageInner");
    ["dragenter", "dragover"].forEach((ev) =>
      stage.addEventListener(ev, (e) => { e.preventDefault(); stage.classList.add("dragging"); }));
    ["dragleave", "drop"].forEach((ev) =>
      stage.addEventListener(ev, (e) => { e.preventDefault(); stage.classList.remove("dragging"); }));
    stage.addEventListener("drop", (e) => {
      const file = e.dataTransfer.files && e.dataTransfer.files[0];
      if (!file) return;
      if (file.type.startsWith("audio/") || /\.(mp3|wav|flac|m4a|aac|ogg|opus)$/i.test(file.name)) loadTrack(file);
      else alert("That does not look like an audio file.");
    });

    handleImageInput($("bgImage"), $("bgImageLabel"), (data) => {
      state.bg.imageData = data;
      loadImageData(data, "bg");
      /* Picking an image is the whole intent, so switch the mode too rather
         than leaving it inert behind the dropdown. */
      if (state.bg.mode !== "image") {
        state.bg.mode = "image";
        $("bgMode").value = "image";
        updateBgFields();
      }
    });
    handleImageInput($("ovLogo"), $("ovLogoLabel"), (data) => {
      state.overlay.logoData = data;
      loadImageData(data, "logo");
      if (state.overlay.logoPos === "none") {
        state.overlay.logoPos = "center";
        $("ovLogoPos").value = "center";
      }
    });
    $("bgImageClear").addEventListener("click", clearBgImage);
    $("ovLogoClear").addEventListener("click", clearLogo);

    const viz = $("viz");
    viz.addEventListener("click", (e) => {
      if (!pathEdit) return;
      e.preventDefault();
      addPathPoint(e.clientX, e.clientY);
      buildSceneOpts();
    });
    viz.addEventListener("dblclick", (e) => {
      if (!pathEdit) return;
      e.preventDefault();
      endPathEdit(true);
    });

    $("recordBtn").addEventListener("click", () => {
      if (recorder.active) stopRecording();
      else startRecording();
    });
  }

  /* ---------- per-frame UI updates ---------- */

  let lastUiUpdate = 0;
  renderer.onFrame = () => {
    const now = performance.now();
    if (now - lastUiUpdate < 100) return;
    lastUiUpdate = now;

    if (engine.ready && !seeking) {
      const d = engine.duration;
      $("curTime").textContent = fmtTime(engine.currentTime);
      $("durTime").textContent = fmtTime(d);
      const seekEl = $("seek");
      seekEl.value = d ? Math.round((engine.currentTime / d) * 1000) : 0;
      paintRange(seekEl);
    }
    if (recorder.active) $("recTime").textContent = fmtTime(recorder.elapsed);

    /* End a clip on the track's own clock rather than a timer, so a stall
       in playback cannot cut the capture short. */
    if (state.clip.on && engine.ready) {
      if (recorder.active && engine.currentTime >= clipEnd()) stopRecording();
      if (previewing && engine.currentTime >= clipEnd()) {
        previewing = false;
        engine.pause();
        paintPlayButton();
      }
    }
  };

  /* ---------- boot ---------- */

  loadSaved();
  renderer.state = state;
  buildSceneSelects();
  buildTextPanel();
  buildClipLengths();
  buildPalettePicker();
  bindAll();
  bindPanels();
  bindPresets();
  bindTransport();
  bindFiles();
  applyStateToEngineAndUI();
  renderer.start();

  if (!Viz.Recorder.supported) {
    $("recordBtn").disabled = true;
    $("recordHint").textContent = "Video recording needs Chrome, Edge or another browser with MediaRecorder canvas support.";
  }
})();
