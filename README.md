# Closet.AI - Expo React Native Demo

Closet.AI is an offline-first digital wardrobe app built for a polished 2-3 minute product demo.

## Core features

- Wardrobe management with local image picker (Expo ImagePicker)
- Categories: `top`, `bottom`, `shoes`
- Optional color tagging
- Offline local persistence with AsyncStorage

### Capsule Mode

- Toggle each item between `Active` and `Archived`
- Strict 33 active-item limit
- Shake animation + error message when limit is exceeded
- Outfit combinations math: `tops x bottoms x shoes`
- Animated counter that smoothly counts up to the total

### Chaos Mode

- `Generate Outfit` button picks 1 top + 1 bottom + 1 shoes
- Slot-machine reel animation using React Native Animated API
- Multi-stage easing (fast spin, slow down, snap to result)
- Haptic feedback on spin start/end
- RGB distance based color-clash badge (`Clash` / `Good combination`)

### Weather logic

- Mock temperature control built-in (Hot / Cold)
- Hot (>30C): avoids heavy items
- Cold (<20C): prioritizes layer-friendly (heavy) tops
- Weather badge shown in UI

## Run locally

```bash
npm install
npm run start
```

Then open with Expo Go or emulator.

## Structure

- `App.tsx` - app shell + tabs + shared state + persistence
- `src/screens/*` - Wardrobe, Capsule, Chaos
- `src/components/*` - reusable visual components
- `src/utils/*` - storage, color scoring, weather logic
- `src/constants/theme.ts` - visual tokens + app constants
