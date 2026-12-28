# Crease & Carton Studio
**An original fictional graphic display studio and a working four-panel proportion bench.**

![Original red-oxide and graphite printed-board collage](site/assets/cover.svg)

Paper-like color fields, offset graphic sheets and four independently authored illustrative package-display studies form this original editorial portfolio. The local proof is a conceptual 2D strip of four rectangles, not a real carton net: change front width, side width and height, watch the actual SVG panel ratios and positions, and toggle divider annotation without altering geometry. No real product, packaging specification, fabrication, customer or engineering claim.

## Contents
- [Graphic display studies](#graphic-display-studies)
- [Run and edit](#run-and-edit)
- [Panel model](#panel-model)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Verification and deployment](#verification-and-deployment)
- [Provenance](#provenance)

## Graphic display studies
| Fictional preset | Front | Side | Height |
| --- | ---: | ---: | ---: |
| Oxide band | 240 | 100 | 180 |
| Low fold | 180 | 150 | 220 |
| Stripe register | 300 | 60 | 140 |
| Tall block | 140 | 100 | 240 |

![Original Stripe register graphic board](site/assets/stripe.svg)

The design combines oxide red, graphite and parchment, distinctive collage composition, numbered visual study plates and oversized editorial type. Four original graphic studies each get a detail route and a preset link; the portfolio contains no actual brand or product. The four-panel proof is an independent interactive visual exercise with bounded abstract quantities, not a design-for-manufacture tool.

## Run and edit
Python 3 generates deterministic HTML/CSS/JS and original SVG illustrations. Node.js executes independent model and actual app synthetic DOM tests. No package install or bundler.
```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
```
With an existing Chrome executable, set BROWSER and run `node tools/browser-check.mjs site`. Use HTTP for generated project-prefix resources rather than file://. Local loopback checks file bytes and exact versioned URLs. See [Editor](docs/EDITOR.md), [Design](docs/DESIGN.md), [Interaction](docs/INTERACTION.md), [Accessibility](docs/ACCESSIBILITY.md), [Testing](docs/TESTING.md), [SEO](docs/SEO.md) and [Deployment](docs/DEPLOYMENT.md).

## Panel model
```mermaid
flowchart LR
    Preset[Choose fictional study] --> Dimensions[Front/side/height]
    Sliders[Independent sliders] --> Dimensions
    Dimensions --> Strip[Front, side, front, side]
    Strip --> Sum["Total = 2 × (front+side)"]
    Sum --> Scale[Fit visual strip into graphic frame]
    Scale --> SVG[Actual rectangle widths and cumulative positions]
    Scale --> Dividers[Divider annotation]
    Checkbox[Annotation visibility] --> Dividers
    Sum --> Receipt[Exact width, height, ratio]
    Reset[Reset] --> Dimensions
```
Four rectangles share a common height. The two fronts and sides alternate. Total strip width is 2×(front+side) abstract graphic units. Front140–320, side50–160, height120–240 (step10). The viewBox is 1000×400 and visual display uses min(900/total,280/height) to fit a centered strip. Proportional rect widths and cumulative divider positions use that one scale. Annotation toggle is purely visual.
Default Oxide 240/100/180 yields total680 and ratio2.4:1. At front320/side160/height240, total960 and ratio2:1; actual displayed rect widths are300,150,300,150, height225 and x positions50,350,500,800. Tall block 140/100/240 uses height-constrained scale, total480 and centered width560/height280. Annotation state is independent and survives preset selection; reset restores Oxide and annotations on.
These are illustrative 2D ratios, **not practical dielines or packaging instructions**. No flaps, tabs, thickness, load, cut/fold manufacturing, materials, dimensions, tolerances or safety claims.

## Accessibility and privacy
Native preset selection and labeled sliders expose exact controls; Arrow/Home/End and touch work without dragging. Text receipt explicitly shows front, side, height, total and ratio. The visual annotation checkbox never changes numeric or graphical geometry; details are in textual receipts. Responsive desk stacks, visible focus and mobile Escape/focus restoration. No actual product/customer data, account, storage, analytics, contact, upload, download, commerce, media or external connection.

## Verification and deployment
Local static: 10 pages, 9 canonical routes, 127 refs, 6 original SVGs, reproducible builds. Independent 23,712 exhaustive combinations cover all presets, front/side/height values and annotation states, verifying exact total, independent aspect fit, cumulative rect positions/dividers and bounds. Actual app synthetic DOM verifies visible receipt, exact geometry and annotation independence, preset/reset. Real loopback matches all 22 generated files plus three content-versioned URLs. Genuine existing-Chrome fixture checks each route at three viewport widths and both motion modes, native keyboard End front width, real SVG getBBox and divider coordinates, annotation checkbox, height-bound preset, pointer/touch reset and exact asset URLs. Local Chrome unavailable. Initial hosted Verify passed, but the actual Pages Chrome fixture failed an unrealistically strict fractional getBBox precision assertion. The corrected fixture checks exact numeric panel and divider attributes at 1e-8 and true SVG bounds within a justified binary32 tolerance of 0.000125 SVG units; the integral extreme remains exact. See [Testing](docs/TESTING.md) for evidence. Corrected actual hosted Chrome and deployment passed at exact main `b61a5981122dd1bd218ee8f594a7b0530e76d657`: [Verify](https://github.com/brajesh31-dev/crease-and-carton-studio/actions/runs/52392388468), [Pages](https://github.com/brajesh31-dev/crease-and-carton-studio/actions/runs/52392388264), [CodeQL](https://github.com/brajesh31-dev/crease-and-carton-studio/actions/runs/52392388204). The [live panel proof](https://brajesh31-dev.github.io/crease-and-carton-studio/bench/) independently verified the default 240/100/180 total680, front End320 total840, side End160 total960, height End240 unchanged total960, annotation toggle preserving dimensions, Tall block 140/100/240 total480 and original reset. Broad independent public HTTP byte and actual custom404 checks remain deferred under the host boundary. See [Testing](docs/TESTING.md) for exact receipts. No release/registry/license claim.

## Provenance
[NOTICE.md](NOTICE.md) records the sole high-level inspiration [Foldex official Framer marketplace listing](https://www.framer.com/marketplace/templates/foldex/), broad collage editorial rhythm and topics only. No template, code, text, assets, visual layout or branding acquired/copied. Independent plain HTML/CSS/JavaScript, not a native Framer project. No license granted.
