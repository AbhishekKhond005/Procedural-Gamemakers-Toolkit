# Safe Heist

Open **Safe Heist.html** directly in a WebGL 2 browser. It includes Three.js and runs offline.

Drag to orbit and scroll or pinch to zoom. Select Follow or press R to restore the moving camera. Space toggles playback. The left and right arrows pause and step by 1/30 second. Each clip repeats until you turn off the repeat icon.

**Safe Heist.glb** contains the figure, cabinet, safe, bag, and animated props. In Blender, import it with File → Import → glTF 2.0. The 18.4-second take uses baked object transforms sampled at 30 fps. The browser handles lighting, the changing status light, the ground, and the camera separately. The joint solver runs in the HTML source. The GLB has no bone rig.

## Source

The player template is in `player.html` and the scene and motion are in `scene.js`. Run `node safe-heist/build.cjs` from the project root to rebuild the HTML using Three.js and esbuild in `gable/node_modules`.

Run `node safe-heist/review.cjs` to check the motion, exercise the controls and capture frames using Playwright and Chrome on Windows. Supply specific times as arguments to choose the stills. Set the environment variable `BAKE` to `1` to rebuild and test the GLB. The review script also supports `MOBILE=1` or `WIDE=1` for viewport checks.
