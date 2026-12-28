# TEER Lab v0.8.2

Interactive 3D educational simulator for transcatheter edge-to-edge repair.

Unofficial educational geometry prototype. Not for clinical use or a substitute for supervised device training. Includes pooled geometry derived from six public ImageCAS label maps. No individual CT scans are served. No affiliation with Abbott.

## Run
Open `index.html` in a modern browser. No installation, build, server or external dependencies are required. WebGL is preferred; Canvas is the fallback. Basic browser rendering and interactions have been smoke-tested; this does not establish clinical accuracy.

## Repository and deployment
- Repository: https://github.com/jorge0061/teer-lab
- GitHub Pages target: https://jorge0061.github.io/teer-lab/
- Under Settings → Pages, select Deploy from a branch → main → / (root).
- The repository root contains the buildless application. `.nojekyll` disables Jekyll processing.
- Publication is complete only after GitHub Pages deploys successfully.

## Test
Run `node test.cjs`. This checks the JavaScript syntax and numerical model invariants, not anatomical or clinical accuracy.

## v0.8.2
- Removed development comparison and alignment presets from the UI. Anatomical labels default to off and can be enabled in 3D display settings. CT-informed model and source attribution remain.

## v0.8.1
- CT-informed chambers, three sinuses of Valsalva, 3D and sectional views, SGC/CDS controls, and CT comparison. Keep ct.js and walls.js alongside index.html.
- Sources and limitations are in the in-app references. See [Hansen et al., STACOM 2025](https://github.com/Bjonze/Public-Cardiac-CT-Dataset), [ImageCAS](https://github.com/XiaoweiXu/ImageCAS-A-Large-Scale-Dataset-and-Benchmark-for-Coronary-Artery-Segmentation-based-on-CT), and [TotalSegmentator](https://doi.org/10.1148/ryai.230024).

## v0.2.1
- Added a collapsed reference menu for transseptal puncture, steering strategy, and MitraClip G4 clip selection. Each topic opens independently.

## v0.2.0
- Fixed viewport layout: 3D or TEE above a persistent control panel; the main screen does not scroll.
- Tap a category and an operation to reveal one slider at a time. State persists when switching views or categories.
- One selectable TEE plane at a time, fitted to the available canvas.
- Reduced decoration, compact metrics, and model information behind the help button.
- Responsive checks at 1280×720, 390×844, 390×667 and 844×390, including the display controls staying within the viewport.

## v0.1.0
- Initial standalone port of the conversation prototype.
- System push/pull translates the entire distal system along a fixed septal entry axis; curvature, orientation and puncture point remain unchanged in this approximation.
- Independent guide and sleeve axial frames, simplified straddle, independent grippers, geometric TEE slices and WebGL/Canvas view.
- Selected dimensions referenced from the SlicerHeart research model (not manufacturer specifications). The numerical model is independently implemented; no SlicerHeart source code or mesh is bundled.

## References
- [SlicerHeart ValveClipDeviceSimulator](https://github.com/SlicerHeart/SlicerHeart/blob/master/ValveClipDeviceSimulator/ValveClipDevices/devices.py) (BSD-3-Clause)
- [Simulation of Delivery of Clip-based Therapies within Multimodality Images](https://pmc.ncbi.nlm.nih.gov/articles/PMC8492527/)
- [Advanced Steering Maneuvers](https://pmc.ncbi.nlm.nih.gov/articles/PMC11588182/)

## Verification
- Numerical checks: `node test.cjs` passed, including 243 sampled configurations.
- Browser smoke check: WebGL view and geometric TEE slices render; System Push/Pull, independent G1 gripper, Transseptal mode and Reset respond. No console errors were observed during this check.
- These checks do not validate clinical behavior or all devices/browsers.

## Limitations / next steps
Anatomy and TEE projection are schematic. Steering signs, curvature, dimensions, friction, straddle exposure and grasping behavior require validation by experienced operators and reference data. The push/pull model does not simulate contact, constraints or secondary motion. No clinical validation. A distribution license for this project has not yet been selected.
