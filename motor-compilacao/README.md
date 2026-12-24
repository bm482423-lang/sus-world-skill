# Compilation engine (7 stories around a campfire, 1920x1080, 30 fps)
1. `segs.py` cuts the narration into 8 segments (segs.json). Story cut points are in `mix.py` (ST: name, video cut, audio cut).
2. `npx esbuild main.js --bundle --outfile=main.b.js`; needs npm: three, playwright-core, esbuild (+ Lilita font in node_modules) and Google Chrome. Paths assume /home/user/comp.
3. `render.mjs c|p worker n` renders campfire (c, 30 fps) and story background (p, 15 fps) frames to /tmp/fr, resumable.
4. `encc.sh` (c segments), `comp.sh k name cut` (story in its frame over the background; `par.sh` runs them 3 at a time), then concat c0 p0 c1 p1 ... c7.
5. `mix.py` -> /tmp/mix_raw.f32 (expects a/s_<name>.wav, 48 kHz audio of each video), then acompressor + loudnorm -14 LUFS.
6. `cover.mjs` makes the cover.
Story videos come from the public repo sus-world-media/videos.
