/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Precision versus exactness", "Tracking rounded measurement ranges with bounds versus keeping pure maths values exact."], ["Mid-working rounding", "Rounding a decimal halfway through a calculation chops off digits and loses accuracy."], ["Error interval", "The range of possible true values hidden behind every rounded measurement."]],
      qs: [
        { q: "According to Gradient, what happens in pure maths the moment you round a decimal mid-working?", o: ["It becomes an exact recurring fraction", "It loses accuracy", "Its error interval shrinks to zero", "It automatically rounds to three significant figures"], a: 1, e: "Rounding an exact number like √2 to a decimal such as 1.41 mid-working cuts off digits and loses accuracy." },
        { q: "You are halfway through a pure maths calculation involving √2. What should you do to preserve accuracy?", o: ["Replace √2 with 1.41 right away to keep numbers simple", "Round √2 to 1.414 at every intermediate line", "Keep √2 in exact form throughout your working", "Drop the digits after two decimal places"], a: 2, e: "Keeping √2 exact prevents chopping off its infinite decimal digits and losing accuracy halfway through a calculation." }
      ]
    },
    bounds: {
      title: "Bounds & error intervals",
      words: [["Rounding error interval", "Add and subtract half a unit, with strictly less than on the upper bound."], ["Truncation", "Chopping off digits, giving an interval from that value up to one unit higher."], ["Opposite bounds rule", "For positive subtraction or division, pair upper bound with lower bound to maximise."], ["Suitable degree of accuracy", "Most accurate rounding where upper and lower bounds round to the exact same value."]],
      qs: [
        { q: "A number x is truncated to 1 decimal place as 4.7. What is the correct error interval for x?", o: ["4.7 ≤ x < 4.8", "4.65 ≤ x < 4.75", "4.7 ≤ x ≤ 4.8", "4.65 ≤ x ≤ 4.749"], a: 0, e: "Truncating chops digits off without rounding, so x starts at 4.7 and is strictly less than 4.8." },
        { q: "Two lengths are measured to the nearest 10 cm as a = 50 cm and b = 20 cm. What is the upper bound of a − b?", o: ["20 cm", "30 cm", "35 cm", "40 cm"], a: 3, e: "With unit 10 cm, half a unit is 5 cm, so UB(a − b) = UB(a) − LB(b) = 55 − 15 = 40 cm." }
      ]
    },
    stdrec: {
      title: "Standard form & recurring proofs",
      words: [["Standard form", "A times ten to an integer power, with A at least one, under ten."], ["Re-normalising", "Adjusting A so it is at least one and under ten, updating the power."], ["Matching powers of ten", "Rewriting both numbers with the same power of ten before adding or subtracting."], ["Recurring decimal", "A decimal whose digits repeat forever in a fixed pattern."], ["Tail cancellation", "Subtracting two multiples with identical repeating decimal tails to cancel the infinite digits."]],
      qs: [
        { q: "For a number A × 10ⁿ to be in valid standard form, which conditions must A and n satisfy?", o: ["0 < A ≤ 10 and n is any real number", "1 ≤ A < 10 and n is an integer", "1 < A ≤ 10 and n is a positive integer", "0 ≤ A < 10 and n is an integer"], a: 1, e: "Standard form requires 1 ≤ A < 10 (including 1, strictly below 10) and an integer power n." },
        { q: "To convert x = 0.2454545… into a simplified fraction using algebra, which subtraction cancels the repeating .4545… tail cleanly to an integer and gives the right fraction?", o: ["1000x − 10x = 243, giving 27/110", "100x − x = 24, giving 8/33", "1000x − x = 245, giving 245/999", "100x − 10x = 22, giving 11/45"], a: 0, e: "Since 10x = 2.454545… and 1000x = 245.454545…, subtracting gives 990x = 243, which simplifies by dividing by 9 to 27/110." }
      ]
    },
    indices: {
      title: "Negative & fractional indices",
      words: [["Negative index", "Means reciprocal of the base with positive power; never makes a positive base negative."], ["Fractional index", "The denominator gives the root to take, and the numerator gives the power."], ["Flip, Root, Power", "Order for negative fractional indices: flip first, take the root, then apply the power."], ["Power of a bracket", "Apply the outside index to every factor inside the bracket, including the numerical coefficient."], ["Common prime base", "Rewrite both sides as powers of the same prime base, then equate the exponents."]],
      qs: [
        { q: "What does a negative index tell you to do to a positive base?", o: ["Put a minus sign in front of the answer", "Multiply the base by the negative power", "Take the reciprocal of the base with a positive power", "Subtract the power from the base"], a: 2, e: "A negative index always means the reciprocal (flip the base), so for example 3⁻² = 1/9, never −9." },
        { q: "Solve 9^(x + 2) = 27^x using a common prime base.", o: ["x = 1", "x = 2", "x = 3", "x = 4"], a: 3, e: "Rewrite in base 3 as (3²)^(x + 2) = (3³)^x, giving 2x + 4 = 3x, so x = 4." }
      ]
    },
    surds: {
      title: "Simplifying & expanding surds",
      words: [["Surd", "An irrational root kept in exact form rather than rounded as a decimal."], ["Surd splitting rule", "Square roots split over multiplication and division, never over addition or subtraction."], ["Largest square factor", "Pull out the biggest square number dividing inside the root to simplify a surd."], ["Collecting like surds", "Simplify each surd first, then add or subtract coefficients of matching root families."], ["Squaring a surd term", "Square both parts: the outside coefficient squared times the number inside the root."]],
      qs: [
        { q: "Which statement about square roots and operations is ALWAYS true for positive numbers a and b?", o: ["√(a × b) = √a × √b, but √(a + b) does not equal √a + √b", "√(a + b) = √a + √b, and √(a − b) = √a − √b", "√a + √b = √(a + b), while √a × √b = √(a + b)", "Square roots only split over addition and subtraction"], a: 0, e: "Roots split over multiplication and division, never addition or subtraction — for instance √(9 + 16) = 5, not √9 + √16 = 7." },
        { q: "Expand and simplify (4 + 3√2)(2 − √2).", o: ["14 + 2√2", "2 + 2√2", "5 + 2√2", "2 + 10√2"], a: 1, e: "Expanding gives 8 − 4√2 + 6√2 − 3(2) = 8 − 6 + 2√2 = 2 + 2√2." }
      ]
    },
    conjugates: {
      title: "Rationalising with conjugates",
      words: [["Rationalising the denominator", "Rewriting a fraction so its denominator is a rational integer with no roots."], ["Conjugate", "Pair formed by flipping only the middle sign between two terms to cancel surds."], ["Difference of two squares", "A plus B times A minus B equals A squared minus B squared."], ["Dividing both numerator terms", "When cancelling a fraction, divide every term in the numerator by that factor."], ["Show clear algebraic working", "Show every conjugate multiplication and expansion step; bare calculator answers earn one mark at most."]],
      qs: [
        { q: "To rationalise a denominator of 3 + 2√2, what conjugate should you multiply top and bottom by?", o: ["−3 − 2√2", "2√2", "3 − 2√2", "3 + 2√2"], a: 2, e: "Flip only the middle sign to get the conjugate 3 − 2√2, so (3 + 2√2)(3 − 2√2) = 9 − 8 = 1." },
        { q: "Rationalise the denominator and simplify 8 ÷ (3 − √5).", o: ["6 − 2√5", "6 + 8√5", "24 + 8√5", "6 + 2√5"], a: 3, e: "Multiply top and bottom by 3 + √5 to get 8(3 + √5) ÷ (9 − 5) = 8(3 + √5) ÷ 4 = 2(3 + √5) = 6 + 2√5." }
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
