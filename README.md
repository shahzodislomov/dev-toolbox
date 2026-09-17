# Dev Toolbox

Small, dependable developer utilities exposed as typed modules and a CLI. The initial release provides strict JSON formatting/validation and Base64 encode/decode operations.

## Use

```bash
npm install
npm run build
node dist/cli.js json '{"healthy":true}'
node dist/cli.js base64-encode 'hello world'
node dist/cli.js base64-decode 'aGVsbG8gd29ybGQ='
```

Malformed input returns a predictable error and a non-zero exit code. Base64 decoding is strict: it rejects non-canonical or invalid input instead of silently discarding characters.

## Verify

```bash
npm run check
```

See [ROADMAP.md](ROADMAP.md) for the next utility modules.
