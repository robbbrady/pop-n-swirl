# 🍦 Pop & Swirl

A cozy, single-file arcade game: run your own frozen-yogurt shop. Grab flavors from the freezers, add toppings, and serve customers before their patience runs out. Earn cash and spend it in the shop on new flavors, toppings, and perks.

**▶ Play it now:** https://robbbrady.github.io/pop-n-swirl/

## How to play

| Action | Desktop | Mobile |
|---|---|---|
| Move | WASD / arrow keys, or click to walk | Left-side floating joystick, or tap to walk |
| Grab / serve | E or Space | Tap a station — walk over & auto-interact |
| Pause | P | ⏸️ button |
| Shop | B | 🛍️ button |

- 🧊 Grab a flavor at the freezers (left wall)
- 🍡 Add up to 2 toppings at the bar (right wall)
- 🤲 Serve at the counter — match the order bubble before the timer empties
- 💰 Faster serves = bigger tips. Spend earnings on flavors, toppings & perks (speed, tip jar, comfy bench, neon sign)
- 🌙 Each day is 8 shop hours (10 AM – 6 PM). Visit the shop between days.

## Tech

One `index.html` — no build step, no dependencies. HTML5 canvas rendering, generative WebAudio music, touch + mouse + keyboard input, responsive layout for phones and desktop.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```
