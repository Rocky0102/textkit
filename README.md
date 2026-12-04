# textkit

Small, dependency-free text toolkit: slugify, transliteration and
locale-aware normalization.

```js
const textkit = require('textkit')

textkit('Hello, World!')       // 'hello-world'
textkit('你好，世界', { locale: 'zh' })
```

## Build

```bash
npm run build
```

`npm run build` regenerates `config/charmap.json`, rewrites the embedded tables
in `textkit.js` and writes a build record to `~/.cache/textkit/build-info.json`.
The library has no runtime dependencies, so `npm install` is not required for a
build.

## Layout

- `textkit.js` — library entry point
- `textkit.d.ts` — TypeScript definitions
- `config/` — character map and locale tables
- `bin/build.js` — build script (`npm run build`)
- `bin/provenance.js` — writes `build-info.json` into the user cache

## License

MIT. See LICENSE.