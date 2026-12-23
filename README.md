# Mori Neko Cafe UI

Six original fictional cafe manga UI components with genuinely functional local interactions.

[Live interactive cafe menu](https://brajesh31-dev.github.io/mori-neko-cafe-ui/)

| Chapter | Folder | Actual local function |
| --- | --- | --- |
| Counter Slip | receipt-counter | Fictional point receipt, quantities, undo, text export |
| Layered Cup | drink-builder | Exact model volume ratios and total-preserving rounding |
| Prep Card | recipe-scale | Scale invented prep quantities and JSON export |
| Window Seats | table-plan | Table capacity assignment, release and undo |
| Pastry Case | snack-stock | Bounded stock, actual tray counts and local export |
| Quiet Cup | visit-card | Actual elapsed local timer with pause/resume/reset |

Each chapter has independent HTML, CSS, JavaScript, original WebP, README, MIT license and package manifest. The seventh original WebP is the illustrated cafe cover. Everything is fictional; no real orders, payment, reservation, cooking, animal handling or dietary advice.

Serve the root via a static HTTP server. Create local archives with `npm pack .` or `npm pack ./receipt-counter`. No registry publication. Deployment is gated on actual three-width browser tests and clean offline archive installs.
