# JSON Lens

A polished, local-first JSON workspace for formatting, validating, exploring, and comparing JSON. No account, dependencies, build step, or server-side processing.

**[Open JSON Lens](https://renner-prox.github.io/json-lens/)**

## Features

- Live JSON validation with syntax-error location hints
- Pretty-print with 2 spaces, 4 spaces, or tabs; compact/minified output
- Nested structure explorer with expand/collapse and key/value filtering
- Compare two documents recursively; object key order is ignored while array order is preserved
- Copy formatted output and download a `.json` file
- Keyboard-friendly editor indentation and responsive layout
- Runs entirely in your browser; input is never uploaded

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Privacy

All parsing, formatting, filtering, and comparison happen client-side. The only external request is the optional Google Fonts stylesheet; no JSON content is transmitted. The app works without the font request using system fallbacks.

## License

MIT. See [LICENSE](LICENSE).
