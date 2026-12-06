# Q.E.D. Panic — Year 11 IGCSE Maths Sitcom Bible

## Show Premise
**Q.E.D. Panic** is a mockumentary comedy set in **Room M9** (IGCSE Higher Maths Clinic (Edexcel 4MA1), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **Year 11 IGCSE Maths** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `ananya` | ANANYA RAO, 15 | `af_bella` | Year 11 Higher student · Drops ± roots and rounds mid-working. |
| `dr_tan` | DR TAN | `bm_george` | IGCSE Higher Maths Lead · Loves exact surds and 3-sig-fig checks. |
| `surd` | SURD | `am_puck` | Exact square-root cube · Refuses to become a rounded decimal. |
| `grad` | GRADIENT | `bf_emma` | Calculus slope orb · Turns dy/dx & kinematics into drama. |
| `bound` | BOUND | `af_sky` | Upper/lower bound shield · Never allows an unrounded answer. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ym11"]`.

## Visual Kit (`lessons/engine/ym11.js`)
- `ym11Director(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ym11Title(parent, epLine)` — Cold-open / title card for **Q.E.D. PANIC**.
- `ym11Room(parent)` & `ym11StageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ym11Cast(parent, kind, o)` — Animated cast puppets (`ananya, dr_tan, surd, grad, bound`).
- `ym11Card`, `ym11Steps`, `ym11Compare`, `ym11Stamp`, `ym11QuizScene(S, o)`.
