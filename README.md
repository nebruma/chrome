<p align="center">
  <img src="https://raw.githubusercontent.com/nebruma/.github/main/assets/logo.svg" width="96" alt="Nebruma logo" />
</p>

# Nebruma for Chrome

[Chrome](https://www.google.com/chrome/) browser themes generated from [`@nebruma/palette`](https://github.com/nebruma/palette). Each flavour is a Manifest V3 theme extension. It colours the window frame, tabs, toolbar, address bar, bookmarks bar and the New Tab page. Incognito windows get a faint nebula tint.

The themes also work in Chromium browsers that accept Chrome themes, such as Brave, Edge, Vivaldi and Arc.

## Flavours

| Flavour | Appearance | Folder |
| --- | --- | --- |
| **Nebruma Dark** | Dark | [`themes/dark`](themes/dark) |
| **Nebruma Light** | Light | [`themes/light`](themes/light) |

Chrome has one theme at a time, so it does not switch flavours with the system appearance. Install the flavour you want.

## Install

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select `themes/dark` or `themes/light`.

To go back to the default look, open **Settings → Appearance** and click **Reset to default**.

## Develop

```sh
npm install
npm run build   # regenerate themes/*/manifest.json
npm test        # verify the colour keys and values
```

## Licence

MIT
