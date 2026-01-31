# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A cyberpunk-themed interactive flash card app for learning Japanese Katakana characters. Pure vanilla JavaScript, no build tools or frameworks.

## Architecture

### Core Components

**Data Layer** (`db.json`):
- JSON object mapping Katakana → array of example words
- Each character has 1-3 example words with romanization and English translation
- Loaded asynchronously via fetch API

**Application State** (`script.js`):
- `katakanaData`: Shuffled array of {character, meanings} objects
- `currentIndex`: Current card position
- `vowelMap`: Maps Katakana to vowel endings (a/i/u/e/o/n)
- `vowelColors`: Color themes keyed by vowel for dynamic styling

**Theming System**:
- Vowel-based color mapping: Each Katakana character's vowel determines its color theme
- Dynamic CSS custom properties updated per card via `root.style.setProperty('--glow-color', ...)`
- Card borders, text shadows, and glow effects sync to active character's vowel

**Navigation**:
- Sequential: Prev/Next buttons with boundary checks
- Direct: Character grid buttons for jumping to specific Katakana
- Keyboard: Arrow keys for navigation, Space/Enter for flip

### File Structure

```
/
├── index.html       # Static markup, minimal JS coupling
├── script.js        # App logic, data loading, event handling
├── styles.css       # Cyberpunk theme, animations, responsive design
└── db.json          # Katakana character database
```

## Development Workflow

### Running the Application

**Local Server Required** (for fetch API):
```bash
# Python 3
python3 -m http.server 8000

# Node.js (if http-server installed)
npx http-server -p 8000

# VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

Access at `http://localhost:8000`

### Testing Changes

**Data Changes** (`db.json`):
- Modify JSON structure
- Refresh browser (data loaded on page load)

**Style Changes** (`styles.css`):
- Edit CSS
- Hard refresh: Cmd+Shift+R (Mac) / Ctrl+Shift+R (Windows)

**Logic Changes** (`script.js`):
- Modify JavaScript
- Hard refresh to clear cache

### Key Implementation Details

**Card Flip Animation**:
- Uses CSS 3D transforms (`transform-style: preserve-3d`, `backface-visibility: hidden`)
- Toggle `.flipped` class on `.flash-card` element
- Front/back faces positioned absolutely with 180° Y-axis rotation on back

**Character Randomization**:
- Fisher-Yates shuffle on page load
- Preserves all character data while randomizing order
- Character grid maintains original order for consistent navigation

**Dynamic Theming**:
- Vowel extraction: `vowelMap[character]` lookup
- Color application: Updates `--glow-color` CSS variable
- Inline style injection for card-specific borders/shadows/text effects

**Multiple Meanings Display**:
- Backend: Each character maps to string array in `db.json`
- Frontend: `.map()` generates separate `.meaning-item` divs
- Staggered animation via inline `animation-delay` style

### Common Modifications

**Adding New Characters**:
1. Add entry to `db.json`: `"character": ["word1", "word2"]`
2. Add vowel mapping to `vowelMap` in `script.js` (if new vowel pattern)
3. No changes needed to display logic (dynamically generated)

**Changing Color Themes**:
- Modify `vowelColors` object in `script.js`
- Each vowel has `{primary, secondary}` color values
- Primary: Main glow/text color (hex)
- Secondary: Softer glow variant (rgba with alpha)

**Adjusting Card Count**:
- Modify `db.json` entries (add/remove characters)
- Grid automatically adjusts via `repeat(auto-fill, minmax(...))`

**Keyboard Shortcuts**:
- Modify `keydown` event listener in `setupEventListeners()`
- Current bindings: Left/Right arrows, Space, Enter

## Styling System

**CSS Architecture**:
- CSS custom properties for theming (`:root` variables)
- BEM-like naming (`.card-corner`, `.btn-nav`)
- Mobile-first responsive breakpoints (768px, 480px)

**Animation Strategy**:
- Keyframe animations for ambient effects (glow pulses, scan lines)
- Transition properties for interactive states
- Staggered delays for sequential reveals

**Cyberpunk Aesthetic**:
- Neon color palette (cyan/magenta/yellow/green/red/blue)
- Atmospheric overlays (scan lines, grid, radial gradients)
- Glowing borders and shadows on interactive elements
- Orbitron/Rajdhani fonts for English, Noto Sans JP for Japanese
