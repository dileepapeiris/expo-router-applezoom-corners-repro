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
