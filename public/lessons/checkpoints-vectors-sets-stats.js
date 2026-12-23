/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Shared point", "Parallel vectors only prove points are collinear when they also share a common point."], ["Without replacement", "Taking one item out reduces the remaining total denominator by one."], ["Wide histogram bars", "Drawing equal heights for wider intervals inflates bars where data is less crowded."]],
      qs: [
        { q: "Why is “OQ = 3 OP, so they are parallel” not yet a complete proof that O, P and Q are collinear?", o: ["You must also calculate the magnitude of both vectors", "Parallel vectors alone do not prove points are collinear; you must also state a shared point", "The scalar multiple must always be a fraction rather than a whole number", "Collinearity can only be proved using column vectors"], a: 1, e: "Parallel lines like railway tracks can be separate, so you must also state the shared point O to prove collinearity." },
        { q: "A bag contains 12 counters. If one counter is picked without replacement, what denominator should you use before simplifying for the second pick?", o: ["12", "10", "11", "13"], a: 2, e: "Without replacement, removing one counter leaves 11 counters in the bag, so the second pick's denominator drops from 12 to 11." }
      ]
    },
    vectors: {
      title: "Vectors, ratios & collinearity",
      words: [["Vector vs scalar", "A vector has magnitude and direction; a scalar has size only."], ["Vector magnitude", "Length equals the square root of x squared plus y squared by Pythagoras."], ["Displacement vector AB", "Vector AB equals OB minus OA, always destination minus start."], ["Ratio division", "Divide by total parts m plus n, never n, when splitting a vector."], ["Scalar multiple", "A nonzero multiple of a vector is parallel, and reversed if negative."], ["Collinear points", "Points on one straight line, proved by parallel vectors plus a shared point."]],
      qs: [
        { q: "If OA = a and OB = b, how is the displacement vector AB written in terms of a and b?", o: ["b − a", "a − b", "a + b", "−a − b"], a: 0, e: "Routing nose-to-tail from A to O then O to B gives −a + b = b − a (destination minus start)." },
        { q: "In triangle OAB, OA = a and OB = b. Point M lies on AB with AM : MB = 1 : 3. What is OM in terms of a and b?", o: ["(1/4)a + (3/4)b", "(2/3)a + (1/3)b", "(5/4)a − (1/4)b", "(3/4)a + (1/4)b"], a: 3, e: "Total parts are 1 + 3 = 4, so AM = (1/4)(b − a) and OM = a + (1/4)(b − a) = (3/4)a + (1/4)b." }
      ]
    },
    sets: {
      title: "Set notation & Venn diagrams",
      words: [["Intersection", "Elements belonging to both set A and set B simultaneously."], ["Union", "Elements belonging to set A, set B, or both sets."], ["Complement", "Every element in the universal set that is not in set A."], ["Empty set", "The set containing zero elements, so its cardinality equals zero."], ["Cardinality", "The count of how many elements are in a set, not a list."], ["Inclusion-exclusion", "Union count equals count of A plus count of B minus intersection count."]],
      qs: [
        { q: "What does the set notation A′ ∩ B represent in a Venn diagram?", o: ["Elements in A or B or both", "Elements outside both A and B", "Elements not in A and in B (B only)", "Elements in both A and B"], a: 2, e: "A′ is the complement (not in A) and ∩ means intersection (AND), so A′ ∩ B is elements in B only." },
        { q: "In a club of 40 members, n(P) = 23, n(Q) = 19, and n((P ∪ Q)′) = 5. What is n(P ∩ Q)?", o: ["7", "2", "12", "35"], a: 0, e: "First n(P ∪ Q) = 40 − 5 = 35; then inclusion–exclusion gives 23 + 19 − x = 35, so x = 7." }
      ]
    },
    prob: {
      title: "Trees & conditional probability",
      words: [["Dependent events", "Events where the first outcome changes the probabilities for the second pick."], ["Tree diagram rules", "Multiply along branches for AND, add branches for OR; every fork sums to one."], ["One of each colour", "Include both possible orders, first then second or second then first, and add them."], ["At least one shortcut", "Probability of at least one equals one minus the probability of none."], ["Conditional probability", "Probability of A given B equals probability of both divided by probability of B."]],
      qs: [
        { q: "In conditional probability, what formula calculates P(A | B), the probability of A given B?", o: ["P(A ∩ B) ÷ P(A)", "P(A ∩ B) ÷ P(B)", "P(A) × P(B)", "P(A ∪ B) ÷ P(B)"], a: 1, e: "Given B has happened restricts the sample space to B, so P(A | B) = P(A ∩ B) ÷ P(B)." },
        { q: "A bag has 3 green and 5 yellow marbles. Two are drawn without replacement. What is the probability of getting one of each colour, in simplest form?", o: ["15/56", "15/32", "13/28", "15/28"], a: 3, e: "Include both orders without replacement: P(GY) + P(YG) = (3/8)(5/7) + (5/8)(3/7) = 30/56 = 15/28." }
      ]
    },
    cumfreq: {
      title: "Grouped mean, CF curves & IQR",
      words: [["Estimated mean", "Sum of frequency times class midpoint, divided by total frequency, never number of rows."], ["Cumulative frequency curve", "Plot running totals against upper class boundaries, starting at lowest boundary and zero."], ["Quartiles and median", "Read them at a quarter, half, and three quarters of total frequency N."], ["Interquartile range", "Upper quartile minus lower quartile, measuring the spread of the middle fifty percent."], ["More than k", "To find how many exceed k, subtract cumulative frequency at k from total N."], ["Comparing distributions", "Compare medians for average and interquartile ranges for consistency; smaller IQR means more consistent."]],
      qs: [
        { q: "Which x-values should you use for a grouped estimated mean versus plotting a cumulative frequency curve?", o: ["Upper boundaries for both calculations", "Midpoints for both calculations", "Midpoints for estimated mean, and upper class boundaries for cumulative frequency", "Lower boundaries for estimated mean, and midpoints for cumulative frequency"], a: 2, e: "Mean = Midpoints and Cumul = Ceilings: estimated mean uses class midpoints, while cumulative frequency plots at upper class boundaries." },
        { q: "Twenty rods have lengths 0 < L ≤ 10 cm (f = 4), 10 < L ≤ 30 cm (f = 10), and 30 < L ≤ 50 cm (f = 6). What is the estimated mean length?", o: ["19 cm", "23 cm", "32 cm", "14 cm"], a: 1, e: "Midpoints are 5, 20, and 40, so Σ(f × x) = 4(5) + 10(20) + 6(40) = 460, giving 460 ÷ 20 = 23 cm." }
      ]
    },
    histograms: {
      title: "Histograms & frequency density",
      words: [["Frequency density", "Frequency divided by class width, plotted on the vertical axis of unequal-width histograms."], ["Bar area equals frequency", "Frequency equals class width times frequency density, represented by each bar's area."], ["Continuous class boundaries", "Expand discrete integer classes by half a unit outward before finding class widths."], ["Calibrating an unlabelled axis", "Match one known table row to its drawn bar to find the vertical scale."], ["Slicing a bar", "Multiply the partial interval width inside a bar by that bar's frequency density."], ["Median from a histogram", "Find the vertical slice where cumulative bar area from the left reaches half N."]],
      qs: [
        { q: "In a histogram with unequal class widths, what does the area of each bar represent, and how is bar height calculated?", o: ["Area represents frequency, and height equals frequency divided by class width", "Area represents class width, and height equals raw frequency", "Area represents frequency density, and height equals frequency times class width", "Area represents cumulative frequency, and height equals frequency divided by total N"], a: 0, e: "In unequal-width histograms, Frequency Density = Frequency ÷ Class Width is plotted as height so Bar Area = Width × FD = Frequency." },
        { q: "In a histogram, class 10 ≤ x < 25 has Frequency Density 2.8 and class 25 ≤ x < 45 has Frequency Density 1.5. Estimate how many items satisfy 15 ≤ x < 45.", o: ["72", "44", "43", "58"], a: 3, e: "From 15 to 25 gives 10 × 2.8 = 28, and from 25 to 45 gives 20 × 1.5 = 30, totalling 28 + 30 = 58." }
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
