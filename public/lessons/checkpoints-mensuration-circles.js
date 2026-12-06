/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Exact pi", "Keep pi unrounded during working so your final three significant figures stay accurate."], ["Exam slang trap", "Informal names like bowtie rule score zero marks in circle theorem reasons."], ["Slant height", "Use slant height l, not vertical height h, inside pi times r times l."], ["Solid hemisphere base", "Include the flat base when finding the surface area of a solid hemisphere."]],
      qs: [
        { q: "Why did Ananya score zero out of two for her geometric reason despite getting 58° right?", o: ["She rounded 58° to two significant figures instead of three", "She wrote informal slang ('bowtie rule') instead of an accepted geometric reason", "She forgot to add the two straight radii to the angle", "She substituted 3.14 for π in her angle calculation"], a: 1, e: "In Edexcel 4MA1 geometry, exam slang such as 'bowtie rule' earns zero marks even when the numerical answer is correct." },
        { q: "To calculate πrl to 3 s.f. for a cone with radius 10 cm, vertical height 24 cm and slant height 26 cm, which setup avoids both mistakes flagged in Room M9?", o: ["3.14 × 10 × 24", "3.14 × 10 × 26", "π × 10 × 24", "π × 10 × 26"], a: 3, e: "Keep exact π (using 3.14 gives 816 instead of 817 to 3 s.f.) and substitute slant height l = 26 cm, not vertical height h = 24 cm." }
      ]
    },
    sectors: {
      title: "Arcs, sectors & minor segments",
      words: [["Arc length", "Angle theta divided by 360, times 2 times pi times radius."], ["Sector area", "Angle theta divided by 360, times pi times radius squared."], ["Sector perimeter", "Curved arc length plus two straight radii, remembered as crust plus two cuts."], ["Chord", "A straight line joining two points on a circle's circumference."], ["Minor segment area", "Sector area minus triangle area, half times r squared times sine theta, in degrees."]],
      qs: [
        { q: "How do you calculate the area of a minor segment formed by a chord across a sector of radius r and angle θ?", o: ["Sector area minus triangle area: (θ/360)πr² − ½r² sin θ", "Arc length plus two straight radii: (θ/360) × 2πr + 2r", "Sector area plus triangle area: (θ/360)πr² + ½r² sin θ", "Arc length minus two straight radii: (θ/360) × 2πr − 2r"], a: 0, e: "A chord splits a sector into an isosceles triangle (½r² sin θ) and a minor segment, so subtract the triangle from the sector area." },
        { q: "A sector has radius 6 cm and central angle 120°. What is the exact perimeter of the sector?", o: ["4π cm", "6 + 4π cm", "12 + 4π cm", "12 + 12π cm"], a: 2, e: "Arc length is (120/360) × 2π(6) = 4π cm, and adding both straight radii (2 × 6 = 12 cm) gives 12 + 4π cm." }
      ]
    },
    solids: {
      title: "Cones, spheres & frustums",
      words: [["Solid hemisphere surface area", "Three times pi times radius squared, combining curved dome and flat circular base."], ["Cone slant height", "Outer edge l, found by l squared equals r squared plus h squared."], ["Cone volume", "One third times pi times r squared times vertical height h."], ["Cone curved surface area", "Pi times r times slant height l, adding circular base for a solid cone."], ["Frustum", "Cone with a similar top cone removed; find volume by subtracting small from large."], ["Melting and recasting", "Equate the volumes of the old and new shapes and cancel pi."]],
      qs: [
        { q: "Why is the total surface area of a solid hemisphere 3πr² rather than 2πr²?", o: ["Halving a sphere multiplies its curved surface area by 1.5", "Slicing the sphere exposes a flat circular base of area πr² on top of the 2πr² dome", "A solid hemisphere has two circular bases, each of area ½πr²", "Dividing 4πr² by 4/3 gives 3πr² when the sphere is cut in half"], a: 1, e: "A solid hemisphere has curved dome area 2πr² plus its exposed flat circular base πr², totalling 3πr²." },
        { q: "A frustum has top radius 2 cm, base radius 4 cm and vertical height 12 cm. Using similar triangles for the removed top cone, what is the frustum's exact volume?", o: ["16π cm³", "64π cm³", "112π cm³", "128π cm³"], a: 2, e: "Similar triangles give 2/4 = h/(h + 12), so h = 12 cm and H = 24 cm; V = (1/3)π(4²)(24) − (1/3)π(2²)(12) = 128π − 16π = 112π cm³." }
      ]
    },
    similarity: {
      title: "Similar solids: k, k² & k³",
      words: [["Mathematically similar solids", "Two solids where one is an exact enlargement of the other."], ["Scale factors k, k squared, k cubed", "Length scales by k, area by k squared, and volume by k cubed."], ["The Golden Bridge Rule", "Always find linear k first by taking a root before cubing or squaring."], ["Mass scaling condition", "Mass scales as k cubed only when both solids use the same uniform material."], ["Simplify before rooting", "Simplify an area or volume ratio first to uncover hidden squares or cubes."]],
      qs: [
        { q: "Under the Golden Bridge Rule, if you know the surface area ratio A₂/A₁ of two similar solids, how do you find their volume scale factor?", o: ["Take the square root to get linear k, then cube k to get k³", "Multiply A₂/A₁ by 3/2 directly", "Cube A₂/A₁ directly to get (A₂/A₁)³", "Take the cube root to get linear k, then square k to get k²"], a: 0, e: "Because A₂/A₁ = k², always cross the linear bridge via k = √(A₂/A₁), then cube k to find the volume scale factor k³." },
        { q: "Two mathematically similar bottles have volumes 160 ml and 540 ml. The smaller bottle has surface area 200 cm². What is the surface area of the larger bottle?", o: ["300 cm²", "450 cm²", "580 cm²", "675 cm²"], a: 1, e: "Simplify k³ = 540/160 = 27/8, cross the bridge to k = ∛(27/8) = 3/2, then square to k² = 9/4 so area = 200 × 9/4 = 450 cm²." }
      ]
    },
    angles: {
      title: "Circle theorems I: angles",
      words: [["Subtended angle", "An angle formed by lines from both ends of an arc or chord."], ["Angle at the centre", "The angle at the centre is twice the angle at the circumference."], ["Angle in a semicircle", "The angle in a semicircle subtended by a diameter is 90 degrees."], ["Same segment theorem", "Angles in the same segment are equal; never write bowtie rule."], ["Cyclic quadrilateral", "All four vertices lie on the circle; opposite angles sum to 180 degrees."], ["Arrowhead reflex trap", "Not cyclic when O is centre; minor arc angle is half the reflex angle."]],
      qs: [
        { q: "Which exact Edexcel geometric reason replaces the banned slang 'bowtie rule' when two angles stand on the same arc?", o: ["Opposite angles of a cyclic quadrilateral sum to 180°", "The angle at the centre is twice the angle at the circumference", "The angle in a semicircle is 90°", "Angles in the same segment are equal"], a: 3, e: "Always write the exact Edexcel wording 'angles in the same segment are equal' instead of informal slang like 'bowtie rule'." },
        { q: "Points A, B and C lie on a circle with centre O, with C on the minor arc AB. If the non-reflex angle ∠AOB = 140°, what is ∠ACB?", o: ["40°", "70°", "110°", "220°"], a: 2, e: "OABC is not cyclic because O is at the centre; reflex ∠AOB = 360° − 140° = 220°, so ∠ACB = 220° ÷ 2 = 110°." }
      ]
    },
    tangents: {
      title: "Tangents, alternate segment & chords",
      words: [["Tangent perpendicular to radius", "A tangent to a circle is perpendicular to the radius at the point of contact."], ["Two tangents from external point", "Tangents from an external point are equal in length, forming an isosceles triangle."], ["Alternate segment theorem", "Angle between tangent and chord equals the angle subtended in the opposite segment."], ["Intersecting chords theorem", "For chords crossing inside at P, AP times PB equals CP times PD."], ["Secant", "A straight line that cuts through a circle at two points."], ["External secant and tangent rule", "Out times whole equals out times whole; tangent PT squared equals PA times PB."]],
      qs: [
        { q: "What does the alternate segment theorem state?", o: ["The angle between a tangent and any chord at the point of contact is always 90°", "Two chords crossing inside a circle always bisect each other at equal angles", "The angle between two tangents from an external point equals the angle at the centre", "The angle between a tangent and a chord equals the angle subtended by that chord in the opposite segment"], a: 3, e: "By the alternate segment theorem, the angle between a tangent and a chord at the contact point equals the angle subtended by that chord in the alternate (opposite) segment." },
        { q: "From an external point P, tangent PT has length 12 cm and secant PAB cuts the circle at A and B with PA = 8 cm. What is the chord length AB?", o: ["10 cm", "12 cm", "18 cm", "26 cm"], a: 0, e: "Using PT² = PA × PB gives 12² = 8 × PB, so whole secant PB = 18 cm; subtract PA = 8 cm to get chord AB = 10 cm." }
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
