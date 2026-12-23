/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Inside-bracket shift", "Changes inside the function bracket act oppositely, so adding moves left."], ["Inverse function", "Reverses the original function; never the reciprocal one divided by f of x."], ["Gauss pairing", "Fast pairing method to sum numbers from 1 to 100, giving 5,050."], ["Excluded domain value", "An illegal input value that must be left out of a function's domain."], ["Term count n", "Number of terms in a sequence; cannot be negative or a decimal."]],
      qs: [
        { q: "What does the notation f⁻¹(x) represent?", o: ["The reciprocal 1 / f(x)", "The inverse function that reverses f(x)", "The function shifted 1 unit left", "The negative function −f(x)"], a: 1, e: "f⁻¹(x) denotes the inverse function that reverses f, never the reciprocal 1 / f(x)." },
        { q: "A point (4, 7) lies on y = f(x). Where does this point move on y = f(x + 3)?", o: ["(7, 7)", "(4, 10)", "(1, 7)", "(4, 4)"], a: 2, e: "Changes inside the bracket act oppositely on x, sliding (4, 7) left by 3 units to (1, 7)." }
      ]
    },
    series: {
      title: "Arithmetic series & quadratic sequences",
      words: [["Arithmetic sequence", "Starts at a and adds a constant common difference d each step."], ["Arithmetic nth term", "Formula u n equals a, plus d times the bracket n minus 1."], ["Arithmetic series sum", "Half n times the whole of: two a plus d times the bracket n minus 1."], ["Valid term count n", "When solving a sum equation for n, keep only a positive integer."], ["Second difference", "Constant change between first differences in a quadratic sequence; always equals two a."], ["Quadratic nth term", "Find a from half the second difference, subtract a n squared, then add remainder."]],
      qs: [
        { q: "In a quadratic sequence an² + bn + c, what does the constant second difference equal?", o: ["2a", "a", "a + b", "2b"], a: 0, e: "The constant second difference of an² + bn + c always equals 2a, so halve it to find a." },
        { q: "An arithmetic series has first term a = 6 and common difference d = 4. What is the sum of the first 10 terms, S₁₀?", o: ["210", "260", "480", "240"], a: 3, e: "Using Sₙ = (n/2)(2a + (n − 1)d), S₁₀ = 5(12 + 36) = 5 × 48 = 240." }
      ]
    },
    functions: {
      title: "Domain, composite & inverse functions",
      words: [["Domain", "The set of all valid input values for a function."], ["Range", "The set of outputs of a function, written using f of x or y."], ["Excluded domain values", "Inputs that make a denominator zero or put a negative inside a square root."], ["Composite function", "Chains two functions inside-out; apply the function hugging x first."], ["Inverse function", "Reverses f by swapping x and y; reflects the graph in y equals x."], ["Inverse shortcut", "To solve f inverse of x equals k, calculate x equals f of k."]],
      qs: [
        { q: "Which statement is ALWAYS true about an inverse function f⁻¹(x)?", o: ["f⁻¹(x) is always equal to 1 / f(x)", "Its graph reflects y = f(x) in the x-axis", "The domain of f⁻¹ equals the range of f", "The domain of f⁻¹ is always x ≥ 0"], a: 2, e: "Swapping x and y reflects y = f(x) across y = x and exchanges inputs with outputs, so Domain(f⁻¹) = Range(f)." },
        { q: "Given f(x) = 3x − 5 and g(x) = x² + 2, what is the value of fg(−3)?", o: ["28", "−26", "198", "22"], a: 0, e: "Apply g first (inside-out): g(−3) = (−3)² + 2 = 11, then f(11) = 3(11) − 5 = 28." }
      ]
    },
    quadratics: {
      title: "Quadratics, turning points & normals",
      words: [["Four quadratic landmarks", "Shape, y-intercept, roots, and turning point needed to sketch a parabola."], ["Turning point", "Vertex found by completing the square: flip sign inside bracket, keep outside sign."], ["Perpendicular gradients", "Their product equals minus 1; flip the fraction and switch the sign."], ["Normal to a curve", "Straight line meeting the tangent at a right angle at the point of contact."], ["Point-slope form", "Line equation: y minus y one equals gradient m times x minus x one."], ["Perpendicular bisector", "Line through a segment's midpoint with the negative reciprocal of its gradient."]],
      qs: [
        { q: "What relationship holds between the gradients m₁ and m₂ of two perpendicular non-vertical lines?", o: ["m₁ + m₂ = 0", "m₁m₂ = 1", "m₁ = m₂", "m₁m₂ = −1"], a: 3, e: "Two perpendicular non-vertical lines have gradients with product −1, so each is the negative reciprocal of the other." },
        { q: "What are the coordinates of the turning point of y = 3x² + 12x + 5?", o: ["(−2, 1)", "(−2, −7)", "(2, −7)", "(2, 1)"], a: 1, e: "Completing the square gives y = 3[(x + 2)² − 4] + 5 = 3(x + 2)² − 7, so the turning point is (−2, −7)." }
      ]
    },
    curves: {
      title: "Cubic, reciprocal & exponential graphs",
      words: [["Asymptote", "A line that a curve approaches closer and closer without ever touching."], ["Cubic graph", "S-shaped curve with up to three roots and two turning points; drawn smoothly."], ["Repeated root", "A squared bracket factor causes a cubic graph to bounce off the x-axis."], ["Shifted reciprocal", "Has vertical asymptote where denominator is zero and horizontal asymptote at the added constant."], ["Exponential graph", "Growth or decay curve with y-intercept a and horizontal asymptote y equals zero."], ["Graphical equation solve", "Rearrange target equation to match the plotted curve, draw the line, read x-coordinates."]],
      qs: [
        { q: "What are the two asymptotes of the shifted reciprocal graph y = k/(x − p) + q?", o: ["x = −p and y = q", "x = p and y = −q", "x = p and y = q", "x = 0 and y = 0"], a: 2, e: "Division by zero gives vertical asymptote x = p, and for large x the fraction tends to 0 giving horizontal asymptote y = q." },
        { q: "You have plotted y = x³ − 5x + 1. Which straight line should you draw on the same axes to solve x³ − 8x − 3 = 0?", o: ["y = −3x − 4", "y = 3x − 4", "y = −3x + 4", "y = 3x + 4"], a: 3, e: "Add 3x + 4 to both sides of x³ − 8x − 3 = 0 to get x³ − 5x + 1 = 3x + 4, so draw y = 3x + 4." }
      ]
    },
    transforms: {
      title: "Transformations of graphs",
      words: [["IHO and OVO", "Inside Horizontal Opposite for x; Outside Vertical Obeys directly for y."], ["Reflection in the x-axis", "Minus f of x negates y-coordinates, reflecting the graph across the x-axis."], ["Reflection in the y-axis", "f of minus x negates x-coordinates, reflecting the graph across the y-axis."], ["Vertical stretch", "k times f of x stretches parallel to the y-axis, multiplying y by k."], ["Horizontal stretch", "f of k x stretches horizontally by one over k, dividing x by k."], ["Translation by column vector", "Precise exam wording for a graph shift; never just write shifted."]],
      qs: [
        { q: "Which transformation maps y = f(x) onto y = −f(x)?", o: ["Reflection in the x-axis", "Reflection in the y-axis", "Rotation of 180° about the origin", "Translation 1 unit down"], a: 0, e: "Outside minus negates every y-coordinate from (x, y) to (x, −y), reflecting the graph in the x-axis." },
        { q: "Point P(−3, 8) lies on y = f(x). What are the coordinates of the corresponding point on y = 2f(x − 5) + 1?", o: ["(−8, 17)", "(2, 17)", "(2, 18)", "(−8, 18)"], a: 1, e: "Inside x − 5 = −3 gives x = 2 (right 5), and outside y = 2(8) + 1 = 17, giving (2, 17)." }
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
