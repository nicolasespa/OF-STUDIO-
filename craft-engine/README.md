# OF* 2.0 — Craft Engine

Experimental branch. Production main remains unchanged.

Upstream: https://github.com/storytold/designcraft (MIT / Apache-2.0; retain notices and verify asset licenses).

## First milestone
Compile upstream web app with Rust >=1.95, wasm32-unknown-unknown and Trunk. Test original renderer on iPhone/iPad before replacing UI. The upstream browser build does not expose the desktop JSON control channel: implement a wasm-bindgen bridge to engine commands, not iframe automation.

## Integration contract
OF UI owns contextual tools, touch gestures and branding. Rust engine owns document, command history, composition and rendering. Map millimeters to engine units explicitly. Preserve original image bytes. Import legacy OF projects as copies only; never overwrite localStorage of production. Unsupported transforms and effects must be reported rather than silently discarded.

## Acceptance gates
- Build upstream web app successfully and record exact revision.
- Verify Safari WebGL2 fallback, touch drag, pinch and memory with large photos.
- Bridge create document, add text/image/frame, select, move, undo, save and export.
- Verify page sizes, bleed, font embedding and PDF output before claiming print readiness.
- Preserve existing OF UI and migrate projects only after round-trip tests.

No engine integration or compiled binary is present yet. This branch is not deployed.
