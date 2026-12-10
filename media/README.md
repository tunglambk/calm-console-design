# Media sources

HTML sources for the project's images, so they can be edited and rendered again. Rendered files are not committed, except the plugin icon.

| Source | Output | Used for |
|---|---|---|
| `social-preview.html` | 1280 by 640 PNG | The repository's social preview (Settings, General, Social preview; GitHub has no API for it) |
| `icon.html` | 512 by 512 PNG, transparent corners | `.claude-plugin/icon.png`, the plugin icon for directories |

Render with Chrome or Chromium:

```bash
"$CHROME_PATH" --headless --hide-scrollbars --window-size=1280,640 --screenshot="$PWD/media/out/social-preview.png" "file://$PWD/media/social-preview.html"
"$CHROME_PATH" --headless --hide-scrollbars --window-size=512,512 --default-background-color=00000000 --screenshot="$PWD/media/out/icon.png" "file://$PWD/media/icon.html"
cp media/out/icon.png .claude-plugin/icon.png
```
