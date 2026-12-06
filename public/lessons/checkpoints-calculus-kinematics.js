/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Differentiation", "Calculus method giving the exact instantaneous gradient at any point on a curve"], ["Gradient of a curve", "Steepness of a bending curve, changing at every point rather than staying fixed"], ["d y by d x", "Formula from differentiation giving the exact instantaneous gradient on a curve"]],
      qs: [
        { q: "What does differentiation (dy/dx) find for a curve?", o: ["The single fixed gradient shared by every point on the curve", "The exact instantaneous gradient at any point on the curve", "The total area enclosed underneath the curve", "The midpoint between the curve's x-intercepts"], a: 1, e: "Unlike a straight line with one fixed gradient, a curve bends everywhere, so dy/dx gives its exact instantaneous gradient at any point." },
        { q: "A student is analysing a curved graph y = x³ − 4x and a particle with cubic displacement s = t³ − 6t² + 9t. Which approach is valid?", o: ["Use one fixed gradient for the entire curve, just like a straight line", "Use SUVAT (v = u + at) directly on the cubic displacement formula", "Use differentiation to find the curve's instantaneous gradient and the particle's motion", "Differentiate the numerator and denominator separately whenever a fraction appears"], a: 2, e: "Curves change steepness at every point and cubic displacement cannot use SUVAT, so differentiation is required for instantaneous gradients and particle motion." }
      ]
    },
    powerrule: {
      title: "Differentiating powers of x",
      words: [["Derivative", "Limit of a secant chord's gradient as the gap approaches zero"], ["Power rule", "Multiply by the current power, then subtract one from the power"], ["Derivative of a constant", "Any standalone constant differentiates to zero because its line is horizontal"], ["Expand, Split, Index", "Expand brackets, split fractions, and write roots or reciprocals in index form first"], ["Negative and root indices", "Rewrite reciprocals as negative powers and square roots as power one half first"]],
      qs: [
        { q: "Before differentiating a fraction like y = (x³ − 4)/x² or a root like 6√x, what must you do first?", o: ["Split the fraction or rewrite roots in index form axⁿ, then apply the power rule", "Differentiate the numerator and denominator separately, then simplify", "Add 1 to every negative power so that all indices become positive", "Keep any standalone constant unchanged and differentiate only the x terms"], a: 0, e: "By E–S–I (Expand, Split, Index), rewrite every term in index form axⁿ first, then apply the power rule where standalone constants vanish to 0." },
        { q: "Given y = (x⁴ − 6)/x², what is dy/dx?", o: ["2x²", "2x − 12/x³", "2x + 12/x", "2x + 12/x³"], a: 3, e: "Split first to y = x² − 6x⁻², then apply the power rule: (−2)(−6) = +12 and −2 − 1 = −3, giving dy/dx = 2x + 12/x³." }
      ]
    },
    tangents: {
      title: "Gradients, tangents & normals",
      words: [["Tangent", "Straight line touching a curve with the curve's exact gradient at that point"], ["Normal", "Straight line passing through a point at ninety degrees to the tangent"], ["Perpendicular gradients", "Tangent gradient times normal gradient equals negative one; use the negative reciprocal"], ["Constant numerical gradient", "Substitute x into the derivative first so the line gradient is a number"], ["Finding coordinates from gradient", "Solve derivative equals target gradient for x, then substitute into original y"]],
      qs: [
        { q: "If the tangent to a curve at a point has non-zero gradient m, what is the gradient of the normal at that point?", o: ["m", "−m", "−1/m", "1/m"], a: 2, e: "The normal cuts the tangent perpendicularly at 90°, so their gradients satisfy m × m_N = −1, giving the negative reciprocal −1/m." },
        { q: "What is the equation of the normal to the curve y = x² − 2x + 5 at x = 2?", o: ["y = −(1/2)x + 6", "y = 2x + 1", "y = (1/2)x + 4", "y = −2x + 9"], a: 0, e: "At x = 2, y = 5 and dy/dx = 2x − 2 gives m_T = 2, so the normal has gradient m_N = −1/2, giving y − 5 = −(1/2)(x − 2), or y = −(1/2)x + 6." }
      ]
    },
    stationary: {
      title: "Stationary points & second derivative",
      words: [["Stationary point", "Point on a curve where the tangent is horizontal and gradient equals zero"], ["Second derivative", "Result of differentiating a function twice, measuring how fast the gradient changes"], ["Local maximum", "Peak where gradient goes positive to negative; proved when second derivative is negative"], ["Local minimum", "Trough where gradient goes negative to positive; proved when second derivative is positive"], ["Gradient sign test", "Checks gradient signs either side of a stationary point to classify its nature"]],
      qs: [
        { q: "At a stationary point where dy/dx = 0, what does a negative second derivative (d²y/dx² < 0) prove?", o: ["The point is a local minimum", "The point is a local maximum", "The curve crosses the x-axis at that point", "The stationary point is neither a maximum nor a minimum"], a: 1, e: "When d²y/dx² < 0, the gradient is decreasing through zero (+ → 0 → −), forming a peak (local maximum)." },
        { q: "For the curve y = x³ − 12x + 4, what are the coordinates and nature of the stationary point where x > 0?", o: ["(2, 0), local minimum", "(2, −12), local maximum", "(4, 20), local minimum", "(2, −12), local minimum"], a: 3, e: "Setting dy/dx = 3x² − 12 = 0 gives x = 2 (for x > 0); substituting into original y gives y = 8 − 24 + 4 = −12, and d²y/dx² = 6(2) = 12 > 0 proves a local minimum." }
      ]
    },
    optimisation: {
      title: "Calculus optimisation",
      words: [["Optimisation", "Using calculus to maximise or minimise a real quantity under a constraint"], ["Constraint equation", "Fixed limit such as perimeter or surface area used to eliminate a second variable"], ["Four step optimisation", "Eliminate second variable, differentiate, solve derivative equals zero, then answer and justify"], ["Rejecting impossible roots", "Discarding zero or negative lengths that cannot exist in a real measurement"], ["Show that steps", "Write the constraint and every substitution step clearly without skipping intermediate algebra"]],
      qs: [
        { q: "In the four-step calculus optimisation method, what must you do BEFORE differentiating a formula like V = x²h?", o: ["Use the given constraint to eliminate the second variable so V is in terms of x only", "Differentiate x² and h separately and add the results together", "Set V = 0 and solve for x to find the maximum value", "Keep negative values of x as well as positive ones so both give maximum volumes"], a: 0, e: "Step 1 of calculus optimisation is using the constraint (like surface area or perimeter) to express the target quantity in one variable before differentiating." },
        { q: "The volume of a container (in cm³) is V = 48x − x³ for x > 0. What is the maximum volume of the container?", o: ["4 cm³", "128 cm³", "192 cm³", "256 cm³"], a: 1, e: "Setting dV/dx = 48 − 3x² = 0 gives x = 4 (since x > 0, with d²V/dx² = −24 < 0); substituting back gives maximum V = 48(4) − 4³ = 192 − 64 = 128 cm³." }
      ]
    },
    kinematics: {
      title: "Kinematics & reversals",
      words: [["Velocity from displacement", "Velocity equals derivative of displacement with respect to time"], ["Acceleration from velocity", "Acceleration equals derivative of velocity with respect to time"], ["Instantaneous rest", "Moment when velocity equals zero and a particle may change direction"], ["Speed", "Magnitude of velocity, which is always zero or positive"], ["Total distance travelled", "Sum of absolute leg lengths split at every reversal where velocity equals zero"], ["When SUVAT fails", "SUVAT only works for constant acceleration; varying acceleration requires differentiation"]],
      qs: [
        { q: "In kinematics, which equation represents a particle at instantaneous rest?", o: ["s = 0", "t = 0", "v = ds/dt = 0", "a = dv/dt = 0"], a: 2, e: "Instantaneous rest always means velocity v = ds/dt = 0 (whereas t = 0 is initially, s = 0 is at the origin O, and a = 0 gives max or min velocity)." },
        { q: "A particle has displacement s = 12t − t³ metres for t ≥ 0. What is the total distance travelled between t = 0 and t = 3?", o: ["9 m", "16 m", "25 m", "23 m"], a: 3, e: "Velocity v = 12 − 3t² = 0 gives a reversal at t = 2 s; with s(0) = 0, s(2) = 16, and s(3) = 9, total distance is |16 − 0| + |9 − 16| = 16 + 7 = 23 m." }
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
