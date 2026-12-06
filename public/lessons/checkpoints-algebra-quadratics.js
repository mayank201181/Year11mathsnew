/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Factors", "Multiplied parts of an expression; only common factors can cancel in algebraic fractions."], ["Added or subtracted terms", "Parts locked together by plus or minus signs that cannot be cancelled separately."], ["Rewriting expressions", "Changing an algebraic expression into the equivalent shape that reveals what you need."], ["Substitution check", "Plugging in a test number to verify whether two algebraic expressions truly match."]],
      qs: [
        { q: "In an algebraic fraction, what are you allowed to cancel from the numerator and denominator?", o: ["Any matching terms joined by plus or minus signs", "Only common multiplied factors", "Any matching powers of x, even if added to other terms", "Only constant numbers at the end of each expression"], a: 1, e: "Plus and minus lock terms together, so only common multiplied factors can be cancelled." },
        { q: "In which algebraic fraction is it valid to cancel x from the numerator and denominator?", o: ["(x + 5) ÷ x", "(x² − 4) ÷ x", "x(x + 5) ÷ (3x)", "(2x + 3) ÷ (x + 3)"], a: 2, e: "Only in x(x + 5) ÷ (3x) is x a multiplied factor of both the whole numerator and denominator." }
      ]
    },
    expand: {
      title: "Triple brackets & polynomials",
      words: [["Polynomial", "A sum of whole-number powers of x, such as a quadratic or cubic."], ["Two-stage expansion", "Multiply and simplify two brackets into a quadratic first, then multiply by the third."], ["Like terms", "Terms with the exact same power of x that combine by adding coefficients."], ["Identity", "An algebraic equation that holds true for every possible value of the variable."], ["Perfect square expansion", "Bracket squared gives first squared, plus or minus twice their product, plus second squared."], ["Protective brackets", "Parentheses kept around a subtracted expansion until the minus sign distributes to every term."]],
      qs: [
        { q: "What is the recommended first stage when expanding three linear brackets such as (ax + b)(cx + d)(ex + f)?", o: ["Multiply the first two brackets and simplify to a quadratic before multiplying by the third", "Multiply only the three x-terms together and the three constant terms together", "Expand all three brackets at once into three final terms", "Substitute x = 1 first to remove all three brackets"], a: 0, e: "Expanding and simplifying one pair into a tidy quadratic first avoids missing terms and secures M1." },
        { q: "Expand and simplify (2x + 3)² − (x − 4)².", o: ["3x² + 4x + 25", "3x² − 7", "3x² + 4x − 7", "3x² + 20x − 7"], a: 3, e: "Keeping protective brackets gives (4x² + 12x + 9) − (x² − 8x + 16) = 3x² + 20x − 7." }
      ]
    },
    factorise: {
      title: "Factorising & difference of two squares",
      words: [["Common factor", "A shared number or variable pulled out of every term first when factorising fully."], ["Difference of two squares", "A squared minus B squared factorises as A minus B, times A plus B."], ["Sum of two squares", "A squared plus B squared never factorises over the real numbers."], ["ac method", "Find two integers with product a times c and sum b, then pair-factorise."], ["Pair factorisation", "Group four terms in pairs and factor each pair to expose a shared bracket."]],
      qs: [
        { q: "According to the 3-step factorising checklist, what must you always check for first when asked to 'factorise fully'?", o: ["A difference of two squares", "Two integers multiplying to ac and adding to b", "A common numerical or algebraic factor across every term", "Whether the expression is a sum of two squares"], a: 2, e: "Always extract any common factor first so you do not leave an unfactorised factor inside a bracket." },
        { q: "Use the ac-method to factorise 6x² + 5x − 6.", o: ["(3x − 2)(2x + 3)", "(3x + 2)(2x − 3)", "(6x − 1)(x + 6)", "(3x − 2)(2x − 3)"], a: 0, e: "Here ac = −36 splits into +9 and −4, giving 3x(2x + 3) − 2(2x + 3) = (3x − 2)(2x + 3)." }
      ]
    },
    complete: {
      title: "Completing the square & turning points",
      words: [["Completing the square", "Rewriting a quadratic with x inside one squared bracket to expose its turning point."], ["Turning point", "The vertex of a parabola: flip the bracket sign, keep the outside number."], ["Axis of symmetry", "The vertical mirror line passing through a parabola's turning point."], ["Non-negativity of squares", "Any real expression squared is always zero or greater, locking in an extreme value."], ["Outer-bracket shield", "Factoring a from the first two terms so it also multiplies the subtracted square."], ["Minimum and maximum", "Positive x squared coefficient gives a minimum; negative x squared coefficient gives a maximum."]],
      qs: [
        { q: "For a parabola written in completed-square form y = a(x + p)² + q, what are its turning point and axis of symmetry?", o: ["Turning point (p, q) and axis of symmetry x = p", "Turning point (−p, q) and axis of symmetry x = −p", "Turning point (−p, −q) and axis of symmetry x = −p", "Turning point (p, −q) and axis of symmetry x = q"], a: 1, e: "Inside the bracket flips sign while the outside stays the same, giving vertex (−p, q) on x = −p." },
        { q: "Write 3x² + 12x + 5 in completed-square form a(x + p)² + q.", o: ["3(x + 2)² + 1", "3(x + 2)² + 17", "3(x + 6)² − 31", "3(x + 2)² − 7"], a: 3, e: "Factoring 3 from the first two terms gives 3((x + 2)² − 4) + 5 = 3(x + 2)² − 12 + 5 = 3(x + 2)² − 7." }
      ]
    },
    fractions: {
      title: "Simplifying & combining algebraic fractions",
      words: [["Factor before cancelling", "Factorise numerator and denominator completely first, then cancel only identical multiplied bracket factors."], ["Reversed subtraction", "b minus a divided by a minus b equals negative one for unequal values."], ["Dividing algebraic fractions", "Flip the second fraction to multiply, then factorise all four parts before cancelling."], ["Lowest common denominator", "The simplest shared denominator, found by factorising quadratic denominators before combining fractions."], ["Final-step cancellation", "Checking whether a combined numerator factorises again so another common bracket cancels."]],
      qs: [
        { q: "For any values where a ≠ b, what does the reversed-subtraction fraction (b − a) ÷ (a − b) simplify to?", o: ["−1", "1", "0", "−(a + b)"], a: 0, e: "Factoring out −1 rewrites b − a as −(a − b), so cancelling (a − b) leaves −1." },
        { q: "Express 3 ÷ (x + 1) − (x − 11) ÷ (x² − 2x − 3) as a single fraction in its simplest form.", o: ["(2x − 20) ÷ ((x − 3)(x + 1))", "2 ÷ (x + 1)", "2 ÷ (x − 3)", "2 ÷ (x + 3)"], a: 2, e: "Factoring x² − 2x − 3 = (x − 3)(x + 1) gives numerator 3(x − 3) − (x − 11) = 2(x + 1), which cancels (x + 1) to 2 ÷ (x − 3)." }
      ]
    },
    proof: {
      title: "Changing the subject & algebraic proof",
      words: [["Subject of a formula", "The target variable isolated completely alone on one side, never appearing on the other."], ["CFFD method", "Clear fractions, Collect target terms together, Factorise out the subject, then Divide."], ["Algebraic proof", "Using integer variables, explicit factorisation, and a conclusion sentence to prove infinitely many cases."], ["Even and odd integers", "Even equals two n and odd equals two n plus one, for integer n."], ["Consecutive odd integers", "Two n minus one and two n plus one, stepping up by two."], ["Counterexample", "A single valid example that breaks a universal claim and completely disproves it."]],
      qs: [
        { q: "In an algebraic proof for any integer n, how should you represent two consecutive odd integers?", o: ["2n + 1 and 2n + 2", "n and n + 2", "2n and 2n + 2", "2n − 1 and 2n + 1"], a: 3, e: "Consecutive odd integers step up by 2 as 2n − 1 and 2n + 1, whereas 2n + 2 is even and n might be even." },
        { q: "Use the CFFD method to make x the subject of y = (4x + 3) ÷ (x − 2).", o: ["x = (2y + 3) ÷ (y + 4)", "x = (2y + 3) ÷ (y − 4)", "x = (3 − 2y) ÷ (y − 4)", "x = (xy − 2y − 3) ÷ 4"], a: 1, e: "Clear to xy − 2y = 4x + 3, collect xy − 4x = 2y + 3, factorise x(y − 4) = 2y + 3, and divide to get x = (2y + 3) ÷ (y − 4)." }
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
