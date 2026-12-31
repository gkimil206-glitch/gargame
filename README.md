<p align="center">
  <img src="docs/images/banner.png" alt="FireGame banner" width="100%">
</p>

# FireGame

A tactical 3D shooter that runs in your browser and on Android through a WebView. FireGame is an original game with its own characters, maps, weapons, and art. It is not affiliated with any other game.

**Play:** https://firegamecd.vercel.app/  
**Developer:** GarZx · **Team:** Team FireGame  
**Pages:** [About](about.html) · [Privacy](privacy.html)

> The pictures in this README are illustrations generated for the project and top-down layout previews drawn from the real map data. They are not in-game screenshots.

## Features

- **Battle Royale on city maps** - choose a drop zone, parachute in, open gold crates for weapons and armor, and survive as the safe zone shrinks in five phases.
- **Ranked mode** - 5 vs 5 rounds against bots that get faster and more accurate at every tier.
- **More modes** - Team Rounds, Team Deathmatch, Survival waves, Sniper War, Dagger Duel, and 1v1 Duel.
- **16 maps** - including four dedicated city maps: City Street, Neon Downtown, Harbor District, and Old Quarter.
- **Third-person or first-person camera** with image-only HUD: every round button, weapon slot, and ammo panel uses PNG icons in one consistent style, with no text labels.
- **Image icons only** - ranks, Evo Guns, modes, and currency use icon images, not emoji.
- **Customization** - characters, outfits, weapon skins, evolving weapons, and emotes bought in the store.
- **Lucky Royale** spin rewards and daily events.
- **Smoother characters** - eased joint movement, breathing and weight shift, and flowing ponytail and long-hair physics.
- **Cinematic look** - saturated colors, higher contrast, and a soft vignette (Graphics > Color look).
- **Graphics menu** - quality preset, render scale, shadow quality, soft shadows, city light reflections, rain, color look, FPS limit, and adaptive performance.
- **Audio** - weapon sounds, surface-based footsteps, and room echo.
- **Leaderboards** - online top 50 for Rank, Battle Royale (BR), CS (Team Rounds), Coins, and Diamonds. Needs the Friends service (Firebase).
- **Friends and party** - add friends by UID, invite them to a party, and chat (requires Firebase setup).
- **Auto fullscreen and landscape** on the first tap, plus an installable web app manifest.

## Evo Guns

Evo Guns are special weapons. Each has its own icon image and a special emote that unlocks at level 4.

| Evo Gun | Icon | Base weapon |
|---|---|---|
| Ember Dragon | <img src="assets/icons/evo-ar.svg" width="26" alt=""> | Assault rifle |
| Thunder Hawk | <img src="assets/icons/evo-sn.svg" width="26" alt=""> | Sniper rifle |
| Neon Cobra | <img src="assets/icons/evo-smg.svg" width="26" alt=""> | SMG |

## Rank system

<p align="center"><img src="docs/images/rank-ladder.png" alt="Rank ladder" width="90%"></p>

| Tier | Points needed | First-time reward |
|---|---|---|
| <img src="assets/icons/rank-0.svg" width="22" height="22" alt=""> Bronze | 0 | Starting tier |
| <img src="assets/icons/rank-1.svg" width="22" height="22" alt=""> Silver | 100 | 500 coins + 40 gems |
| <img src="assets/icons/rank-2.svg" width="22" height="22" alt=""> Gold | 250 | 1000 coins + 80 gems |
| <img src="assets/icons/rank-3.svg" width="22" height="22" alt=""> Platinum | 450 | 1500 coins + 120 gems |
| <img src="assets/icons/rank-4.svg" width="22" height="22" alt=""> Diamond | 700 | 2000 coins + 160 gems |
| <img src="assets/icons/rank-5.svg" width="22" height="22" alt=""> Master | 1000 | 2500 coins + 200 gems |

- A win gives +25 points, plus up to +10 for kills.
- A loss costs 18 points, reduced by up to 8 depending on your kills.
- Leaving a ranked match early counts as a loss.
- Open the **Rank** tab in the lobby for your progress and the full ladder.

## Battle Royale

<p align="center"><img src="docs/images/battle-royale.jpg" alt="Battle Royale mode art" width="70%"></p>

1. Pick a city map and tap the drop-zone map to choose where to land.
2. Parachute down and land.
3. Find gold crates for weapons, armor, and health.
4. Stay inside the blue zone. It shrinks over five phases and damages anyone outside.
5. Eliminate every bot to win.

Battle Royale is available on city maps only. Opponents are bots; online multiplayer matches are not implemented.

## City maps

<p align="center"><img src="docs/images/city-maps.png" alt="Top-down layouts of the four city maps" width="70%"></p>

## Controls

| Action | PC | Mobile |
|---|---|---|
| Move | W A S D | Left joystick |
| Aim / look | Mouse | Drag the right side |
| Fire | Left click | Fire button |
| Aim down sights | Right click | Aim button |
| Jump | Space | Jump button |
| Crouch | Ctrl or Z | Crouch button |
| Walk slowly | Shift | Walk button |
| Sprint (toggle) | X | Sprint button |
| Reload | R | Reload button |
| Switch weapon | 1 2 3 or mouse wheel | Swap button |
| Lean | Q / E | Lean buttons |
| Grenade / smoke | G / C | Grenade / Smoke buttons |
| Inspect weapon | F | Inspect button |
| Emote | V | Emote button |
| Shop | B | Shop button |
| Pause | P or Esc | Pause button |
| Show / hide key hints | H | Settings |

Key hints (for example `1`, `Ctrl`, `G`) are shown above each on-screen button. Turn them on or off in Settings, or press **H** during a match.

In the lobby, tap your character to open the emote circles. Emotes are bought in the store.

## Project structure

```
index.html              Page markup
css/main.css            All styles
js/boot.js              Loading screen
js/game.js              Engine, game logic, UI
js/i18n.js              Legacy translation helper (English only)
js/firebase-config.js   Firebase config and live settings
js/friends.js           Friends, party invites, chat, and leaderboard
assets/                 Icons, social card, mode art, and audio
assets/hud/             PNG icons for HUD buttons and weapon classes
assets/icons/           SVG icons for ranks, Evo Guns, modes, and currency
about.html              Team and trust information
privacy.html            Privacy notes
docs/images/            README illustrations
manifest.webmanifest    Web app manifest
admin-app/              Android admin app (Java)
.github/workflows/      APK build workflow
```

## Is this site safe?

FireGame never asks for passwords from other services, never asks for real money, and does not need an install. See the [About](about.html) and [Privacy](privacy.html) pages for who makes it and what is stored.

## Link preview image

The social card is `assets/og-image.jpg` (1200x630). It is referenced from the `<head>` of `index.html` so chat apps can show a preview. Chat apps cache previews, so a link posted earlier may keep its old look; add `?v=4` to the end of the link to force a refresh.

## Run locally

Browsers block some features on `file://`, so serve the folder over HTTP:

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

## Deploy

The project is static. Push to GitHub and connect the repository to Vercel; every push to `main` deploys automatically.

## Leaderboard note

Leaderboard values are sent by the game running in the player's browser, so a determined player can fake them. Treat the leaderboard as casual fun, not as a competitive or prize system.

## Friends and chat setup

Friends, party invites, and chat use Firebase Realtime Database with anonymous sign-in.

1. Enable **Anonymous** in Firebase Authentication.
2. Merge the `social` rules from `social.rules.example.json` into your database rules. Do not replace your existing rules or make the database public.
3. Test with two devices before releasing.

More detail is in `SETUP-TEMAN-UID.txt`.

## Tech

- Custom WebGL2 renderer written for this project
- Plain HTML, CSS, and JavaScript with no build step
- Web Audio for sound and room echo
- Firebase Realtime Database for friends and live settings
- Optional CC0 textures from [Poly Haven](https://polyhaven.com/) loaded at runtime

## Notes and limits

- Graphics are procedural low-poly shapes, not photorealistic.
- Not every device supports fullscreen or landscape lock. iPhone Safari does not.
- Online matches are not implemented yet.
