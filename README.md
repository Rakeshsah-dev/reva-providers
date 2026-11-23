# Reva Providers

Independent provider project by Rakesh Sah for experimenting with the Vega provider interface. This repository is separate from the Reva Android app.

## Status
Early scaffold. Adapters will be implemented only where the source offers lawful, supported metadata and playback access. No DRM circumvention, paywall bypass, credential harvesting, or unauthorized redistribution is implemented.

## Planned adapters
- NetMirror — research/scaffold; public metadata and explicitly authorized playback only.
- JioHotstar — official, user-authorized integration only; no DRM bypass.
- CineHD — research/scaffold; lawful public metadata and authorized playback only.

## Development
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run typecheck
npm test
```

The host app supplies networking and any supported authentication/player capabilities through `ProviderContext`. Verify compatibility against the exact Vega/Reva runtime before enabling a provider in a release manifest.

## License
MIT for original code in this repository. Third-party names and services belong to their respective owners.
