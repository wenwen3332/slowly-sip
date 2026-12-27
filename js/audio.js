/* Gentle Web Audio cues. Starts only after a user gesture. */
(function (global) {
  let ctx = null;
  let master = null;
  let slurp = null;
  let enabled = true;

  function ensure() {
    if (!enabled) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.22;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function noiseBuffer(seconds) {
    const audio = ensure();
    if (!audio) return null;
    const len = Math.floor(audio.sampleRate * seconds);
    const buf = audio.createBuffer(1, len, audio.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function startSlurp() {
    const audio = ensure();
    if (!audio || slurp) return;
    const src = audio.createBufferSource();
    src.buffer = noiseBuffer(1.2);
    src.loop = true;
    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 920;
    filter.Q.value = 0.8;
    const gain = audio.createGain();
    gain.gain.value = 0.0001;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    src.start();
    gain.gain.exponentialRampToValueAtTime(0.18, audio.currentTime + 0.12);
    slurp = { src, gain, filter };
  }

  function stopSlurp() {
    if (!slurp || !ctx) return;
    const { src, gain } = slurp;
    slurp = null;
    try {
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      src.stop(ctx.currentTime + 0.1);
    } catch (err) {
      /* already stopped */
    }
  }

  function blip(freq, dur, type, vol) {
    const audio = ensure();
    if (!audio) return;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    gain.gain.value = vol || 0.08;
    osc.connect(gain);
    gain.connect(master);
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
    osc.stop(audio.currentTime + dur + 0.02);
  }

  function bubble() {
    blip(420 + Math.random() * 380, 0.09, "sine", 0.05);
  }

  function emptyFinish() {
    const audio = ensure();
    if (!audio) return;
    stopSlurp();
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        blip(280 + Math.random() * 220, 0.12, "triangle", 0.07);
        blip(640 + Math.random() * 300, 0.08, "sine", 0.04);
      }, i * 70);
    }
  }

  function click() {
    blip(520, 0.06, "sine", 0.04);
  }

  function setEnabled(on) {
    enabled = !!on;
    if (!enabled) stopSlurp();
  }

  function isEnabled() {
    return enabled;
  }

  global.DrinkAudio = {
    ensure,
    startSlurp,
    stopSlurp,
    bubble,
    emptyFinish,
    click,
    setEnabled,
    isEnabled,
  };
})(window);
