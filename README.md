# Hatch deployment fixtures

Small, dependency-local applications for controlled deployment tests.

- `static`: run `npm ci` and `npm run build`; serve `dist` on port 80.
- `node`: run `npm ci --omit=dev` and `node server.js`; listens on port 3000.

The static page contains `Hatch fixture`; the Node response is `hatch fixture`.
These fixtures contain no deployment credentials or infrastructure configuration.
