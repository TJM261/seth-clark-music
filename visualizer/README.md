# Visualizer Studio

A browser-based music visualizer. Drop in a track, shape the look while it
plays, then record the canvas and the audio together into a video file.

Everything runs locally in the browser — no upload, no server, no build step,
no dependencies. Your audio never leaves your computer.

## Running it

Double-click `index.html`. It opens in your browser and runs entirely on your
machine — no install, no build step, no server, no internet connection.

Chrome or Edge are the best choice. Safari and Firefox play and preview fine,
but their canvas recording is patchier and neither can write MP4 here.

Your audio never leaves your computer. The file is read straight off disk by
the browser, so there is nothing to upload and nothing is sent anywhere.

## On a Mac

Nothing to install and nothing to configure. Unzip the folder anywhere —
Desktop, Documents, wherever — and double-click `index.html`.

macOS will not warn you or block it. Gatekeeper only challenges executables,
and this is a plain web page, so there is no "unidentified developer" prompt
and nothing to allow in System Settings.

**Open it in Chrome, not Safari.** Double-clicking uses whatever your default
browser is, which on a Mac is usually Safari. To be sure, right-click
`index.html` → **Open With** → **Google Chrome**. Once open, bookmark it or
keep the tab; it reloads from disk like any page.

Why Chrome rather than Safari on a Mac:

| | Chrome / Edge | Safari |
| --- | --- | --- |
| Preview and playback | Yes | Yes |
| Recording video | Yes | Unreliable — canvas recording has long-standing bugs |
| MP4 export | Yes | Sometimes |
| Background blur | Yes | Only on recent versions |

The app adapts where it can: it uses Safari's prefixed fullscreen and audio
APIs, and if the browser cannot blur canvas content the Blur slider disables
itself and says "unsupported" rather than silently doing nothing. Recording
is the part that genuinely needs Chrome.

Apple Silicon and Intel Macs behave identically here — it is all standard web
APIs, with no native code and no architecture-specific anything.

A Retina display costs you nothing: the canvas always renders at the export
resolution you picked, so a 1920 × 1080 export is a true 1920 × 1080 whatever
the screen is doing.

**Where your files go.** Recordings land in your normal Downloads folder. The
track you drop in is only ever read from disk — it is not copied, moved, or
uploaded anywhere.

## Making a video

1. Drag an audio file onto the stage (MP3, WAV, FLAC, M4A, OGG).
2. Pick a scene and dial in the look. Everything updates live while playing.
3. Type the title and artist, and add cover art if you want it on screen.
4. Under **Export**, choose a format — 16:9 for YouTube, 9:16 for Reels and
   Stories, 1:1 or 4:5 for feed posts.
5. Hit **Record video**. Playback restarts from zero and recording runs in
   real time, so a four-minute track takes four minutes.
6. It stops itself at the end of the track (or click **Stop & save**). The
   finished file appears as a download link under the button.

**Keep the tab visible and in the foreground while recording.** Browsers
throttle animation in background tabs, which drops frames in the capture.

### Recording a clip

By default the whole track is captured. Tick **Record a clip** under
**Export** to take a fixed stretch instead.

- **Start at** accepts `1:23` or plain seconds. **Playhead** fills in
  wherever you are in the track, so you can scrub to the drop and grab it.
- **Length** offers 8, 15, 30, 45, 60 and 90 seconds, or a custom value.
- **Preview clip** plays exactly what will be captured, without recording.
- The stretch is marked on the scrubber, and the file is named with its
  start and length (`track-42s-15s-1080x1920.mp4`), so several clips from
  one song stay apart.

Recording stops on the track's own clock rather than a timer, so a stall in
playback cannot cut the capture short.

**Platform lengths.** With a clip length set, the Export panel lists which
platforms it suits. These were checked in October 2026 and live in one place
— `Viz.PLATFORMS` in `js/overlays.js` — so they are easy to correct.

| Platform | Length | How firm |
| --- | --- | --- |
| Spotify Canvas | 3–8s, loops, vertical 9:16 | Official spec, firm |
| YouTube Shorts | up to 3 min, vertical or square | Firm |
| Snapchat Spotlight | about 5–60s | Sources disagree; some now say 3 min |
| Instagram Reels | usually up to 3 min | Varies by account |
| TikTok | 10 min in app | Longer uploads on some accounts |

Names marked `~` in the app are the unreliable ones. Treat the app's own
upload screen as the real answer, and remember that shorter nearly always
performs better than the maximum — the limits are ceilings, not targets.

### Choosing a format

Under **Export**, pick the file format:

- **MP4 (H.264 + AAC)** — plays everywhere and imports straight into editors
  and phones. Pick this unless you have a reason not to.
- **WebM (VP9 + Opus)** — smaller for the same quality, and accepted directly
  by YouTube, but many editors will not open it.

MP4 is offered only when the browser can genuinely encode H.264. Chrome and
Edge on macOS and Windows can; Chromium builds on Linux usually cannot,
because they ship without the patent-encumbered codecs. Where it is
unavailable the option is greyed out and says so.

That check is deliberately strict. Chrome will answer "yes, I support
video/mp4" and then hand back an MP4 container with VP9 inside it — a file
that plays in a browser but that QuickTime, Premiere and most phones refuse
to open. Rather than produce one of those, the app offers WebM.

If you are stuck with WebM and need MP4, convert it once:

```sh
ffmpeg -i visualizer.webm -c:v libx264 -crf 18 -preset slow \
       -pix_fmt yuv420p -c:a aac -b:a 320k visualizer.mp4
```

That is also worth doing for a WebM you plan to edit: browser-recorded WebM
carries no duration header, which makes some editors scrub badly.

Monitor volume is tapped *after* the analyser, so you can turn your speakers
down — or all the way off — while recording without changing the level in the
exported file.

## Layers

A composition is a stack of layers, each one a scene with its own placement.
Add as many as you like — four bar layers facing different edges, two ring
layers at opposite corners, a wave laid diagonally over a radial. Layers draw
bottom-up, so the top row of the list sits in front.

Each row has: **👁** show/hide, **↑ ↓** reorder, **⧉** duplicate, **✕** delete.
Click a layer's name to edit it.

The sidebar is an accordion: opening a section closes whichever was open, so
the controls stay a screen rather than a scroll. Click an open heading to
close it and see them all at once.

**Placement** applies to every scene, so anything can go anywhere:

- The **3×3 grid** drops the layer into a corner, edge or the centre in one
  click. Coming from full frame, it also halves the size to suit a corner.
- **Horizontal / Vertical** place the layer's centre. The range runs past the
  edges, so a layer can sit half off-frame.
- **Width / Height** size it, up to twice the frame. **Lock** keeps the
  aspect ratio while you drag either one.
- **Rotation** turns it freely — a wave at 45°, bars raking diagonally.
- **Opacity** and **Blend** (Add, Screen, Overlay, Multiply, Difference)
  control how it sits over the layers beneath. Add and Screen are the ones
  that make overlapping glows build rather than occlude.

Placement is stored as a fraction of the frame, so a composition laid out in
16:9 keeps its proportions when you switch the export to 9:16.

Each layer carries its own **Detail**, **Thickness**, **Glow**, **Spin** and
**Mirror**, plus whatever options its scene declares.

**Motion trail** lives under **Look**, not on the layer — it smears the whole
field at once, so it applies to the composition as a whole.

## Scenes

| Scene | What it does | Its own options |
| --- | --- | --- |
| **Bars** | Log-spaced frequency spectrum. | Direction (up, down, left, right), baseline at the edge or centred, reflection |
| **Radial** | Spectrum wrapped around a pulsing ring. | Arc (a full circle or a fan), start angle, inner radius, centre ring |
| **Wave** | Oscilloscope traces of the waveform. | Straight line or looped circle, number of traces, amplitude |
| **Particles** | A field thrown out from an emitter. | Emit from centre or any edge, direction (away, inward, fixed angle), spread, speed, emitter size |
| **Rings** | Spectrum-deformed blob shedding ripples on the beat. | Blob and ripples independently, ripple speed, base size |
| **Frame** | Spectrum along every edge at once. | All four sides or one pair, facing in or out, inset, reach |
| **Ripple** | Raindrops landing on water, each sending out a train of rings. | Where drops land, rings per drop, spread speed, persistence, idle rate |
| **Ocean wave** | Rolling swells, stacked front to back, with foam on the crests. | Swell count, roll speed and direction, height, water line, crest foam |
| **Froth** | Churning sea foam, as a band along an edge or filling the layer. | Where it sits, band depth, churn, crispness |
| **Bubbles** | Bubbles that rise, wobble, catch the light and pop. | Flow (rise, along an angle, circling current, winding stream), angle, speed, size, wobble, pop on the beat |
| **Mist** | Slow drifting fog. | Drift angle and speed, cloud size, density, swells with the music |
| **Ice** | Cracked ice with glints running along the fractures, and frost shimmer. | Cracks, shimmer or both; pattern seed, crack density, shift on the beat, glint speed |
| **Flow (path)** | Makes whatever is underneath ripple like flowing water, inside a region you outline. | Region, area or band, band width, flow direction, distortion, wave size, speed, caustics, tint, soft edges |

**Frame** is the quickest way to get the edges moving on all sides. For finer
control use four **Bars** layers, one per direction.

The water scenes look like water on a cool palette — **Ice**, **Midnight**
or **Forest**. On **Ember** or **Gold** the same scenes read as lava or
molten metal, which is a fine thing to want, but it is not what "ocean wave"
suggests. Layering them is the point: an Ocean wave low in the frame, Froth
at the waterline, Bubbles rising through it and Mist over the top.

### Flow (path)

This one works on the pixels already drawn beneath it — the background
image, the artwork, other layers — and resamples them in travelling strips
so they ripple. Put it **above** the layers you want to distort.

Press **Draw region** and click points on the preview to outline the area.
Double-click or press **Enter** to finish, **Esc** to abandon. **Clear**
removes the outline, and with no outline the whole frame flows.

- **Region is** — the enclosed area of your outline, or a band of a given
  width running along it, for a river or a stream.
- **Distortion**, **Wave size**, **Speed** — how hard, how large and how
  fast the ripple travels. **Flow** picks sideways or up-and-down.
- **Caustics** adds the bright bands that slide across a pool's surface.
- **Water tint** colours the region from the palette.

Because it has to line up with the pixels underneath, this scene works in
canvas space: the layer's position, size and rotation sliders do nothing
here. The outline is the region. Opacity and blend still apply.

Shared reactivity controls (under **Reactivity**) apply to every layer:

- **Sensitivity** / **Bass boost** — how hard the visuals react. Turn these
  down for loud masters, up for quiet or sparse material.
- **Smoothing** — low is twitchy and percussive, high is fluid.
- **Beat sensitivity** — lower catches more beats, higher only the hardest hits.

Bands are spaced logarithmically between 30 Hz and 16 kHz, with a tilt that
lifts the high end. Linear FFT bins would crowd everything musical into the
left few percent of the screen. Layers set to the same **Detail** share one
computed spectrum, so adding layers costs drawing time, not analysis.

## Backgrounds

Pick a background image and it fills the frame edge to edge — scenes, text
and artwork all layer on top of it. Choosing a file switches the background
mode for you; the **✕** next to the picker removes the image and drops back
to the palette gradient.

| Fit | What it does |
| --- | --- |
| **Fill frame** | Scales until the frame is covered, cropping the overflow. The default, and what you want almost always. |
| **Full width** | Matches the image width to the frame width. For a 16:9 image in a 16:9 export this is identical to Fill frame; in a vertical export it letterboxes above and below. |
| **Fit whole image** | Shows the entire image, letterboxing whatever is left over. |
| **Stretch** | Forces the image to the frame exactly, distorting the aspect ratio. |

A 16:9 image in a 16:9 export fills the frame exactly under every fit mode.
The modes only diverge when the image and the export shape disagree — most
obviously exporting a 16:9 photo to a 9:16 reel, where **Fill frame** crops
the sides and **Fit whole image** letterboxes instead.

- **Zoom** pushes in past the fit, for cropping tighter or hiding an edge.
- **Dim** darkens the image so the visuals stay readable on top. Photos
  usually need 30–60%; the default is 30%.
- **Blur** softens it into a wash. It overscans slightly so no dark halo
  creeps in at the edges.
- **Pulse background on beat** nudges a slow zoom on each beat.

The scaled, dimmed and blurred image is composed once and cached, so none of
these cost anything per frame — they won't drop frames in a recording. It's
recomposed only when you change a setting or the export size.

Artwork (under **Overlay**) is a separate thing: a square cover-art badge
placed in the frame, not a background. Its **✕** removes it too.

## Text

The **Text** panel adds free-standing text, separately from the title and
artist in **Overlay**. Add as many items as you like; each has its own
content, styling, placement and timing. They draw above everything, so
motion trails never smear them.

- **Type** — font, weight, size, letter spacing, line height, italic, caps.
  Enter makes a new line.
- **Placement** — alignment, horizontal and vertical position, rotation.
  Position is a fraction of the frame, so it survives a format change.
- **Colour & effects** — colour and opacity, an outline, a drop shadow, a
  rounded background box with its own colour, opacity, padding and corners,
  and an optional pulse on the beat.
- **Timing** — tick **Only show for part of the track** to give an item a
  window in seconds. **Match the clip range** snaps it to whatever clip you
  have set up, which is the quick way to caption a 15-second cut.

Fonts are the ones already on the machine rather than webfonts, so nothing
is downloaded and the app still works with no internet connection.

## Presets

**Save** stores the current look under a name in your browser. Title and
artist are deliberately left out, so one preset works across a whole release.
Settings also autosave, so reopening the page brings back where you left off.

Presets live in `localStorage`, which means they're per-browser and not
backed up. Background and artwork images are stored inline, so a couple of
large images can fill the quota — the app will tell you if a save fails.

## Layout

```
visualizer/
├── index.html            markup for the whole UI
├── css/style.css
└── js/
    ├── util.js           drawing and maths helpers
    ├── palettes.js       colour palettes + ramp interpolation
    ├── audio-engine.js   playback, FFT, band mapping, beat detection
    ├── renderer.js       background, trails, overlays, the frame loop
    ├── recorder.js       canvas + audio -> WebM
    ├── app.js            UI wiring, presets, persistence
    └── scenes/           one file per scene
```

### Adding a scene

Drop a file in `js/scenes/`, register it on `Viz.scenes`, and add a
`<script>` tag for it in `index.html`. It appears in the scene lists
automatically, and its `options` become controls in the layer editor.

```js
Viz.scenes.myScene = {
  name: "My Scene",
  options: [
    { key: "mode", label: "Mode", type: "select", def: "a",
      choices: [["a", "First"], ["b", "Second"]] },
    { key: "size", label: "Size", type: "range", def: 0.5,
      min: 0, max: 1, step: 0.01, fmt: "pct" },   // fmt: pct | deg | x
    { key: "glowy", label: "Extra glow", type: "check", def: true }
  ],
  draw(ctx, w, h, a, s, t, dt) {
    // w, h      THIS LAYER's box. Position, rotation and scale are already
    //           applied, so always draw as if you own the whole box.
    // a.bands   Float32Array, 0..1, low -> high frequency
    // a.wave    raw time-domain samples
    // a.bass / a.mid / a.treble / a.energy   0..1
    // a.beat    true on the frame a beat lands
    // a.beatEnv 1 -> 0 decay after each beat, good for pulses
    // s.colors  three palette colours
    // s.params  shared per-layer controls (count, thickness, glow, spin, mirror)
    // s.opts    this scene's declared options
    // s.store   scratch space private to this layer — keep particle pools and
    //           other persistent state here, never on the scene object, or two
    //           layers of the same scene will fight over it
    // s.scale   size factor vs 1080p, for resolution-independent widths
  }
};
```

Layers draw onto an offscreen canvas so motion trails smear only the
visuals — text and artwork stay crisp on top.

## Shortcuts

- `Space` — play / pause
- `F` — fullscreen
