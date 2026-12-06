/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Dividing by x", "Assumes x is not zero, wiping out the valid root x equals zero."], ["Pairing intersections", "Check each paired coordinate lies on the line, avoiding fake circle points."], ["Impossible inequality chain", "A single chain claiming a number satisfies two contradictory inequalities at once."]],
      qs: [
        { q: "Why is dividing both sides of x² = 5x by x a mistake?", o: ["It creates an extra negative root that does not work", "It assumes x ≠ 0 and wipes out the valid root x = 0", "It turns the quadratic equation into a cubic equation", "It only works when the right-hand side is negative"], a: 1, e: "Dividing by x assumes x ≠ 0, which wipes out the valid solution x = 0 since 0² = 5(0)." },
        { q: "At x = −3, the circle x² + y² = 13 gives y = 2 and y = −2. Which point actually lies on the line y = x + 1?", o: ["(−3, −2)", "(−3, 2)", "(−3, 4)", "Both (−3, 2) and (−3, −2)"], a: 0, e: "Substituting x = −3 into y = x + 1 gives y = −2, so (−3, −2) lies on the line while (−3, 2) is a fake point." }
      ]
    },
    quadratics: {
      title: "Quadratics & disguised quadratics",
      words: [["Zero-product property", "If A times B equals zero, then A equals zero or B equals zero."], ["Quadratic formula", "Minus b plus or minus square root of b squared minus 4ac, over 2a."], ["Discriminant", "b squared minus 4ac: positive means two roots, zero one repeated, negative none."], ["Completing the square", "Method best for exact surd roots when a equals one and b is even."], ["Disguised quadratic", "An equation turned quadratic by substituting u, then undoing the substitution at the end."], ["Explicit substitution", "Show numbers substituted into the quadratic formula; bare calculator roots score zero."]],
      qs: [
        { q: "What does a discriminant of b² − 4ac = 0 tell you about a quadratic equation?", o: ["It has two distinct real roots and crosses the x-axis twice", "It has no real roots and misses the x-axis completely", "Its roots must both be equal to zero", "It has one repeated real root and touches the x-axis as a tangent"], a: 3, e: "When Δ = b² − 4ac = 0, the quadratic has 1 repeated real root, so its parabola touches the x-axis as a tangent." },
        { q: "What are all real solutions to the disguised quadratic x⁴ − 10x² + 9 = 0?", o: ["x = 1 or x = 9", "x = 1 or x = 3", "x = ±1 or x = ±3", "x = ±1 or x = ±9"], a: 2, e: "Letting u = x² gives (u − 1)(u − 9) = 0, so x² = 1 or x² = 9, giving x = ±1 or x = ±3." }
      ]
    },
    fractions: {
      title: "Equations with algebraic fractions",
      words: [["Clearing denominators", "Multiply every term on both sides, including constants, by the denominators' lowest common multiple."], ["Excluded values", "Values of x that make any original denominator zero and can never be solutions."], ["Factorise denominators first", "Factorise quadratic denominators first so the lowest common multiple stays quadratic, not cubic."], ["Guarding minus signs", "Keep brackets after a subtraction sign before expanding so negative terms flip sign correctly."], ["Extraneous root", "A root from clearing fractions that makes an original denominator zero, so reject it."]],
      qs: [
        { q: "Why should you factorise a quadratic denominator like x² − 9 before finding the LCM?", o: ["So you do not need to multiply constants on the right-hand side", "So excluded values automatically become valid solutions", "So the LCM stays quadratic instead of creating an unnecessary cubic", "So every minus sign cancels out before expanding"], a: 2, e: "Factorising x² − 9 = (x − 3)(x + 3) exposes shared factors so your LCM stays quadratic rather than cubic." },
        { q: "After multiplying every term of 5/(x − 1) − 3/(x + 2) = 2 by (x − 1)(x + 2) and expanding the left side, what do you get?", o: ["5x + 10 − 3x + 3 = 2(x − 1)(x + 2)", "5x + 10 − 3x − 3 = 2(x − 1)(x + 2)", "5x + 10 − 3x + 3 = 2", "5x + 10 − 3x − 3 = 2"], a: 0, e: "Multiply every term including 2 by (x − 1)(x + 2) to get 5(x + 2) − 3(x − 1) = 2(x − 1)(x + 2), where −3(−1) = +3." }
      ]
    },
    linear: {
      title: "Linear simultaneous equations",
      words: [["Simultaneous solution", "The exact intersection point where two straight lines cross and both equations hold."], ["Elimination method", "Align both equations, match one variable's coefficient, then add or subtract to cancel it."], ["DSA and SSS", "For the matched variable, different signs add while same signs subtract to eliminate it."], ["Substitution method", "Best when one linear equation already isolates y or x on one side."], ["Unused equation check", "Plug your final x and y pair into the other original equation to verify."]],
      qs: [
        { q: "In the elimination method, what does the DSA / SSS rule tell you to check?", o: ["The signs of the constants on the right-hand side", "The signs of the matched variable: Different Signs Add, Same Signs Subtract", "Whether both equations have positive x-coefficients first", "Whether both straight lines have the same gradient"], a: 1, e: "Check only the signs of the matched coefficient: Different Signs Add (DSA) and Same Signs Subtract (SSS)." },
        { q: "Solve the simultaneous equations 4x − 5y = 17 and 2x − 5y = 11.", o: ["(3, 1)", "(2, −1)", "(−3, 1)", "(3, −1)"], a: 3, e: "Same signs on −5y means subtract (SSS): 2x = 6 gives x = 3, then 6 − 5y = 11 gives y = −1; check: 4(3) − 5(−1) = 17." }
      ]
    },
    nonlinear: {
      title: "Linear–quadratic simultaneous",
      words: [["Non-linear substitution", "Isolate the easiest variable in the linear equation, then substitute it into the quadratic."], ["FOIL expansion", "Multiply a squared bracket by itself so you never drop the middle term."], ["Linear back-substitution", "Substitute back into the linear equation and pair coordinates explicitly to avoid fake points."], ["Secant", "A line cutting a curve at two points, where the discriminant is positive."], ["Tangent", "A line touching a curve at one point, where the discriminant equals zero."]],
      qs: [
        { q: "In a linear–quadratic simultaneous pair, why must you substitute your x-values back into the linear equation to find y?", o: ["Substituting into the quadratic can invent an extra fake y-value not on the line", "A quadratic equation can never be rearranged for y", "The linear equation always gives two y-values for each x", "Using the linear equation avoids needing to pair x and y"], a: 0, e: "Plugging x into a circle or y² equation gives ±y, inventing a fake point that does not lie on the straight line." },
        { q: "Where does the line y = x − 1 intersect the circle x² + y² = 13?", o: ["(3, −3) and (−2, 2)", "(3, 2) and (−2, 3)", "(−3, −4) and (2, 1)", "(3, 2) and (−2, −3)"], a: 3, e: "Substituting gives x² + (x − 1)² = 13, so 2x² − 2x − 12 = 0 and (x − 3)(x + 2) = 0; using y = x − 1 pairs (3, 2) and (−2, −3)." }
      ]
    },
    inequalities: {
      title: "Quadratic inequalities & regions",
      words: [["Critical values", "The roots where the quadratic equals zero and changes sign."], ["Negative flip rule", "Multiplying or dividing an inequality by a negative number reverses the inequality sign."], ["Less means linked", "With positive a, less than zero gives one connected interval between the critical values."], ["Greater means gapped", "With positive a, greater than zero gives two separate outer tails joined by or."], ["Solid and dashed lines", "Inclusive inequalities use a solid boundary line; strict inequalities use a dashed boundary line."], ["Feasible region", "The shaded zone R where every inequality holds, verified using a test point."]],
      qs: [
        { q: "When graphing linear inequalities to find a feasible region R, which boundary lines are drawn solid and which dashed?", o: ["Solid for < and >; dashed for ≤ and ≥", "Solid for horizontal lines; dashed for sloped lines", "Solid for ≤ and ≥; dashed for < and >", "Solid for positive gradients; dashed for negative gradients"], a: 2, e: "Extra ink underneath (≤, ≥) means extra ink on the line (solid); strict inequalities (<, >) use a dashed line." },
        { q: "Solve the quadratic inequality 8 + 2x − x² ≤ 0.", o: ["−2 ≤ x ≤ 4", "x ≤ −2 or x ≥ 4", "−2 ≥ x ≥ 4", "x ≤ −2 and x ≥ 4"], a: 1, e: "Multiplying by −1 flips ≤ to ≥: x² − 2x − 8 ≥ 0 factors as (x − 4)(x + 2) ≥ 0, giving two outer tails x ≤ −2 or x ≥ 4." }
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
