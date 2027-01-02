# 0.3.1

The project installer now reuses skill directories left after uninstall. It preserves unrelated files and stops before writing if any destination file already exists.

Code and Debug now check affected behavior. Debug keeps investigations read-only and requires evidence for fixes. Save and reopen form one test with no reset in between. Shared guidance covers assumptions, reference checks and optional project notes.

For project installations, keep the original installer until removal succeeds. Follow the [upgrade guide](docs/installation.md#upgrade-from-030-to-031).

# 0.3.0

Add English installation, usage, security and contributor guides. Include the diagrams and their linked guides in the plugin package.

Ship the five skills as a portable Agent Plugin. Add Claude Code and Codex marketplace catalogs, compatibility manifests, Cursor import instructions, plugin validation and a GitHub Actions package. Keep project installs independent of the plugin manager.

# 0.2.0

Add Cursor project skills and a combined install and uninstall command for all four platforms. Combined operations check every target before changing files.

# 0.1.0

Five coding skills, three project installation targets, optional native worker profiles for Codex and Claude Code, and ten evaluation cases.
