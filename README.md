# VELOCITY 6 — Garage & Stunt Edition
A reconstructed browser-based Three.js/WebGL teaching project.

## Launch on Windows
Extract the whole ZIP. Open the folder in VS Code, right-click index.html and select Open with Live Server. Internet access to jsDelivr and WebGL support are required. Or use START_GAME.bat with Python installed. Do not double-click index.html directly because the browser may block modules loaded via file://.

## Garage
Choose a Ferrari-inspired GT, Jaguar-inspired coupe, V12 supercar, SUV, pickup or cargo truck. Each has distinct geometry and arcade speed, acceleration, braking and handling parameters. Pick paint, driver and outfit. The rotating showroom renders 3D meshes. Press Start race.

## Controls
W/up accelerate; S/down/space brake; A/D or left/right steer; C cycles chase, bonnet, cockpit and side views; H horn; M mute; P/Escape pause. Touch buttons are available. The camera button also cycles views. Cockpit features a modeled dashboard, wheel and windscreen pillars. Return to garage from pause or results to change selection.

## Stunts
Approach a striped ramp in its lane at 50 km/h or more. A jump launches automatically, with gravity and landing sound. Landing awards 250 points. Below threshold, speed is reduced and damage occurs. Eight timed 50-second levels retain increasing speed limits. Drive safely around crossings. A collision with a crossing person or animal ends the race without injury imagery.

## Source files
- main.js — game loop, garage state, traffic, collisions, levels and UI.
- world.mjs — procedural 3D car and character models, showroom, dashboard, cameras, scenery and ramps.
- physics.mjs — reusable physics calculations and vehicle specs.
- audio.mjs — synthesized engine, tyre, horn, crash and jump/landing audio.
- tests.mjs — Node.js physics unit checks (`node tests.mjs`).

## Limitations and verification
The prior Version 5 archive was not accessible; this is a rebuild, not a byte-for-byte patch. The original high-score persistence was not restored. Cars are stylized original meshes inspired by vehicle categories, not licensed or photorealistic replicas. The cockpit is a simplified shared model and vehicle handling is arcade-style. Driver choices and outfits are cosmetic. Collision boundaries are simplified; traffic AI uses local heuristics. Three.js is loaded from a pinned CDN. JavaScript syntax and physics unit tests were checked; full live WebGL gameplay and audio playback were not verified in this environment.
