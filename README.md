# expo-router Link.AppleZoom: destination stays rounded after the zoom, then snaps square (iOS)

Reproduction for https://github.com/expo/expo/issues/54520 on iOS. After a `Link.AppleZoom`
push, the destination screen reaches full size but keeps rounded corners for about half a
second. The light list screen shows through the corners, then the corners snap square.

Versions: Expo SDK 58 (`expo` 58.1.0), `expo-router` 58.0.33, `react-native-screens` 4.30.1,
`react-native-safe-area-context` 5.11.1, `react-native` 0.88.1, New Architecture.
Recorded on the iPhone 17 Pro simulator, iOS 26.5, Xcode 27.2, 11/30/26.

## Run

```sh
npm install
npx expo run:ios   # development build, iOS simulator or device
```

Tap either card on the List screen and watch the top corners while the zoom settles.

## What the screen shows

| Screen | Content |
| --- | --- |
| List | Light background. Two white cards, each with a 160 pt image wrapped in `Link.Trigger` and `Link.AppleZoom`. |
| Detail (with target) | Dark full-bleed backdrop under a transparent header, a 240 pt copy of the image wrapped in `Link.AppleZoomTarget`, light text below. |
| Detail (without target) | The same screen without `Link.AppleZoomTarget`, so the whole screen zooms from the card. |

The navigation theme background is transparent and the detail screens use a transparent header,
as in the app where the issue was seen.

## Result

Both zooms were recorded with `xcrun simctl io recordVideo` and every frame was checked with
`tools/corner-frames.py`: a frame counts as "full size" when the dark backdrop reaches the top
edge and both side edges, and as "rounded" when a top corner still shows the light list screen.

| Card | Rounded while at full size | Corner intercept |
| --- | --- | --- |
| With `Link.AppleZoomTarget` | **37 frames, 0.458 s** | 260 px = 87 pt |
| Without `Link.AppleZoomTarget` | **41 frames, 0.430 s** | 260 px = 87 pt |

After that window the corners snap square in one frame. The at-rest detail screen is square.

## Media

| File | What it is |
| --- | --- |
| `media/list-at-rest.png` | List screen before the tap |
| `media/detail-at-rest.png` | Detail screen once the transition is over (square corners) |
| `media/zoom-with-target.mp4` | Tap on the first card, real speed |
| `media/zoom-without-target.mp4` | Tap on the second card, real speed |
| `media/zoom-end-slow.gif` | Last 0.8 s of the first zoom at 1/4 speed, top of the screen |
| `media/corner-frames-with-target.png` | Top-left corner of every frame around the end of the first zoom |
| `media/corner-frames-without-target.png` | The same for the second zoom |
| `media/taps.txt` | Timestamps of each tap, screenshot and recording |
| `media/simulator-ios-version.txt` | Simulator, runtime and Xcode versions |

![Zoom settling at 1/4 speed](media/zoom-end-slow.gif)

![Top-left corner, frame by frame](media/corner-frames-with-target.png)

## Likely cause

expo-router hands the push to UIKit's zoom transition: `LinkZoomTransitionEnabler` in
`expo-router/ios/LinkPreview/LinkZoomTransition.swift` sets
`controller.preferredTransition = .zoom(options:)`. UIKit keeps a rounded mask on the zoomed
view while its spring settles, and the destination reaches full size well before the transition
completes. The previous screen is still behind it, so its light background shows in the corners
until the mask is removed. The 87 pt intercept matches a device corner radius, not the 12 pt
radius of the card image, so the mask is UIKit's, not the app's.

## Notes

- The reporter saw this on the iOS 27.2 simulator (iPhone 18 Pro Max). This run is iOS 26.5
  (iPhone 17 Pro), so it is not new in iOS 27.
- Not tested: a physical device, where the display's own rounded corners may hide part of the
  wedge; an opaque navigation theme background.
- The two detail screens render the same at rest, so there is one `detail-at-rest.png`.
