/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Obtuse angle", "An angle between 90 degrees and 180 degrees, larger than an acute angle."], ["Exact surd", "Unrounded root form, such as root three over two for sine 60 degrees."], ["Trig wave symmetry", "Across 0 to 360 degrees, waves hit most heights twice, hiding second angles."], ["Clean 2D triangle", "A flat triangle extracted from a complex diagram to solve Higher trig problems."]],
      qs: [
        { q: "According to Dr Tan, what are the two core habits needed for Higher trigonometry?", o: ["Rounding early to two decimal places and trusting the calculator output", "Extracting a clean 2D triangle and checking symmetry for hidden angles", "Measuring every angle from the vertical and sketching 3D solids in your head", "Using decimals instead of surds and ignoring angles above 90°"], a: 1, e: "Dr Tan states that Higher trig relies on extracting a clean 2D triangle and checking symmetry for hidden angles." },
        { q: "A question states that an angle is obtuse, and pressing sin⁻¹ on your calculator gives 48.2°. Why must 48.2° NOT be your final answer?", o: ["Because 48.2° must always be written as an exact surd instead of a decimal", "Because trig waves only reach each height once across 0°–360°", "Because 48.2° is acute (under 90°), whereas calculators hide the second angle from wave symmetry", "Because inverse sine only works in 3D triangles, not 2D triangles"], a: 2, e: "An obtuse angle must be over 90°, so 48.2° is acute and you must check wave symmetry for the hidden obtuse angle." }
      ]
    },
    exact: {
      title: "Exact trig surds & elevation",
      words: [["SOHCAHTOA", "Sine is opposite over hypotenuse, cosine adjacent over hypotenuse, tangent opposite over adjacent."], ["Exact reference triangles", "Isosceles right triangle gives 45 degrees; bisected equilateral triangle gives 30 and 60 degrees."], ["Root Ladder", "Sine climbs root 0 to root 4 all over 2; cosine counts backwards."], ["Angle of elevation", "Angle measured upwards from the horizontal line to an object above."], ["Angle of depression", "Angle measured downwards from the horizontal, equal to the alternate angle of elevation."]],
      qs: [
        { q: "How is an angle of depression always measured, and how does it relate to the angle of elevation?", o: ["Downwards from the horizontal, equal to the alternate angle of elevation", "Downwards from the vertical cliff, equal to the alternate angle of elevation", "Upwards from the horizontal, equal to 90° minus the angle of elevation", "Downwards from the vertical cliff, equal to 180° minus the angle of elevation"], a: 0, e: "Angles of depression are measured downwards from the horizontal, making them equal alternate angles to elevation." },
        { q: "Without a calculator, what is the exact value of 2 cos 60° + (sin 45°)²?", o: ["5/4", "2", "1 + √2/2", "3/2"], a: 3, e: "Substitute cos 60° = 1/2 and sin 45° = √2/2: 2(1/2) + (√2/2)² = 1 + 2/4 = 3/2." }
      ]
    },
    threed: {
      title: "3D Pythagoras & shadow angles",
      words: [["3D Pythagoras", "Space diagonal equals square root of length squared plus width squared plus height squared."], ["Orthogonal projection", "Straight-down shadow of a line onto a plane formed by dropping a perpendicular."], ["Line-to-plane angle", "The angle between a 3D line and its orthogonal shadow on that plane."], ["Pyramid sloping edge angle", "Angle to the base uses the half-diagonal from centre to base corner."], ["Pyramid sloping face angle", "Angle to the base uses centre to edge midpoint at 90 degrees."], ["Unrounded intermediate values", "Store exact surds in calculator memory to stop final angles drifting outside tolerance."]],
      qs: [
        { q: "In a right square-based pyramid VABCD with base centre O, which base segment do you use to find the angle between sloping FACE VBC and base ABCD?", o: ["The full base diagonal AC from corner A to corner C", "The distance OM from centre O to the midpoint M of edge BC", "The half-diagonal OC from centre O to corner C", "The full base edge BC along the bottom of the face"], a: 1, e: "For a sloping face VBC, drop to the midpoint M of edge BC at 90° and use OM in right triangle VOM." },
        { q: "A cuboid measures 8 cm long, 6 cm wide and 24 cm tall. What is the exact length of its space diagonal?", o: ["34 cm", "38 cm", "26 cm", "676 cm"], a: 2, e: "Using d = √(l² + w² + h²), d = √(8² + 6² + 24²) = √(64 + 36 + 576) = √676 = 26 cm." }
      ]
    },
    sinerule: {
      title: "Sine Rule & the obtuse trap",
      words: [["Complete opposite pair", "A known angle and its opposite side, signalling you should use the Sine Rule."], ["Sine Rule for sides", "Side a over sine A equals side b over sine B, unknown on top."], ["Sine Rule for angles", "Sine A over side a equals sine B over side b, unknown on top."], ["Ambiguous case", "When SSA forms two valid triangles, with the unknown angle acute or obtuse."], ["Obtuse sine supplement", "Sine of 180 minus theta equals sine theta; subtract acute angles from 180 degrees."]],
      qs: [
        { q: "When should you use the Sine Rule in a non-right-angled triangle, and where should you place the unknown?", o: ["When you know all three sides (SSS), with the unknown in the denominator", "When you know two sides and the included angle (SAS), with the unknown on top", "Only when the triangle contains a 90° angle, with the hypotenuse on top", "When you know a complete opposite angle–side pair plus one piece, with the unknown on top"], a: 3, e: "Use the Sine Rule when you have a complete opposite angle–side pair plus one piece, placing the unknown on top." },
        { q: "Using the Sine Rule on triangle PQR gives an acute calculator value of 41.5° for angle R. Given that angle R is obtuse, what is angle R?", o: ["138.5°", "131.5°", "48.5°", "318.5°"], a: 0, e: "Since sin(180° − θ) = sin θ, subtract the acute angle from 180°: 180° − 41.5° = 138.5°." }
      ]
    },
    cosarea: {
      title: "Cosine Rule & triangle area",
      words: [["SAS and SSS", "Two sides with included angle, or three sides, when you use the Cosine Rule."], ["Cosine Rule for a side", "a squared equals b squared plus c squared minus two b c cosine A."], ["Cosine Rule for an angle", "Cosine A equals b squared plus c squared minus a squared, over two b c."], ["Largest angle rule", "In any triangle, the largest angle always lies opposite the longest side."], ["Triangle area formula", "Area equals half a b sine C, where C is the included angle."]],
      qs: [
        { q: "In the triangle area formula Area = ½ab sin C, what MUST be true about angle C?", o: ["Angle C must be a 90° right angle", "Angle C must be opposite side a", "Angle C must be the included angle sandwiched between sides a and b", "Angle C must be the largest angle in the triangle"], a: 2, e: "In Area = ½ab sin C, angle C must be the included angle sandwiched between sides a and b (an SAS pair)." },
        { q: "In triangle PQR, PQ = 3 cm, PR = 5 cm and angle QPR = 120° (with cos 120° = −1/2). What is the exact length of QR?", o: ["√19 cm", "7 cm", "√34 cm", "49 cm"], a: 1, e: "QR² = 3² + 5² − 2(3)(5)(−1/2) = 9 + 25 + 15 = 49, so QR = √49 = 7 cm." }
      ]
    },
    beargraphs: {
      title: "Bearings & trig graphs",
      words: [["Three-figure bearing", "Angle measured clockwise from North, written with three digits from the starting point."], ["Back-bearing", "Reverse bearing between two points, differing by 180 degrees via parallel North lines."], ["Period", "One full wave cycle: 360 degrees for sine and cosine, 180 degrees for tangent."], ["Asymptote", "Line a curve nears forever without touching, at 90 and 270 degrees for tangent."], ["Graph symmetry pairs", "Sine uses 180 minus x, cosine 360 minus x, and tangent x plus 180."], ["CAST rule", "Quadrant sign guide: All, Sine, Tangent, Cosine positive across the four 90-degree quadrants."]],
      qs: [
        { q: "What is the period of y = tan x, and where are its vertical asymptotes on 0° ≤ x ≤ 360°?", o: ["Period 180°, with vertical asymptotes at x = 90° and x = 270°", "Period 360°, with vertical asymptotes at x = 90° and x = 270°", "Period 180°, with vertical asymptotes at x = 0°, 180° and 360°", "Period 360°, with no vertical asymptotes because −1 ≤ y ≤ 1"], a: 0, e: "The graph y = tan x has period 180° and vertical asymptotes at x = 90° and x = 270°." },
        { q: "The bearing of town B from town A is 254°. What is the three-figure bearing of town A from town B?", o: ["74°", "106°", "434°", "074°"], a: 3, e: "Back-bearings differ by 180°, so 254° − 180° = 74°, written with three digits as 074°." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
