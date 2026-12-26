# Very Good Plumber — News Hub

Modular, maintainable version of the single-file site.

## Structure

```
very-good-plumber/
├── index.html          # Markup only (~49 KB)
├── css/
│   └── styles.css      # Custom styles (Tailwind is loaded from CDN)
├── js/
│   └── app.js          # News engine, IPC codes, canvas animation, categories
└── assets/
    ├── favicons/       # Site icons (ico + png sizes)
    └── images/         # All photos previously embedded as base64
```

## Why this is better

| Before                         | After                                      |
|--------------------------------|--------------------------------------------|
| One 9.6 MB HTML file           | ~49 KB HTML + separate assets              |
| 47 huge `data:image/...` URIs  | 41 image files + 6 favicons on disk        |
| Hard to edit CSS / JS          | Edit `css/styles.css` and `js/app.js` freely |
| Browser re-parses megabytes of base64 every load | Normal image loading + caching             |

## How to run

Open `index.html` in a browser, or serve the folder with any static server:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit http://localhost:8000

## Notes

- Tailwind CSS is still loaded from the official CDN.
- Live news still uses the public rss2json proxy + Google News RSS feeds defined in `js/app.js`.
- Fallback articles are kept in the same JS file so the page works offline for those categories.
- The large logo (`01-very-good-plumber-logo.png`, 1024×1024) can be further optimized/resized if desired.
