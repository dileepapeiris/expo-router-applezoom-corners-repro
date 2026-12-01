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
