# Bounded Website Critique

## Agree the bounds before the loop starts

- Read the website design skill that fits the build first and use this skill to govern how its critique loop runs where the two differ on rounds, labels or reporting.

- State the proposed round cap, the number of critics per round, the delivery deadline and the expected scale of the run before spawning any critic.

- Get the user to agree that cap and deadline before a multi-round or multi-agent run starts and treat a request to loop until a quality bar is reached as a goal inside the cap rather than permission for unlimited rounds.

- Use the cap and deadline the user sets when they set them, propose a small cap such as three rounds when they have not set one, and ask for a deadline or state plainly that the run has none.

- Ask again before exceeding the agreed cap or deadline and say what the extra rounds would cost in time and scale and what score gain they could plausibly buy.

## Report progress without being chased

- Report at the start of the run and after every round with the round number against the cap, the current score and its movement, the main fixes in progress and what remains.

- Give a time estimate up front and update it when it moves so the user never has to ask how much time or how much is left.

- Deliver at the cap or the deadline even when the target score is not reached and name the remaining weaknesses instead of quietly extending the run.

- Stop earlier when the target is reached, when gains plateau across rounds, or when a blocker only the user can clear stops progress.

## Keep the page clean and the score honest

- Keep visible "built with" credits, "it's a demo" labels, "approved" stamps and similar meta or disclaimer clutter off the page unless the user asks for them.

- Keep meta copy that explains the site or a design choice to its recipient off the page too, especially on personal or romantic sites where the copy should read in the voice of the piece and never like a manual.

- Keep content truth in the delivery message instead by naming unverified claims, sample material and assumptions there and by keeping invented proof, clients, metrics and awards off the page.

- Headline the evidence-capped score rather than a builder self-score and explain the category breakdown against named top award-winning sites.

- Say plainly what still loses to those winners and why and never present a simulated jury score as an actual award.

- Explain the themes of the design exactly in the delivery so the user can see what each section is doing and why.

## Lock the reference and the approved parts

- Turn a reference the user gives, such as a reel, a named site intro or a screenshot, into a written spec before building from it and treat that spec as the target rather than loose inspiration.

- Put the measurable parts in the spec, including order, timing, which parts run slow or fast, easing, overlap, crop, subject visibility and how the piece adapts to the target viewport.

- Name the sections and behaviours the user has already approved in every edit brief as parts not to touch and check them again after the edit so fixing one part never regresses another.

- Batch the fixes the user lists into one edit pass with a delta brief that names the target, the exact change and what not to touch, unless a fix blocks delivery or the user asks for it alone now.

- Name the library or component actually used for animation, components or palette in each edit delivery, or say in one line why none fit, and do not hand-roll easing or choreography that a chosen library already solves.

## Verify before claiming or deploying

- Open the actual preview or live page yourself before saying a visual result looks good, is done or is ready to send, and never base that claim on a builder or subagent report alone.

- Check at the viewport the recipient will use, so a mobile-first site is checked at a phone size and not only on desktop, and say plainly when that check could not be done.

- Check the exact detail the user named, such as faces visible in every intro image, images filling their box without empty space or spilling outside it, and text size and density matching the approved final frame.

- Load the page cold and watch the opening sequence through once, checking that it plays on first load without hanging, blinking, blank frames or a long text-only wait before the images arrive.

- Deploy only after that check passes and open the live URL again after deploying to confirm the deployed build is the checked build and not a blank or stale page.

- When the user asks a yes or no question about whether something looks right, look at the current version again before answering and answer from what is visible now rather than from memory of an earlier version.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Spend a tight budget on fewer critics covering the weakest features instead of every feature in every round.

- Trade scope before cutting the rounds that verify the hero, the conversion path and the footer.

- Offer one further capped run for the weakest category when the first run ends below target instead of reopening an open-ended loop.

## Benchmark Traceability

No direct benchmark dependencies. Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67).
