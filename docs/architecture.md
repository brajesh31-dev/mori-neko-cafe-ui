# Architecture

The audited baseline contains one root gallery and six independent standalone documents. The package manifest enumerates all six folders, gallery resources, cover and root notices. Each chapter has an index, chapter-named JS/CSS, its own manifest, README, license and original WebP. There is no build framework or shared app state in these chapter scripts.

```mermaid
flowchart LR
  A[Gallery search and cards] --> B[One selected iframe]
  B --> C[Chapter root and labelled native controls]
  C --> D[Native event listener]
  D --> E[Chapter closure or input state]
  E --> F[Render text, disabled flags, DOM or CSS]
  E --> G[Explicit local file export where present]
  H[Standalone route] --> C
```

[Gallery script](../gallery.js) defines six metadata rows, each with folder, title, model category, description and art filename. It builds cards with DOM methods, handles trimmed lowercase substring search across the first four row values, and maintains one active slug, pressed state, preview text, frame title/source and standalone href. Clicking a card scrolls to the preview and focuses its title. On each iframe load the previous ResizeObserver disconnects; sizing reads the same-origin document's main region with a minimum 450px and responds to images and window size. Same-origin access failures are caught, not a cross-origin messaging bridge.

Each chapter binds exactly one root and queries its IDs. Quantity and stock use arrays with snapshot histories; seats use a Map and release stack; ratio and prep derive values from current inputs. Quiet Cup owns remaining/total/deadline/running/finished and a scheduled animation frame. There is no shared cache or state persistence; a new standalone document or iframe navigation starts defaults.

```mermaid
stateDiagram-v2
  [*] --> Ready
  Ready --> Running: start
  Running --> Paused: pause before deadline
  Paused --> Running: resume
  Running --> Complete: deadline elapsed
  Complete --> Running: restart
  Running --> Ready: reset or duration
  Paused --> Ready: reset or duration
  Complete --> Ready: reset or duration
```

The timer calculates actual remaining time from performance.now and frame timestamps in one browser context. It is not an external alarm, and background throttling can delay visible completion. Three chapter exports construct Blob/object URLs on explicit user actions and revoke URLs after one second. The [integration guide](integration.md) describes their exact data.

No module API, custom-element registration, CustomEvent or postMessage protocol is implemented. Keep chapters in separate document contexts and preserve required markup. See [privacy](privacy.md), [testing](testing.md), and the [root manifest](../package.json).
