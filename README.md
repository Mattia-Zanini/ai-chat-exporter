# AI Chat Exporter

> **Note**: This repository is a fork of the original project located at [https://github.com/amazingpaddy/ai-chat-exporter](https://github.com/amazingpaddy/ai-chat-exporter), created when the original project was at version **4.0.1**.  
> It is a Google Chrome (and Firefox) extension designed to download and export conversations with Google Gemini directly into Markdown (.md) format.

> **AI-assisted changes**: All modifications made in this fork were written with AI agents running in [OpenCode](https://opencode.ai) and Antigravity, using the "Ponytail" plugin (a lazy-senior-dev mode that pushes for the smallest complete change).

## Build for Firefox

Firefox installs a packaged `.xpi`, which is just a ZIP with `manifest.json` at its root. From the repository root:

```sh
zip -r -X ai-chat-exporter.xpi manifest.json popup.html popup.js icons src
```

To use it:

- **Temporary:** open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and select the `.xpi` (or `manifest.json`). It is removed when the browser closes.
- **Permanent:** drag the `.xpi` into Firefox/Zen. Unsigned builds only load if signature checks are off (`xpinstall.signatures.required = false` in `about:config`; not every build allows this). Otherwise sign it on addons.mozilla.org.

For development, `npx web-ext run --source-dir .` loads the folder and reloads it on change. On Zen, add the binary path:

```sh
npx web-ext run --source-dir . --firefox "/Applications/Zen.app/Contents/MacOS/zen"
```

