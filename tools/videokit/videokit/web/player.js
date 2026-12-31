/* videokit narration player: an Audio on/off switch and a play/pause
   button for the current step. It watches the page's own narration text,
   works out which step is showing, and plays the recording of Amy: on a website
   from the shared voices site, on your own computer from audio/step-N.m4a
   beside the page. Without a recording she reads the step inside the browser
   (amy.js, loaded before this script). The list beside the switch also has the
   computer's own voices.
   A page that had an audio button of its own gets this one instead. */
(function () {
  "use strict";
  var STEPS = __VK_STEPS__;
  var CLIPS = __VK_CLIPS__, FROM = "__VK_FROM__";
  var norm = function (s) { return String(s || "").replace(/\s+/g, " ").trim(); };
  // "J D K" is written so for the voice. The page shows JDK.
  var joined = function (s) { return norm(s).replace(/\b[A-Z](?: [A-Z]\b)+/g, function (m) { return m.replace(/ /g, ""); }); };
  var box = document.getElementById("narration") || document.querySelector(".narration");
  if (!box || !STEPS.length) return;

  // An older page has a button and a note for its own clips. They stay in the page, silent and out of sight.
  ["audio", "audio-note"].forEach(function (id) {
    var old = document.getElementById(id);
    if (!old) return;
    old.style.display = "none";
    old.addEventListener("click", function (e) { e.stopImmediatePropagation(); }, true);
  });
  var current = null, step = -1, on = true;
  try { on = localStorage.getItem("vk-narration") !== "off"; } catch (e) {}
  var amy = window.amySpeech || null, synth = amy || window.speechSynthesis || null, spoken = null, readUntil = 0;
  var atHome = !/^https?:$/.test(location.protocol) || /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (amy) amy.lazy = true;

  // Remember whichever clip the page (or this script) last started.
  var realPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    // While the UX layer jumps across several steps, nothing speaks.
    if (window.vkQuiet) return Promise.resolve();
    if (current && current !== this) { try { current.pause(); } catch (e) {} }
    current = this;
    this.addEventListener("play", label);
    this.addEventListener("pause", label);
    this.addEventListener("ended", label);
    var p = realPlay.apply(this, arguments);
    label();
    return p;
  };

  // Lets a page's Play button wait for the step's narration to finish.
  // A paused clip counts as well: the page must not run on without it.
  // With the audio off it waits as long as reading the text takes.
  window.vkSpeaking = function () {
    return !!(current && !current.ended) || !!spoken || (!on && Date.now() < readUntil);
  };

  // A page that goes on after a fixed time does not know about the voice: its timers wait for the end of the step.
  if (!__VK_WAITS__) {
    var realTimeout = window.setTimeout, realClear = window.clearTimeout, realInterval = window.setInterval, held = {};
    window.setTimeout = function (fn, ms) {
      if (typeof fn !== "function" || !(ms >= 1000)) return realTimeout.apply(window, arguments);
      var id = realTimeout.call(window, function check() {
        if (window.vkSpeaking()) { held[id] = realTimeout.call(window, check, 200); return; }
        delete held[id];
        fn();
      }, ms);
      return id;
    };
    window.clearTimeout = function (id) {
      if (held[id]) { realClear.call(window, held[id]); delete held[id]; }
      realClear.call(window, id);
    };
    window.setInterval = function (fn, ms) {
      if (typeof fn !== "function" || !(ms >= 1000)) return realInterval.apply(window, arguments);
      return realInterval.call(window, function () { if (!window.vkSpeaking()) fn(); }, ms);
    };
  }

  var bar = document.querySelector(".controls") || box.parentNode;
  function button(id, text) {
    var b = document.createElement("button");
    b.id = id; b.type = "button"; b.textContent = text;
    bar.appendChild(b);
    return b;
  }
  var narrBtn = button("vk-narration", "");
  var stepBtn = button("vk-step-audio", "");
  var list = null;
  if (amy) {
    list = document.createElement("select");
    list.id = "vk-voice";
    list.setAttribute("aria-label", "Voice of the narration");
    list.title = "Voice of the narration";
    list.style.cssText = "font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:8px;padding:5px 8px;max-width:11em";
    bar.appendChild(list);
    var voices = function () {
      var chosen = amy.chosen();
      list.textContent = "";
      amy.getVoices().forEach(function (v) {
        var o = new Option(v.name, v.name, false, v === chosen || !!chosen && v.name === chosen.name);
        o.style.color = "#0f172a"; o.style.background = "#fff";
        list.appendChild(o);
      });
      if (step >= 0) amy.prepare(norm(STEPS[step]), 1);
    };
    list.addEventListener("change", function () {
      var talking = !!spoken || !!(current && !current.ended && !current.paused);
      amy.choose(amy.getVoices().filter(function (v) { return v.name === list.value; })[0]);
      if (talking) { stop(); play(step); }
    });
    amy.onvoiceschanged = voices;
  }
  var note = document.createElement("span");
  note.id = "vk-note";
  note.style.cssText = "color:#94a3b8;font-size:.8rem;margin-left:8px";
  bar.appendChild(note);

  function stepFor(text) {
    var t = joined(text);
    for (var i = 0; i < STEPS.length; i++) {
      var s = joined(STEPS[i]);
      if (s && t.indexOf(s.slice(0, 60)) !== -1) return i;
    }
    return -1;
  }
  function stop() {
    if (current) { try { current.pause(); } catch (e) {} }
    current = null;
    if (spoken) { spoken = null; synth.cancel(); }
    label();
  }
  // Amy or a voice of the computer, for a page whose clips are not there.
  function speak(i) {
    if (!synth) {
      note.textContent = "Narration audio not found, and this browser has no voice of its own.";
      return;
    }
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {      // no sound before the first click
      note.textContent = "Click Play step to hear this step.";
      return;
    }
    var u = amy ? { text: norm(STEPS[i]), voice: amy.chosen(), rate: 1 } : new SpeechSynthesisUtterance(norm(STEPS[i]));
    if (amy) u.onstart = function () { if (i + 1 < STEPS.length) amy.prepare(norm(STEPS[i + 1]), 1); };
    else { u.lang = "en-US"; u.rate = 0.85; }
    u.onend = u.onerror = function () { if (spoken === u) { spoken = null; label(); } };
    spoken = u;
    note.textContent = "";
    synth.cancel(); synth.resume(); synth.speak(u);
    label();
  }
  function play(i, again) {
    if (i < 0) return;
    if (amy && !(amy.chosen() || {}).amy) return speak(i);                   // the recordings are Amy's
    var own = "__VK_AUDIO_DIR__/step-" + (i + 1) + ".m4a", web = FROM + CLIPS[i] + ".m4a";
    var a = new Audio(atHome === !again ? own : web);
    a.play().then(function () { note.textContent = ""; }, function (e) {
      if (current !== a) return;                 // stopped, or another step by now
      if (e && e.name === "NotAllowedError") {
        note.textContent = "Click Play step to hear this step.";
        current = null;
      } else { current = null; if (again) speak(i); else play(i, true); }
      label();
    });
  }
  function label() {
    if (narrBtn) narrBtn.textContent = (on ? "🔊 Audio: on" : "🔇 Audio: off");
    if (narrBtn) narrBtn.setAttribute("aria-pressed", String(on));
    if (narrBtn) narrBtn.title = on ? "Turn the narration off" : "Turn the narration on";
    var playing = spoken ? !synth.paused : current && !current.paused && !current.ended;
    var paused = spoken ? synth.paused : current && current.paused && !current.ended;
    stepBtn.textContent = playing ? "⏸ Pause step" : paused ? "▶ Resume step" : "▶ Play step";
    stepBtn.disabled = step < 0;
  }

  if (narrBtn) narrBtn.addEventListener("click", function () {
    on = !on;
    try { localStorage.setItem("vk-narration", on ? "on" : "off"); } catch (e) {}
    if (on) { if (step >= 0) play(step); } else stop();
    label();
  });
  stepBtn.addEventListener("click", function () {
    if (spoken) {
      if (synth.paused) synth.resume(); else synth.pause();
      setTimeout(label, 150);
    } else if (current && !current.ended) {
      if (current.paused) current.play(); else current.pause();
    } else play(step);
  });

  // The page's own Play / Pause button pauses and resumes the voice too.
  var pagePlay = document.getElementById("play");
  if (pagePlay) pagePlay.addEventListener("click", function () {
    var pausing = /pause/i.test(pagePlay.textContent);
    if (spoken) { if (pausing) synth.pause(); else synth.resume(); setTimeout(label, 150); }
    else if (current && !current.ended && current.paused !== pausing) { if (pausing) current.pause(); else current.play(); }
  }, true);

  function tidy(node) {
    [].forEach.call(node.childNodes, function (n) {
      if (n.nodeType === 1) tidy(n);
      else if (n.nodeType === 3 && /\b[A-Z] [A-Z]\b/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/\b[A-Z](?: [A-Z]\b)+/g, function (m) { return m.replace(/ /g, ""); });
    });
  }
  function changed() {
    tidy(box);
    var i = stepFor(box.textContent);
    if (i === step) return;
    step = i;
    window.vkStep = i;
    readUntil = i < 0 ? 0 : Date.now() + norm(STEPS[i]).split(" ").length * 330;
    if (!window.vkQuiet) { stop(); if (on) play(i); }
    label();
    try { document.dispatchEvent(new CustomEvent("vk:step", { detail: i })); } catch (e) {}
  }
  // After a jump, speak the step that is now showing (if narration is on).
  window.vkReplay = function () { stop(); if (on) play(step); };
  window.vkStepCount = STEPS.length;
  window.vkStepTexts = STEPS;
  new MutationObserver(changed).observe(box, { childList: true, subtree: true, characterData: true });
  window.addEventListener("pagehide", stop);
  changed();
  if (list) voices();
  label();
})();
