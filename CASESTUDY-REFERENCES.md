# Case study references, picked apart (Dec 16)

Four references Sophia sent, what each one does exactly, what that means for ASUS, and the component plan. Nothing here is built into ASUS.html yet. Components are on `_asus-components.html` for review first.

Sources: May Wu, QoderWake (maywu.net/qoderwake, already her rhythm reference). Giang Tran, Pure (giangs.art/purepoker, on Elaine's list). A Splunk AI investigation case study and a "The stack" / hardware form-factor case study (screenshots only, couldn't find the live pages).

---

## 1. What each one does well

### May Wu · QoderWake
- **A colored kicker names the chapter (SETUP, WORKFLOW), then the headline names the decision.** "Choosing the setup format and entry point." "Defining the human–AI boundary." The headline is the verb of what she did, never a slogan.
- **The problem gets a measured baseline.** "More than 20 clicks, at least three redirects, and over 10 minutes on average." Then one sentence of what she wanted instead.
- **Annotated current state.** A real screenshot, with numbered pills in brand green sitting half outside the frame. Hand-drawn curved arrows point in. The numbers follow the user's order, not reading order. One image explains the whole mess.
- **Options explored as rows.** Screenshot on the left, title and two sentences on the right. Sentence one is what the option gives. Sentence two is the cost, usually with "however." The proposed element is a flat green block dropped onto the real UI, a lo-fi highlight on hi-fi context.
- **One verdict sentence after the options.** "I ruled out the bottom-right card and paired a dedicated setup page… with a progress tracker." She names what she cut.
- **Three approaches, identical panels, one-word labels.** Instruction-based, Document-based, Node-based. Then why nodes won, then what building it taught her (the pivot to natural-language editing). Decisions keep moving after they're made.
- **The boundary is a diagram, not a paragraph.** Three gray columns, a bold header each, white cards holding one verb-first action. No icons, no color except gray and white.
- **Numbers as a row, then a chart that ranks.** Three stat cards, then a bar chart where the green fades from full to faint by rank, with avatars as row labels.
- **A dark patterned stage for the "family" shot.** Role cards fanned in an arc, the new one raised in the middle. It places the product in context before any detail.
- **Voice.** First person, verbs of judgment: I explored, I ruled out, I defined, I shifted. Paragraphs are 1 to 3 sentences.
- **Ends with the real thing.** An interactive prototype, then reflections as three short headed lessons.

### Splunk AI investigation
- **Mono uppercase kicker + big serif headline written as a sentence or a question.** "What do Splunk users actually want to see?" "I needed to identify how this would integrate with the existing alerts page."
- **One problem-statement banner, the only big block of brand color.** Terracotta, centered mono label, serif HMW. It shows up once.
- **Solution as three panels holding UI fragments, not full screens.** Each panel holds just the one component that proves the capability (the AI investigation card, the root-cause row, the remediation card). Title and two lines under each.
- **Exploration rows with + and − lists.** A big screenshot on a wallpaper gradient, and on the right a title plus short green + and red − phrases.
- **A "final pick" panel is the climax.** Full-width tinted panel, colored mono "FINAL PICK", centered title, screenshot, centered + list. You know it's the answer from across the room.
- **Content diagram made of the product's own atoms.** Dark chips with the sparkle icon, dashed lines converging into the product's icon. A flow built from real UI parts.
- **Screenshots sit on OS-wallpaper gradients,** so they feel like a real product on a real machine.
- **A tiny mascot easter egg** that reacts ("oof!"). Personality without breaking the reading.

### Giang Tran · Pure
- **Pill section labels plus a blue mono kicker** ("AN OBSERVATION") over a light serif statement.
- **Every product screen on a brand-colored panel** (navy, light blue), radius 10, sometimes bento (one tall, two stacked).
- **A real-life photo, an arrow, then product screens,** with floating label pills ("Poker with friends" → "Poker online"). The insight is a picture.
- **Goals as solid brand-color tiles,** text at the bottom-left.
- **Solution cards are panel + bold title + gray one-liner.**

### "The stack" + hardware explorations
- **A diagram made of flat blocks with one highlighted in the brand color.** In one glance you know where the product sits in an ecosystem.
- **Explorations as a spatial map.** Product renders cluster by category with soft gray labels, and a sketch is mixed in with the renders. It reads as range, not a gallery.
- **Three short category columns above the map** (title + one sentence) so the map doesn't need captions.

---

## 2. The patterns underneath (what to steal)

1. **Every section is kicker → decision headline → 1 to 3 sentences → one visual that carries the argument.** The text never re-describes the visual.
2. **Visuals are built from the product's own parts.** Real UI crops, real chips, the agent's own face. Never generic boxes with text in them.
3. **Explorations show three options with the same framing, then a verdict that names what was cut and why.**
4. **Brand color shows up once or twice at full strength (the banner, the final pick), and otherwise means something** (a highlight on the new thing, a ramp for rank). Everything else is neutral.
5. **Numbers come in pairs, a baseline and an outcome.**
6. **First person singular, verbs of judgment.**
7. **One climax per case study.** Final pick, or the prototype.

## 3. What that means for Sophia's ASUS, against everything she's decided before

Keep (her decisions, still true):
- One 680px reading column, five text sizes, two weights, title-first hero, prototype hero (case-study-system, Nov 18).
- No numbered label column; the sidebar is the TOC (Nov 19).
- Prototype heavy, minimal text, lots of motion. She rejected dark deck-style panels and wordy versions for ASUS (Dec 11).
- No colon "Label: explanation" copy, casual voice, no "this, not that" captions (Dec 16).
- Motion is one easing, cubic-bezier(.5,0,0,1), .2 to .5s, opacity/transform/filter only.
- ProArt is black + gold; she liked gold-black with rings in the Dec 1 branding deck. Today the full shiny gold was "too gold", so gold is an accent.

Where my Dec 16 pass went wrong:
- **Twelve new component types, most of them text in boxes** (bets, rubric, criteria, next steps, effort table). That breaks pattern 2 and her "no boxed text cards" rule, and it got wordy, which she already rejected for ASUS.
- **No real exploration rows and no verdicts,** so decisions read as claims, not choices.
- **Gold as a fill everywhere,** where the references use the brand color once or twice.
- **No climax.** Nothing on the page says "this is the answer."
- Copy leaned "we" and passive. The references say "I explored, I ruled out."

## 4. Component plan (built on `_asus-components.html`)

Each one is mapped to a reference and filled with real ASUS content only.

| # | Component | From | ASUS content |
|---|---|---|---|
| 1 | Chapter kicker + decision headline | May, Splunk | Gold mono kicker, plain decision headline. Two variants: kicker shown, or hidden like now. |
| 2 | Problem banner (once) | Splunk | The real HMW, black with a thin gold line, centered. |
| 3 | Ecosystem stack | Stack ref | Where the agent sits: ProArt hardware → her tools (Figma, Notion, StoryCube, brand sheet) → the agent across them, highlighted. |
| 4 | Annotated hi-fi | May | The Productive screen, numbered gold pills outside the frame, curved arrows in. |
| 5 | Options explored rows | May + Splunk | Layouts A, B, C with the real pros and trade-offs from the prototype's agent read, then a verdict line. |
| 6 | Final pick | Splunk | The lock-in moment, centered + list. The one big gold moment. |
| 7 | Four bets → one agent | Splunk content diagram | Four real storyboard thumbnails converging on the agent's face. |
| 8 | Human–AI boundary | May | Three columns, verb-first white cards, she-decides column in black. |
| 9 | Personas on a stage | May role cards | Ted, Ava, Ken fanned, Ava raised. Light and dark variants. |
| 10 | Iteration | Splunk +/− | What testing changed, as + and − phrases beside the real screen. |
| 11 | Hint ladder diagram | Stack blocks | Where → pattern → answer, built as narrowing blocks from the agent's real hint copy. |
| 12 | Explorations map | Hardware map | Sketches and storyboards clustered by bet with gray labels. |

Cut from the Dec 16 pass: rubric cards, criteria cards, "where I'd push next" cards, the effort table. They come back as one sentence each or as a simple list if she wants them.

## 5. Questions for Sophia (Socratic, to get her thinking onto the page)
1. When ASUS called "effort the agent can absorb" circular, what made you define friction by what it costs her?
2. The agent hides its read until she commits. Did you consider side by side? What made you sure?
3. What's the hardest PM call you made that someone pushed back on? Who was right?
4. What do you believe about agents now that you didn't in September?
5. Do you have final test results? The criteria are set, the numbers would be the proof.

---

## 6. Her answers (Dec 16) and what they unlock

1. **Friction by cost.** She looked at it through the user's eyes. Because the agent can do everything, friction stops looking like friction, and "absorb" ignores trade-offs. A cost can be negative or positive. This came from interviews and especially cognitive research: people avoid effort and still feel productive even when they did nothing. → Reframe section. The "feels productive while doing nothing" line is the hook, and it needs one cited source.
2. **Read hidden until she commits.** "we want her to kind of struggle through it rather than just copying it." → verdict line under the options (component 5).
3. **Pushback.** Nothing named, so pulled from the notes: Allen's "circular" critique, "present one agent", and Elvin's "is choosing between AI options real control?" and "a difference isn't an error". → component 14. Still need to check whether Allen and Elvin are ASUS or course mentors.
4. **What she believes now.** She learned it from three readings: Lenny's "Not all AI agents are created equal" (start with the simplest option, workflow vs agent vs multi-agent), "Rethinking smooth UX through positive friction", and "Evaluating AI experiences". → Reflection. Ask her for one sentence in her own words, e.g. which parts of Productive should have been a plain workflow.
5. **Final test.** `~/Downloads/ProArt agent · usability test scores - {scores,notes}.csv`. Only P1 and P2 are real people. P3 and P4 are labeled "SIMULATED SESSION, run by Claude" and must never be shown as user testing. Real results:
   - P1 scored 4/12 and P2 scored 2/12, both "not working".
   - 0/2 caught the planted photo.
   - 2/2 changed their pick after the agent's read.
   - 1/2 fixed the filter themselves.
   - P1 said "It did the thinking for me … I kind of fell into it."
   → component 13, and the reflection turns honest: hiding the read wasn't enough, the agent's lean still overrode her. P1 suggested showing the read "after she decides, as evidence, not a verdict", which is the next iteration.
