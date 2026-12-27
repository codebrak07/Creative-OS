# Legends Principles — Norman, Zhuo, Wroblewski, van Schneider, Stanley

Principles only, summarised in own words from public sources (URLs per section). Each principle maps to a Creative OS module: tokens / components / motion / review / strategy / docs.

## 1. Don Norman — coined "UX", *The Design of Everyday Things*, human-centered design
Core principles:
1. **User failure = design failure.** If people need a manual, label or warning to succeed, redesign; never blame/train the user. → review
2. **Affordance ≠ signifier.** Affordance = action possible; signifier = perceivable cue where/how. Screens live on signifiers: interactive must look interactive, static must look static, scrollable shows cut-off content. → components, tokens
3. **Mapping:** controls spatially/logically mirror effects (stove-knob layout). Layout alone should explain control→outcome. → components
4. **Feedback:** every action gets immediate (~100ms acknowledgement), proportionate response; errors louder + more persistent than successes; state always visible. → motion, components
5. **Constraints:** physical/cultural/semantic/logical limits that make wrong action hard (one-way plug, disabled invalid submit, input masks). Prevent > warn > recover (undo). → components
6. **Conceptual model + system image:** decide the story of how it works first; every pixel/copy must express that one model consistently. → strategy, docs
7. **Discoverability + understanding gate:** can users tell what actions exist, where, and what state the system is in — from looking alone? Final pass/fail on every screen. → review
8. **Slips vs mistakes:** slips (right intent, wrong execution — targets too close) need spacing/confirmation; mistakes (wrong intent — ambiguous labels) need clearer signifiers. Diagnose which before fixing. → review, tokens (spacing)
Frameworks with numbers: **Seven Stages of Action** (goal→plan→specify→perform→perceive→interpret→evaluate); **Gulf of Execution** (want vs how) and **Gulf of Evaluation** (did it work?) — bridge both; **3 emotional levels** (visceral/behavioural/reflective); HCD loop observe→ideate→prototype→test, delay specifying the problem, iterate approximations.
Encode: signifier checklist in component specs; feedback timing tokens; error/undo patterns; discoverability gate in critique rubric; spacing tokens sized against slips.
Sources: https://saglitz.com/design/design-of-everyday-things · https://sites.psu.edu/amandamelton/tag/don-norman-affordances-affordances-signifiers-mapping-and-feedback/ · https://mind.li/explore/49939-the-design-of-everyday-things-by-don-norman-study-analysis-g · https://noirbook.org/topics/don-norman

## 2. Julie Zhuo — *The Making of a Manager*, product design leadership, critique culture
Core principles:
1. **Output = team output.** A lead's value is the group's outcome multiplier, not personal craft; stop redoing the mockups. → strategy, review
2. **Purpose, People, Process — diagnose in that order.** Undefined success (purpose) and wrong people cannot be fixed by process tweaks. → strategy
3. **Diagnose before prescribing:** isolate the precise failure point with data/direct feedback, then small testable interventions; reverse a bad default rather than defend it. → review, strategy
4. **Feedback = problem first:** articulate the problem clearly before jumping to solutions in critique; feedback timely, specific, about work not person. → review
5. **Three-layer product feedback:** value → ease of use → delight, in that sequence; don't polish delight on a valueless flow. → review
6. **Customer proximity = intuition quality:** product sense grows from time with users + expanding circles of critique + systematic self-observation. → strategy, docs
7. **Self-awareness first:** know strengths/triggers under stress before managing others/projects; busyness ≠ impact; 1:1s/reviews are not status updates. → docs, strategy
8. **Plain writing as thinking:** one concrete example per claim; document mistakes in real time, not repackaged expertise. → docs
Frameworks: Purpose/People/Process levers; multiplier definition of management; value→ease→delight; "would they choose to work with you again?" test.
Encode: critique protocol (problem statement → layer check value/ease/delight → testable fix); brief template forcing purpose before process; decision log with concrete examples; jury/critique scoring separated by layer.
Sources: https://www.perskill.com/persona/julie-zhuo · https://resources.rework.com/libraries/leadership-legends/julie-zhuo-leadership · https://refoundai.com/lenny-skills/guests/julie-zhuo/ · https://pkm-knowledge-garden.vercel.app/Book-Summaries/Julie-Zhuo---The-Making-of-a-Manager

## 3. Luke Wroblewski — *Web Form Design*, *Mobile First*, input UX
Core principles:
1. **Mobile first = priority filter:** design narrow (≈360px) first; what survives is the real content hierarchy; enhance upward (768→1024+). → components, tokens (breakpoints)
2. **Every field has a cost:** infer, defer, split or delete; ask only what this step needs (progressive disclosure). Field-reduction pass on every form. → components, strategy
3. **Single column, top-aligned labels:** fastest completion/scan (eye-tracking saccades ~50ms), best for i18n/long labels; multi-column only for inseparable short fields (city/state/ZIP). → components
4. **Match input to data:** correct `type`/`inputmode`/`autocomplete` (50+ tokens) so keyboard + autofill do the work; field width signals expected length; masks/smart defaults. → components, docs (attribute checklist)
5. **Inline validation on blur,** not keystroke, not submit-only: error next to field with icon + fix guidance, subtle success; show password rules up front. (Reported: −22% errors, +42% completion speed.) → components, motion
6. **One thing per screen/step** for long flows on mobile; desktop may collapse into sections; obvious conventional patterns out-convert clever ones. → components
7. **Touch + interruption:** ≥44–48px targets with gaps, thumb-zone primary action, save/resume, performance is UX (100ms instant, 1s responsive, 3s broken). → tokens, motion
8. **Mark optional, not required** (when most fields required); microcopy per field; social/autofill can cut 10+ fields to 1–2 taps. → components, docs
Encode: form component spec (label position, attributes, validation timing, target sizes as tokens); field-reduction checklist in review; mobile-first breakpoint order enforced in code templates.
Sources: https://github.com/rczamor/rz-agent-team/blob/HEAD/corpus/designer/luke-wroblewski.md · https://github.com/bihanikeshav/fixmyslop/blob/HEAD/docs/design-research/forms-input.md · https://euleinstitute.com/en/blog/ux-form-design/ · https://agentlefs.com/context/phazurlabs/sumi/skills/mobile-ux-design/SKILL.md

## 4. Tobias van Schneider — Spotify era, Semplice, visual style, personal branding/portfolio
Core principles:
1. **Work so good they can't ignore you:** portfolio quality = work inside it; set up work to be seen, don't design a trendy shell like everyone else's. → strategy, docs
2. **Impress clients/users, not other designers:** dream client finds you through above-and-beyond project work, not peer applause. → strategy
3. **Jack of all trades, master of some:** product design spans UX→brand→packaging→strategy→copy; design, marketing and copy influence each other — think one step ahead across all. → strategy, components
4. **Voice + experiments over credentials:** dream portfolio shows experiments, original thinking, potential, hard work and heart; personal/side projects are proof. → docs, strategy
5. **Own products as portfolio:** ventures (Semplice, mymind, Carbonmade) sit in the same grid as client work, each with a one-line credit naming exactly what he owned (creative direction/product/brand/marketing). → docs
6. **Point of view:** brands/products must have one; dark, confident, ownable visual world (Spotify dark identity, album art as first-class element, first design guidelines at scale 15M→80M+ users). → tokens, strategy
7. **Process as foundation, not obsession:** have a personal process, adjust it; make/build/create, learn by doing, inspiration while moving and from outside design. → docs, review
8. **Be useful:** simplest career trick — usefulness earns team place; share thoughts openly (blog/newsletter) with humour/honesty as brand. → docs, strategy
Encode: portfolio template (work-first grid, ownership credit line, experiments section); brand POV statement required in brief; identity tokens with one ownable device; side-project slot in every portfolio build.
Sources: https://www.holabrief.com/blog/how-to-stand-out-with-your-work-with-tobias-van-schneider · https://rooki-design.webflow.io/interviews/tobias-van-schneider · https://vanschneider.com/ · https://www.leadershipfolios.com/p/tobias-van-schneider

## 5. Pablo Stanley — design systems, Humaaans/Blush, accessible teaching, comics
Core principles:
1. **Systems, not one-offs:** illustration (and UI) as modular libraries — parts on a shared grid/joints so any head/body/pose recombines; handful of parts = thousands of outputs. Atomic design applied to illustration. → components, tokens
2. **Give people the parts:** users remix beyond what the creator imagined; design for recombination by non-experts, no drawing/permission required. → components, docs
3. **Free core, paid convenience:** Humaaans/Open Peeps/Avataaars free (2018) built reach; Blush (2020) charged for removing tool friction (browser/Figma plugin, random combos, colour control) — audience was non-designers too. → strategy
4. **Inclusive representation by construction:** skin tones, hairstyles, bodies, poses swappable in the system itself, not an afterthought pack. → components, tokens
5. **Playfulness ≠ unprofessional:** humour/comics (The Design Team) teach hard org truths; warm hand-drawn style (Open Peeps, 32 Open Doodles scenes) lowers intimidation. → docs, motion
6. **Illustration solves, not decorates:** empty states/onboarding/errors are opportunities; image communicates faster than text when system-consistent. → components
7. **Teach in public, accessibly:** Sketch Together livestreams/tutorials/critiques, Spanish-language podcast, Latinxs Who Design directory — lower the entry bar, in people's language. → docs
8. **Accessibility + delight together:** talks/workshops span product, animation, storytelling, accessibility, behavioural economics — delight never excuses exclusion. → review, components
Encode: illustration/asset system spec (grid, joints, swap axes, diversity matrix); empty-state component set; free-core + convenience-tier strategy note; teaching/docs in plain language with humour allowed.
Sources: https://pablostanley.com/work/humaaans · https://downloadillustrations.com/blog/pablo-stanley-illustrations · https://kerningandcash.com/blog/case-study-pablo-stanley-free-to-paid/ · https://2021.designmatters.io/line-up/pablo-stanley/

## Cross-legend synthesis for Creative OS
- Review rubric = Norman discoverability gate + Zhuo value→ease→delight + Wroblewski field/target audit, in that order.
- Components = Norman signifiers/constraints/feedback + Wroblewski input attributes + Stanley modular recombination.
- Tokens = spacing against slips, 44–48px targets, feedback timing, one ownable brand device (van Schneider).
- Strategy/docs = purpose before process (Zhuo), POV + ownership credits (van Schneider), free core/paid convenience (Stanley), plain writing with examples (Zhuo/Stanley).

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — synthesis of published UX principles (Norman, Zhuo, Wroblewski, van Schneider, Stanley).
