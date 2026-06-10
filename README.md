# expo-ui Benchmark

A small app comparing a scrollable list built with [`@expo/ui`](https://docs.expo.dev/versions/latest/sdk/ui/)
native views (SwiftUI on iOS, Jetpack Compose on Android) against a React Native `ScrollView`.

## Summary

**`@expo/ui` is a bit slower than React Native, but not by much.** The native variant takes a little
longer to mount the list, and scrolling stays smooth in both.

## What it measures

- **JS mount** — time from the list's first render to the next frame.
- **JS FPS** — frames per second on the JS thread.

Both are JS-side only. For UI-thread FPS and memory, profile with Xcode Instruments or Android Studio
Profiler.

## Running it

```bash
npm install
npx expo start --ios      # or: npx expo start --android
```

Then: pick a variant (**expo-ui** / **RN**) and item count, press **Mount** to render and read the
mount time, and **Remount** to re-measure.
