# Design

The visual world of abdulrhman-mohamed's portfolio, written from the built code.

Direction: **neo-brutalism, plant-floor rendition**. Pinned by the brief, so no concept roll was
run. It replaces the previous "departure board" system wholesale — but keeps the status board that
system was built around, because a split-flap board is a physical industrial object and this world
is made of physical objects.

## The idea

Two rooms, one construction method.

The work page is a **plant floor**: panels bolted to concrete, machine-blue fields owning whole
regions, safety-yellow legends, and exactly one job running right now. A data pipeline moves
material through stages, reports throughput, and has one thing live — which is what a plant floor
is. It refuses the card-grid developer portfolio, and it refuses the yellow-on-white neo-brutalism
that every generator ships for this brief.

The off-duty page is the **arcade**: the same keyline weight, the same hard offset, the same plate
geometry and spacing rhythm, with the material inverted to ink black, broadcast red and arena gold.

The visitor is never disoriented, because the building method never changes. Only the material does.

## Two documents

| | `index.html` | `play.html` |
|---|---|---|
| Room | the plant | the arcade |
| Contains | hero, about, now + before-this, work in three racks, toolkit, training, the doorway, contact | the YouTube channel, the Clash Royale deck |
| Ground | concrete `#E6E3DA` | ink `#0E0E0E` |
| Stylesheets | `core.css` + `work.css` + `transition.css` | `core.css` + `play.css` + `transition.css` |
| Scripts | `data` → `core` → `work` → `contact` | `data` → `core` → `play` → `youtube` |

A recruiter reading a CV never scrolls through a Clash Royale deck to reach the contact form, and
the gaming content does not have to whisper to earn its place.

## Color

Committed: machine blue carries whole regions rather than accenting a neutral. The ground is light
because the physical scene is a lit plant floor — a control panel reads against concrete, not
against night.

| Token | Value | Role |
|---|---|---|
| `--ground` | `#E6E3DA` | concrete; the default page surface |
| `--ink` | `#111110` | keylines, offsets, prose, the hard black |
| `--paper` | `#F6F5F1` | a lifted plate face |
| `--field` | `#1B3AC9` | machine blue; panels own the surface |
| `--field-2` | `#12279B` | pressed / darker blue |
| `--signal` | `#FFD400` | safety yellow; legends, numerals, highlighted prose |
| `--live` | `#FF4A00` | **reserved**: the live job and the primary action |
| `--faint` | `#5E5C55` | secondary prose |
| `--fault` | `#C40018` | a stopped job: validation and delivery failure |
| `--ok` | `#1B3AC9` | a good result |
| `--on-field` / `--on-field-2` | `#F6F5F1` / `#BFC9F2` | type on a blue field |

Measured on concrete: prose 17.4:1, secondary 5.3:1, `--fault` 4.9:1, `--ok` 4.8:1. Paper on blue
7.8:1, yellow on blue 6.0:1, `--on-field-2` on blue 5.1:1.

`--live` is a discipline, not a palette entry. Orange fails contrast as type on both grounds, so it
only ever appears as a **field with near-black type on it** — the boarding row, the primary button,
the "open to" chip, a course plate flagged `current`, the current-page rail entry. If it appears
anywhere else, that is a bug — which is exactly what the old project "delta" strip was: an orange
side-stripe on concrete, removed for the readout strip below.

### The arcade inversion

`play.css` overrides tokens only; it never touches structure. Values come from an `--arc-*` block in
`core.css`, so the doorway that quotes the arcade inside the plant and the room itself cannot drift.

| Token | becomes |
|---|---|
| `--ground` | `#0E0E0E` |
| `--ink` | `#F6F5F1` — keylines and offsets go white |
| `--paper` | `#1C1C1C` |
| `--field` | `#FF2D16` broadcast red |
| `--signal` | `#FFC12B` arena gold |
| `--on-field` | `#0E0E0E` — near-black on red measures 5.2:1, white only 3.7:1 |

Each panel then carries its own `--accent` (`.zone--yt` red, `.zone--cr` gold) so the two read as
siblings rather than as two visual systems.

### Chrome does not invert

The rail, the mobile sheet, the skip link, the footer and the back-to-top read from a separate
`--chrome-*` block and look identical in both rooms. The corridor is the same; the rooms are not.
This is what keeps a visitor oriented across the transition, and it makes the rail a single shared
element the transition can hold perfectly still. `play.css` overrides exactly one chrome token,
`--chrome-acc`, so the corridor nods to the room it opens onto.

## Construction

- **The plate.** Every surface is `border: 3px solid` + `box-shadow: 6px 6px 0`, zero radius, no
  blur. `--rule` and `--drop` are the only two construction dimensions.
- **The press.** Interactive plates translate `+3px, +3px` and drop to a `3px` offset on `:active` —
  the plate is pushed into the wall. That is the entire feedback vocabulary; nothing fades.
- **Rank by inversion.** The most important row prints as a colored field with near-black type
  rather than getting bigger.
- **Whole slats.** The board snaps to `--course: 54px`.
- **Racks, not one undifferentiated list.** The Work section is three labelled groups — data
  engineering, the graduation project, smaller builds — each introduced by a `.grp` bar: an ink
  label bolted flat to the wall, no offset, because the plates under it carry the depth and two
  stacked shadows read as clutter. The bar names a *set*, which is information architecture, not an
  eyebrow over a heading. The separation is the point: the graduation project is a full-stack AI
  product, and grouping it apart is what lets the data engineering work be read on its own terms.
- **The readout strip.** Every project plate carries its counters in one band between the ink header
  and the stage cells: machine blue, Big Shoulders numerals in safety yellow, a legend under each in
  `--on-field-2`. It is the board and the manifest again, at plate scale. The keylines are the strip's
  own ink background showing through a `--rule` gap, and the cells are flex rather than grid, so a
  short last row stretches across instead of leaving an empty ink cell. Markup is a `<dl>` with the
  legend first; `column-reverse` stands the figure on top. The figures live in `gauge` in `data.js`
  and are real numbers from the linked repo or they are not there. They replaced a per-cell
  "Scope: / Moved:" strip that repeated a generic label under every paragraph.
- **The portrait is cropped on purpose, and only where there is room.** At two columns it is a 4:5
  plate with `object-position: 50% 18%`, so the frame keeps the head rather than the pavement. Once
  the layout goes single-column the crop is dropped entirely (`aspect-ratio: auto`) and the whole
  photograph shows — a wide slot cut out of a portrait shot is worse than a taller image.
- **Spacing scale**, 6 / 12 / 20 / 32 / 52 / 84px. More space above a heading than below it.
- **No gradients, no glass, no glow.** Hazard tape is the only striped surface, and it marks exactly
  two thresholds: the doorway (a threshold in space) and the standby shutdown (a threshold in time,
  see **Standby** below). Nothing else gets stripes.

## Standby

The plant's one scheduled shutdown: military service from 11 January 2027. It is driven entirely by
`SERVICE` in `data.js` and resolved once in `core.js` (`SITE.service`), so both rooms read the same
phase and the same clock. The browser works out the phase from Cairo midnight, so nothing is
redeployed on the day. `?away=soon|1|0` previews a phase.

| Phase | When | What changes |
|---|---|---|
| `soon` | before `from` | hero clock becomes `SHUTDOWN T−21D 09:37:52`; a `scheduled` row joins the board; an ink notice plate with tape sits atop "now"; "open to work · until 11 Jan"; arcade shows SIDE QUEST with a countdown |
| `away` | from `from` until `until` (if set) | clock becomes `AWAY T+46D 14:22:07`; the board's "now" row flaps to `standby`; the orange chip goes off for a yellow `.stby` one; "now" becomes the notice on the door (tape, ink header); contact intro says replies are slow; arcade shows PAUSED |
| none | no `SERVICE`, or past `until` | the site as it was |

- **Yellow, never orange.** Standby is a yellow field (`data-s="stby"`, `.stby`). Orange stays the live
  job, which is still the contact row: the form is untouched and still the primary action.
- **The countdown lands.** When a `soon` page is open at midnight, the ticker reloads it into standby
  instead of sitting on `T−00D 00:00:00`. Never in a preview.
- **`until` is optional.** Unknown, the board reads "Return date TBC" and the readouts count up.
  Set, "back <date>" appears everywhere and "now" gains a flat progress gauge.
- **The arcade pauses, it does not close.** The PAUSED plate sits above the panels; the channel and the
  deck stay live under it. Its `CONTINUE?` cursor is the site's one repeating motion — a single
  square on `steps(1)`, removed under reduced motion.

## Type

Two faces.

- **Big Shoulders Display** (variable 100–900) for display: the name, every `h2`, board
  destinations, readout-strip figures, metric figures. An industrial condensed face out of a signage
  tradition; it holds at plate scale and stays condensed enough to set a long name on one line.
- **Archivo** (variable) for everything read as language, worked across its `wdth`/`wght` axes.

No monospace anywhere. The tabular character comes from `font-variant-numeric: tabular-nums`, which
is what a real board uses.

| Role | Setting |
|---|---|
| Name | Big Shoulders 800, `clamp(56px, 10.5vw, 118px)`, tracking `-.022em` |
| `h2` | Big Shoulders 800, `clamp(38px, 6vw, 68px)`, uppercase |
| Legends, status, labels | Archivo `wdth 80–82, wght 700–800`, 10–11px, `letter-spacing .09–.14em`, uppercase |
| Prose | Archivo `wdth 100, wght 400`, 17px/1.62, measure capped 66ch |
| Highlighted prose | yellow spread with `box-shadow`, never padding — padding pushed a visible gap between the phrase and the punctuation after it |

## Motion

Two authored moments, ranked. Everything else snaps with `steps()` timing, which suits plate
material: a bolted panel does not glide.

**1 — The plate (focal).** Moving between the two rooms is a cross-document View Transition. One
material carries it: `clip-path` on the root snapshot. Going deeper, the new room opens from a
horizontal band like an aperture and fills the frame; coming back, the plant floor rises into place.
The outgoing page is held perfectly still and the incoming one is clipped in over it. 420ms,
`cubic-bezier(.22, 1, .36, 1)` — pointer events are blocked for the whole transition, so anything
longer reads as a hang.

**Why the root and not a shared element.** A named `door` on both sides would morph the doorway's
rectangle into the room literally, and that was the first design. It was dropped: making it read
correctly requires the `door` group to paint above the outgoing root snapshot but below the incoming
one, and cross-group `z-index` on `::view-transition-group()` is the part of this API where engines
diverge most. The aperture needs no cross-group ordering at all — one property, one group, the same
result in every engine that supports the feature. **No element on either page carries a
`view-transition-name` of `door`.** If a future edit adds one, it must exist on both pages, and
nothing else may share the name: two elements with one name in the old state aborts the entire
transition, silently, into a plain navigation.

**2 — The arrival.** The board's status column steps through glyphs and settles, one slat at a time
(`work.js` → `flap()`). Gated to a cold arrival at the top of the page: returning from the arcade
lands the visitor at the doorway, where the board is off screen, and running it there would spend
the moment on nobody.

### The shell's own motion

Not a third authored moment — the same material as the page transition, one floor down. Anything
that **opens** on this site opens on a `clip-path`, at every scale:

| What | How |
|---|---|
| The page transition | `clip-path` on the root snapshot, 420ms |
| The rail opening | `clip-path` from the collapsed edge, 260ms, with the labels staggered 30–170ms behind it |
| The mobile sheet dropping | `clip-path` from the top, 240ms |
| A section's keyline arriving | `clip-path` from the left, 260ms, one `IntersectionObserver` in `core.js` |

The keyline draw is the newest of these and the one most likely to be mistaken for a third
authored moment, so it is worth being exact about why it is not. **Only the rule draws.** No prose
fades, no card staggers, nothing translates; the reading experience is identical whether it runs or
not. It is the same single property, on the same curve, as the other three — the building bolting
its own lines in as you walk past it, at the smallest scale the material has. A reveal that moved
*content* would be a third moment, and would have to replace one of the two.

`core.js` adds the `.draw` start state itself rather than letting the stylesheet hold it, so a
visitor with scripts off never meets a rule clipped to nothing with no script coming to open it,
and a rule already on screen at load is left alone — arriving somewhere is not the same as being
there already, and that includes the doorway you land on coming back from the arcade.

The rail is **always** its open width and clipped down to `--edge`; hovering animates the clip.
Animating `width` would relayout the rail on every frame, and it would make `.page`'s offset
dependent on rail state instead of a static token. Clipped-away area is not hit-testable, so the
collapsed strip stays the only hover target and the open state cannot be entered by accident.

Two smaller state motions carry the same idea at component scale: a rail link's punched square
rotates 45° like a bolt being turned, and the mobile burger's three bars fold into a cross. Both are
transforms, both under 200ms.

### How the transition is wired

- The opt-in is **inline in each page's `<head>`**, not in `transition.css`: an external sheet is
  discovered behind the cross-origin font request, and the transition has a hard ~4s budget to first
  render.
- **Direction needs no JavaScript.** All pseudo-element styling is taken from the document you
  navigate *to*, and there are exactly two pages, so the destination alone decides the direction.
  Each page declares its own type — `index.html` `to-work`, `play.html` `to-play` — and
  `transition.css` branches on `:active-view-transition-type()`. No types plumbing, no `pageswap`,
  no `pagereveal`.
- `.rail` and `.up` are `position: fixed`. Without their own `view-transition-name` they are captured
  inside the root snapshot and dragged by its clip-path. Named, they are lifted out — and because
  chrome is identical in both rooms, the correct animation for them is none at all.
- The rail's hover width is pinned during a transition. The cursor is on a rail link at the moment
  you click one, so the outgoing snapshot would otherwise catch it expanded at 236px and morph it
  down to 56px.
- The back-link's `#personal` fragment is **load-bearing**. Without it the work page arrives scrolled
  to the top and the visitor has to hunt for where they were — seven sections down. With it, the
  browser scrolls to the doorway before first render, so the aperture opens onto the right place and
  the return is symmetrical. It is also the precondition for ever adding the shared-element morph.
- The board's own "Away from work" row links to `play.html` and is a second, equally valid route to
  the arcade. It carries no transition name, and neither does the doorway (see above).
- Both pages prerender the other on hover via Speculation Rules, matched by **selector** rather than
  path so it holds on a GitHub Pages project subpath as well as at a domain root. `youtube.js` waits
  for `prerenderingchange` before calling out, so hover jitter over the doorway cannot spend function
  invocations on navigations that never happen.

### Reduced motion and degradation

The opt-in is nested inside `@media (prefers-reduced-motion: no-preference)`, so a visitor who asked
for less motion gets a plain instant navigation. That is the right degradation for a full-viewport
wipe, the motion class most associated with vestibular discomfort. A second layer in
`transition.css` neutralises the pseudos in case a future edit opts in unconditionally — note that
`core.css`'s `*` reduced-motion block does **not** reach them, because `*` matches elements and
these are not elements.

Browsers without cross-document view transitions perform a plain navigation. No error, no console
warning, nothing to fall back to.

## Interaction

A plant floor is not alive because things drift about on it. It is alive because the machinery is
**running**, and because it **answers when you touch it**. Everything here is one of those two, or
it is a control that does real work. Nothing on this page reveals, parallaxes or tilts.

### The press, and its inverse

The feedback vocabulary is still one gesture. `:active` pushes a plate *into* the wall — `+3px`
translate, offset down to `--drop-in`. Hover on the large plates does the same thing outward:
`-3px` translate, offset up to `--drop + --drop-in`. Both offsets are derived from the two
construction tokens rather than written as numbers, so they follow `--drop` down to 5px at the
narrow breakpoint instead of pretending 9px is a real dimension. Project cards and course plates
lift; buttons press; rows light. That is the whole set.

Everything that was previously rendered once and never touched again — the manifest, the facts
strip, the toolkit rows, the board's slats — now answers. The board is the one place
that answers *selectively*: hovering a row lights its status cell, **except** the live row, because
exactly one thing on this page is running and a hover must not repaint that away.

Which row is live follows what is actually running. While the Samsung track ran it was Training.
With every programme finished, it is **Get in touch** — `boarding` — because the job left open is
the visitor's, and it is the last row a recruiter takes.

### The readouts

Real figures, or they are not on the page (rule 6).

- **The shift clock.** Cairo local time, ticking, in the origin line. `Africa/Cairo` is pinned
  rather than read off the visitor's machine: the figure means *his* local time, which is the whole
  reason it sits beside "Cairo, Egypt", and it has to stay true for someone reading from Berlin.
  The tick is aimed at the real second boundary so it cannot drift, and it stops entirely while the
  tab is hidden. A readout is not an animation — this costs rule 7 nothing.
- **The rail gauge.** How far through the document you are, down the corridor wall. It rides the
  scroll pass that already exists rather than opening a second listener, and JavaScript writes one
  number — `--prog` — with the stylesheet doing everything else. On the collapsed top bar it lies
  down across the *top* edge and takes `--chrome-acc`: the bar is safety yellow end to end, so the
  wall's yellow fill would be invisible on it, and at the foot it would merge with the bar's own
  bottom keyline into one thick line.

The live Samsung timetable, its `session N of M` progress bar and the midnight re-derive that kept
it honest were all retired in November 2026, when the course finished. A completed agenda is
history; the course plate says it in one line. Nothing on the work page reads today's date any
more, which is why `core.js` no longer exports `today`, `day` or `fmt`.

### The part index

A tag is a stamped part number, and the same part turns up in several machines. Pointing at one
lights every place it is used — the toolkit row, the current role, each build that runs on it — so
the page shows its own wiring instead of leaving a reader to search for it. Selecting one filters
the racks.

The toolkit's tags are therefore real `<button>`s, not spans: a control that only answers a mouse
is not a control. The index is built once from what is actually on the page rather than from a
second copy of the data, so there is no list to keep in step, and one delegated listener covers the
document rather than one per tag.

Two things it deliberately does **not** do. A filtered-out build is dimmed, never hidden — it stays
readable, focusable and in the accessibility tree, because the rack has not gone anywhere. And a
part that no build on this page lists — most of a toolkit, honestly — says so in words rather than
greying out every rack to prove it. Selecting `Java` and watching the whole section go flat
punishes a fair question.

### Operating it

- `j` / `k` step section to section, off the same index and the same 150px line the scroll spy
  uses, so the jog and the rail highlight can never disagree. No modifiers, and never while a form
  field has focus. Focus moves with the viewport, so a keyboard visitor can carry on tabbing from
  where they landed. It is mentioned in the footer only where there is a keyboard to use it.
- Each build carries a stable id and a copy-link control. The clipboard behaviour lives in
  `core.js` and both the contact panel and the project cards call it, so "copied" cannot come to
  mean two different things in two files — and nothing is ever reported as copied unless it was.
- In the arcade, picking an upload plays it in the frame that is already there. The rows stay real
  links: a modified click, a middle click and a scripts-off visit all still go to YouTube. Playing
  in place is an enhancement on top of a link that already worked, which is the only way it is
  worth doing.

## States

A failure is a job that stopped mid-step, and it reports what actually happened and what to do next
— never a fake success. The contact receipt names the server status, keeps the sender's text, and
hands them a mailto and a WhatsApp link that still carry the message.

- **Live** — `--live` field, near-black type
- **Done / arrived** — `--signal` type on the ordinary ground
- **Scheduled** — `--faint` type
- **Fault** — `--fault` field with `--fault-in` type, recovery in the body

State colours never live in JavaScript. `contact.js` toggles `.is-ok` / `.is-bad`, which resolve
through tokens — the previous build hard-coded `var(--cy)` and `var(--err)` into JS and both silently
died when the stylesheet that defined them was deleted.

## Accessibility

- The rail markup is **static in both documents**, so the site navigates with JavaScript off and the
  current-page state is correct at first paint. `nav()` only decorates it. The previous build built
  the rail from JS, which left the page with no navigation at all when scripts failed.
- `aria-current="page"` for the whole-document match, `aria-current="true"` for the in-page section
  match. The scroll spy is keyed on `data-id` / `data-page`, not on link index — an index-based spy
  pins the highlight to the first link on a page whose sections it does not have.
- A skip link is the first focusable element on both pages, parked at `top: -200px` rather than
  transformed: `translateY(-200%)` only clears the element's own height, which on the mobile top bar
  left it partly visible.
- `:focus-visible` is a 3px `--live` outline with offset. Selection, caret and scrollbars are themed
  from the palette on both pages.
- A field that fails validation carries `aria-invalid` and is pointed at its own message with
  `aria-describedby`. The red ring is only half of it: without the description, a screen reader
  announces "Name, invalid" and offers no way to find out what is actually wrong.
- The status pills that change text without anything moving — the form's endpoint state, the
  YouTube panel's feed state, the toolkit's selection count — are polite live regions, so a change
  is announced rather than only drawn.
- The board's status cells hold nonsense while they are scrambling, so they are hidden from
  assistive tech until they land. A screen reader should never be offered a row whose status reads
  "qkxbe".
- Escape closes the mobile sheet and returns focus to the button that opened it, and also clears a
  toolkit selection. Nothing this site opens is a trap.
- Every new control is a real button or a real link. The one exception by design is that filtered
  builds are dimmed rather than removed, so what is on the page never disagrees with what is in the
  accessibility tree.

## Responsive

Narrow screens drop columns; the type holds.

| Width | What changes |
|---|---|
| ≤1080px | gutters tighten to 32px |
| ≤1020px | contact stacks; the two arcade panels stack |
| ≤940px | hero stacks; the portrait drops its crop and shows the whole frame, capped at 460px |
| ≤900px | the rail lies down into a 56px top bar with a burger and a sheet; its clip is released; the hero's top padding tightens |
| ≤860px | the board drops its Detail column; project stages, the training rack, toolkit and the doorway go single-column; the project meta chip becomes a full-width line |
| ≤620px | gutters 20px; the offset drops to 5px; form pairs, project headers and the small-builds rows stack; project readouts tighten to two-up |
| ≤520px | the board drops its header and each row becomes a stacked slat |
| ≤440px | the Clash deck goes 4→2 columns |

## Operating notes

The README is deliberately a single line, so the handful of facts that break things silently when
forgotten live here instead.

**Caching.** There is no `?v=` cache-busting anywhere any more. `vercel.json` sets
`Cache-Control: public, max-age=0, must-revalidate` on `/(CSS|js)/(.*)` and on `*.html`, so editing
a file and pushing is enough. It went from 4 tags in 1 file to ~14 across 2, and a half-finished
bump would have served one room with the other's palette. On a host without that config, a hard
refresh is how you see your own changes.

`cleanUrls` is deliberately **off**. It would 308-redirect `/play.html` to `/play`, adding a round
trip inside the page transition, and `python -m http.server` 404s on `/play` — a dev/prod mismatch
that is not worth URL-shape purity.

**The domain appears in five places.** `canonical`, `og:url` and `og:image` in both documents, plus
`sitemap.xml` and `robots.txt`. It is currently `https://abdulrhman-mohamed.vercel.app`. Relative
`og:image` is not reliably resolved by crawlers, which is why these are absolute and why moving host
is a five-file edit.

**Two runtime dependencies, both with a real fallback.** The contact form posts to Web3Forms with
the access key at the foot of `js/data.js`; the key is safe in public JavaScript because it only
permits sending to the owner's own inbox.

The YouTube panel never depends on a third party at the moment someone opens it. It used to race
four public CORS proxies against the channel's RSS feed, and both halves failed: the proxies go
down, and since late 2026 YouTube's `feeds/videos.xml` answers 404 for *every* channel. Now:

| Layer | What | Fails when |
|---|---|---|
| Snapshot | `data/youtube.js` (sets `window.YT_SNAPSHOT`) + the avatar saved over `Images/yeagx_logo.jpg`; a plain `<script>`, so it is in memory before `youtube.js` runs, from a server or from disk | the file is missing — effectively never |
| Live | `api/youtube`, a Vercel function, CDN-cached 30 min with a day of stale-while-revalidate | Vercel and every source below are down at once, on a cold cache |
| Last resort | `YOUTUBE.fallbackVideoId` | both of the above |

Server-side, `api/_youtube.js` tries three sources in order: the YouTube Data API v3 when
`YOUTUBE_API_KEY` is set (the dependable one), then the channel's `/videos` page (its embedded
`ytInitialData`, with exact dates off each watch page), then the RSS feed in case it returns. The
channel id is fixed there rather than read from the request, so the endpoint cannot become an open
proxy, and it must match `YOUTUBE.channelId`.

The snapshot is refreshed every six hours by `.github/workflows/youtube-sync.yml`, which commits
only when the channel changed, and by hand with `node scripts/youtube-sync.js`. A failed run writes
nothing, so it can never replace a good snapshot with an empty one. Two things to know: GitHub
pauses scheduled workflows after 60 days with no commits to the repo (re-enable it from the Actions
tab — the live endpoint covers the gap meanwhile), and the same `YOUTUBE_API_KEY` belongs in both
the repo's Actions secrets and Vercel's environment variables. Under `python -m http.server` there is
no `api/`, so the panel shows the snapshot and says `saved`.

The frame is a **poster, not a player**: the upload's own thumbnail as a real link to it, with a
plate-built play control. It becomes a `youtube-nocookie` player only when someone presses play, with
`referrerpolicy="strict-origin-when-cross-origin"` spelled out, because YouTube refuses an embed that
arrives without a Referer — its "error 153", which is what every page opened from disk produced. On
`file://` play stays the link it already is and opens YouTube, so the broken player card can never
reach the page. The snapshot job reads only the long-form uploads (`UULF…`, the Videos tab), so a
Short never displaces a real upload, and every source agrees on the list.

The two arcade panels are **always one height**, side by side or stacked: `grid-auto-rows: 1fr` with
stretched rows resolves every row to the taller panel. The spare height opens above each panel's last
block, so the shorter one ends on its footer — the upload list, the Clash note — never on a void.

**Running it.** `python -m http.server 5174`. No build step, no `npm install`, no bundler.

### Claims are checked against the repos they link to

Every project on the page links to a public repo, which means a visitor is one click from verifying
any claim. Three lines were corrected when the links went in, because the repos contradicted them:
`red.`'s "secure checkout and inventory control" (no payment gateway, no inventory admin exists),
`Rufuf`'s "built 95% solo" (its own credits name three people with distinct roles), and DocMind's
"built the entire frontend" (the repo lists three people on frontend).

A fourth was corrected later: the F1 warehouse was labelled `Personal project`, when it was in fact
the **graduation project for the DEPI track** and was built by six people. Both halves of that were
wrong in the same direction — it understated the credential and overstated the authorship — which is
the combination worth watching for. It now carries the programme, the year and the team size, and a
`My part` block that says he worked across the pipeline rather than owning a stage of it. On a
six-person build those are different claims, and only one of them is true.

Team size and role are stated where they are true. A named role on a four-person build reads as more
credible than an implied solo one, and it is the version that survives a reader clicking through.
Note that the page now carries two graduation projects — the CS degree's (DocMind, AASTMT) and the
DEPI track's (the F1 warehouse). Each names its programme, which is what keeps them apart; the rack
label `Graduation project · Computer Science · AASTMT` is doing that work and should not be shortened.

That makes three graduation projects as of November 2026: Smart Grid Monitor is the Samsung
Innovation Campus track's, and its meta chip says `SIC graduation project` for the same reason. Every
figure on its plate comes from that repo's README — the 25 planted and 25 found, 9,649,221 meter
messages, 15 dbt tests, the 15-minute Airflow cycle — and its `My part` is the README's own team
table: cloud, integration, orchestration and serving. Detection (dbt) and the Spark jobs were
teammates' work, and the plate does not claim them. The README's own caveat that the rules are tuned
to the simulator is kept on the page as well, because a 100% score with no caveat reads as a
number nobody checked.

## Rules a future edit must not break

1. `--live` stays reserved, and only ever as a field with near-black type on it — never as type.
2. Two faces. Display needs come out of Big Shoulders; language needs come out of Archivo.
3. The plate is the only container: 3px keyline, 6px hard offset, zero radius, no blur. No nested
   plates.
4. Chrome does not invert. New shell parts read `--chrome-*`, not `--ink` / `--paper`.
5. No eyebrow or kicker above a heading.
6. Numbers on the page are real or they do not appear. Team projects say so, and say which part was
   his — the rack label and the "My part" block exist so that credit is never implied by omission.
7. Two authored moments, ranked, plus the shell's own reveals. New *authored* animation replaces one
   of the two; it does not join them. Anything that opens, opens on a `clip-path` — never on `width`,
   `height`, or padding.
8. State colour lives in CSS. JavaScript toggles classes, never colours.
9. The arcade is a token inversion in `play.css`. If it starts overriding structure, the two rooms
   have stopped sharing a grammar.
10. The back-link keeps its `#personal` fragment.
11. The transition stays pure CSS. It needs no JavaScript today, and adding any is a regression:
    scripts do not run before first render without a parser-blocking `<head>` script, which is what
    the JS-off guarantee exists to avoid.
