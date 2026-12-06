# LociAR: Spatial Memory Palace

> Turn your room into a hands-free 3D memory palace on SPECS. Pinch, flip, and anchor floating AR study cards around your physical space using natural hand gestures.

![Platform](https://img.shields.io/badge/Platform-Snap%20SPECS-FFFC00?style=flat&logo=snapchat&logoColor=black)
![Tool](https://img.shields.io/badge/Built%20With-Lens%20Studio%20%2B%20CLAD-00D4FF?style=flat)
![Language](https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Kit](https://img.shields.io/badge/SDK-Spectacles%20Interaction%20Kit-8A2BE2?style=flat)

---

## Overview

The ancient **Method of Loci** (Memory Palace) strengthens recall by tying information to physical landmarks—yet digital flashcards trap learners on flat 2D phone screens. **LociAR** brings the Memory Palace into real 3D space on Snap SPECS.

Instead of swiping a screen, users spawn floating holographic study cards into their room, anchor them beside real-world objects (a monitor, desk lamp, or bookshelf), pinch to flip them for answers, and sort them into spatial mastery zones using direct hand tracking.

---

## Key Features

- **Hands-Free Card Spawning:** Pinch the floating `Spawn` button on the AR HUD to summon 3D flashcards in a comfortable horizontal arc (`60 cm` forward, `-22 / 0 / +22 cm` slots) facing the user.
- **Room-Scale Spatial Anchoring:** Grab and place cards anywhere in your physical environment using `InteractableManipulation` hand physics.
- **Smart Pinch-to-Flip (`2.5 cm` Threshold):** Differentiates an intentional quick pinch from a spatial drag by measuring grab-start vs. grab-end displacement, triggering a smooth 180° Y-axis flip to reveal the answer on the back face.
- **Spatial Mastery Triage:** Drop cards within `15 cm` of two floating 3D zones:
  - **Green Halo (`Mastered`):** Archives the card and increments the live mastery counter.
  - **Amber Dock (`Review`):** Logs a review pass and automatically re-queues the card for spaced repetition.
- **Live Spatial HUD:** Displays real-time progress (`Mastered: X/6 | Review: Y | Deck: Z`) and celebrates completion (`Palace Complete!`).
- **Interactive Web Simulator (`index.html`):** Includes a standalone browser-based 3D prototype for testing card spawning, landmark anchoring, flipping, custom cards, and drop-zone triage without hardware.

---

## Hackathon Stack & Architecture

Planned with the **Devpost Learn skill pack** and built with **CLAD in Lens Studio** for **Learn AR with SPECS**:

| Component | Role in LociAR |
| :--- | :--- |
| **Devpost Learn Skill Pack** | Scoped the eyewear-first AR workflow, ergonomic spatial HUD placement, and touch-free gesture loop. |
| **CLAD in Lens Studio** | Assisted in assembling and iterating on the SPECS Lens scene layout, card interactions, and visual polish. |
| **Lens Studio (v5.25+)** | Core 3D AR development environment and Spectacles Simulator testing. |
| **Spectacles Interaction Kit (SIK)** | Provides `Interactable`, `InteractableManipulation`, and `PinchButton` components for low-latency hand tracking. |
| **TypeScript Controllers** | Custom `MemoryCard.ts` and `DeckManager.ts` scripts managing flip interpolation, gesture thresholds, deck queuing, and HUD state. |

---

## Scene Hierarchy (Lens Studio)

```text
Scene
├── Camera Object (Spectacles Camera + SIK Rig)
├── HUD_Anchor
│   ├── ProgressText          (Text3D: "Mastered: 0/6 | Review: 0 | Deck: 6")
│   ├── SpawnButton           (SIK PinchButton)
│   └── DeckManager.ts        (Attached script)
├── MasteredZone              (3D Green Ring Mesh + World Position Target)
├── ReviewZone                (3D Amber Ring Mesh + World Position Target)
└── CardPrefab                (Disabled template cloned dynamically at runtime)
    └── CardBody              (Thin Box Mesh + Interactable + InteractableManipulation + MemoryCard.ts)
        ├── FrontText         (Text3D, local Z = +0.6)
        └── BackText          (Text3D, local Z = -0.6, rotY = 180°)
```

---

## Repository Structure

```text
LociAR/
├── Scripts/
│   ├── MemoryCard.ts         # Pinch-to-flip physics, 2.5 cm drag filter, & zone detection
│   └── DeckManager.ts        # Arc card spawning, review re-queueing, & live HUD updates
├── web-simulator/
│   └── index.html            # Standalone interactive 3D web preview & code inspector
├── assets/
│   └── logo.png              # LociAR Spatial Memory Palace project branding
└── README.md
```

---

## Getting Started

### Option 1: Run in Lens Studio (SPECS Simulator / Hardware)

1. Install **Lens Studio (v5.25+)** and open a **Spectacles Starter / Interaction Kit** template project (or set **Project Settings → Target Device → Spectacles** and install `SpectaclesInteractionKit.lspkg` from the Asset Library).
2. Copy `Scripts/MemoryCard.ts` and `Scripts/DeckManager.ts` into your project's **Assets** panel.
3. Build the scene objects following the **Scene Hierarchy** above:
   - Attach `Interactable`, `InteractableManipulation`, and `MemoryCard.ts` to `CardBody` inside `CardPrefab`.
   - Bind `interactable`, `frontText`, `backText`, `masteredZone`, and `reviewZone` in the `MemoryCard` Inspector.
   - Keep `CardPrefab` **disabled** in the Scene Hierarchy.
   - Attach `DeckManager.ts` to `HUD_Anchor` and bind `spawnButton`, `cardTemplate`, `cameraObject`, and `progressText`.
4. Open the **Spectacles Simulator** preview window:
   - Pinch **Spawn** to generate cards in front of the camera.
   - Quick-pinch any card to flip it 180°.
   - Grab and drag a card into the **Green Mastered** or **Amber Review** ring.

### Option 2: Run the Web Simulator Locally

```bash
git clone [https://github.com/mja2001/LociAR.git](https://github.com/mja2001/LociAR.git)
cd LociAR
```

Open `web-simulator/index.html` directly in any modern browser—no build step or server required.

---

## Built-In Study Deck

LociAR ships with 6 AR and cognitive science flashcards out of the box:

1. **Method of Loci** — Memory technique anchoring facts to physical spatial landmarks.
2. **Spatial Anchoring** — Locking 3D digital objects to persistent real-world coordinates.
3. **6DoF Tracking** — Tracking both rotation (pitch, yaw, roll) and position (X, Y, Z).
4. **SIK Pinch Gesture** — Index-to-thumb pinch detected by hand tracking for direct AR input.
5. **Occlusion in AR** — Hiding virtual objects behind real-world surfaces for depth realism.
6. **Spaced Repetition** — Reviewing harder cards more frequently to maximize long-term recall.

---

## Roadmap

- **Anki & Quizlet Deck Importer:** Load custom JSON/CSV study decks directly into your room.
- **Persistent Spatial Maps:** Save and restore memory palace card layouts across study sessions.
- **Voice-Activated AI Decks:** Generate room-scale study decks on demand via voice prompts.
- **Spoken Recall Verification:** Speak your answer aloud before flipping to verify retention automatically.

---

## License

MIT License — built by **Alayham Almajali** (`@mja2001`) for **Devpost Learn AR with SPECS**.
