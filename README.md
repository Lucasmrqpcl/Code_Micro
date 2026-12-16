# Code Micro

**An interactive microbiology lab for learning bacterial shapes and Gram-stain patterns.**

Code Micro turns introductory microbiology concepts into a visual learning experience. Learners explore animated bacterial illustrations, identify their shape and staining pattern, and practise through an eight-round quiz with immediate explanations.

Built with HTML, CSS, and vanilla JavaScript, it runs directly in a browser without accounts, a database, a backend, or package installation. Once downloaded, the application works offline. **The application interface remains in Brazilian Portuguese.**

[Learning modes](#learning-modes) · [Getting started](#getting-started) · [Implementation](#implementation) · [Tests](#tests)

## Learning modes

### Learn — explore at your own pace

Generate a sample, observe the illustrated bacteria, and read an explanation of their shape and Gram-stain pattern. Each new sample differs from the immediately preceding one, encouraging comparison across four combinations.

| Shape | Gram-positive illustration | Gram-negative illustration |
|---|---|---|
| Bacilli — rod-shaped bacteria | Purple rods | Pink rods |
| Cocci — spherical bacteria | Purple spheres | Pink spheres |

The organisms' color indicates the illustrated staining pattern; the background does not encode the answer.

### Play — test your observation skills

Each game contains eight shuffled rounds, with two samples of every shape/stain combination. For each sample, answer two questions: **What is its shape?** and **What is its Gram-stain pattern?**

- Both answers are required before submission.
- Shape and staining are scored separately, for up to two points per round and sixteen points per game.
- Feedback explains the correct answer immediately, including when a response is incorrect.
- Submitted answers are locked to prevent repeated scoring.
- The results screen shows the total score and separate shape/staining scores. Restarting creates a new shuffled game.

## Interface and educational scope

The interface combines a dark theme, animated microscope-style illustrations, progress indicators, and layouts that adapt to narrow screens. It includes visible keyboard-focus styles, labeled observation areas, feedback announcements, and reduced-motion styles.

The samples are schematic illustrations, not microscope photographs or laboratory simulations. They demonstrate basic visual categories; they do not identify bacterial species, infer disease, or replace practical microscopy training. The microscope magnification label is decorative and does not represent a calibrated image scale.

## Getting started

Download the repository and open **`Code_Micro/index.html`** in a modern browser.

Alternatively, clone it:

```bash
git clone https://github.com/Lucasmrqpcl/Code_Micro.git
cd Code_Micro
```

Then open `index.html` inside the inner `Code_Micro` directory and select **Aprender** (Learn) or **Jogar** (Play).

The old `Code_Micro/Cadastro_Login.html` address redirects to the mode-selection page. Registration and login are no longer part of the application.

## Implementation

| Component | Responsibility |
|---|---|
| HTML | Mode selection, learning panels, quiz forms, and results |
| CSS | Responsive layouts, dark theme, illustrations, and animation |
| JavaScript | Sample generation, shuffled rounds, validation, scoring, and feedback |
| Node.js built-in test runner | Automated checks of game rules; needed only for tests |

The game rules are separated from browser rendering. `game-core.js` defines the sample catalog, shuffling, and scoring; `app.js` manages the interface and progression. This makes the core behavior testable without a browser or third-party packages.

```text
Code_Micro/
├── index.html             # Mode-selection page
├── Front_site.html        # Learn and Play interface
├── front.css              # Shared styles and illustrations
├── game-core.js           # Sample catalog, deck creation, scoring
├── app.js                 # Rendering, interaction, and game state
├── Cadastro_Login.html    # Redirect from the previous entry point
└── Front_Site_css.css      # Compatibility stylesheet
tests/
└── game-core.test.cjs      # Game-rule tests
```

## Tests

With Node.js installed, run these commands from the repository root:

```bash
node --test tests/game-core.test.cjs
node --check Code_Micro/game-core.js
node --check Code_Micro/app.js
```

The four automated tests cover balanced eight-round games, independent scoring of both questions, rejection of invalid or incomplete answers, and a sixteen-point perfect game with independent restarts.

## Educational reference

The staining convention illustrated by the application follows [MedlinePlus: Gram Stain](https://medlineplus.gov/lab-tests/gram-stain/). Code Micro focuses on introductory visual recognition and does not model the full laboratory procedure.
