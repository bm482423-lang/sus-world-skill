# Task: model set objects with Sculta

Sculta is a command-line 3D modeller, installed in this engine folder: `node_modules/.bin/sculta`.
Language reference: `sculta spec`, then `sculta spec --topic patterns`, `curves` or `deform`. A finished example: `sculta/exemplo-faro.sculta`.

The objects are for a children's cartoon with flat colours and a dark ink outline, seen from close up on a phone.

Rules
- Metres, Z up, front faces -y, base at z=0, centred on x=y=0. Keep the sizes given for each object: characters are 1.6 tall and stand next to them.
- Real detail that reads in close-up: openings cut in the wall, frames, planks, rims, legs, handles, relief. Rounded shapes, no bare boxes.
- One named part per colour. EVERY part gets `| mat("name", color=(r,g,b))` with flat bright cartoon colours, 0..1.
- A part that lights up or moves in the video is a part of its own, with the name given in the request.
- Window glass parts start with `glass` (they glow). Thin things (rails, bars, knobs) go in parts starting with `thin_` (thinner outline).
- Cut each opening about 0.04 wider than the hole in its frame, or the surfaces flicker.
- Under 30,000 faces per object. Prefix helpers with `_`.

Work, for each object
1. Write `sculta/<name>.sculta`.
2. Run `bash objetos.sh <name>`.
3. LOOK at `sculta/<name>.png` with the Read tool and correct what is floating, sunk, badly placed or out of proportion. 2 or 3 passes, no more.
Lint warnings about disconnected shells and touching parts are fine. `FAIL` is not.
Only write inside `sculta/`. Answer with one line per object: name, part names, what you are unsure about.
