# Frequently asked questions

### Does Noz cost money?

The repository uses Apache 2.0. Your coding app and model provider may charge for their services.

### Do I need an API key or a separate model?

Noz ships instructions. It has no model or separate API key. Your host controls sign-in, model selection and billing.

### Can I use it offline?

You can inspect the files and run the local installer without a network connection once Node.js and the source are available. Model access and marketplace updates depend on your host.

### Do I need Zoo Code?

No. The [attribution notes](../ATTRIBUTION.md) explain which workflows influenced the project.

### Can I use an existing repository?

Yes. Review the destination folders first. The installer refuses conflicting Noz directories. Review any new project files before committing them.

### Can I customize or disable one skill?

Edit the source in a fork and run the [checks](evaluation.md). The current installer expects five skills. Individual enablement depends on the host. Avoid deleting files from an installed copy because the uninstaller verifies their contents.

### Can agents work in parallel?

Only when the host supports delegation and you authorize it. See [orchestration](orchestration.md).

### Does Noz collect data?

Noz includes no telemetry service. The host, model provider or connected tools may process content. Review their policies before opening private repositories.

### Can I use it commercially?

Apache 2.0 allows commercial use subject to its terms. Keep the required notices when redistributing modified copies. Brand rights are separate. Read the [license](../LICENSE).

### What stays after removal?

The project uninstaller preserves extra files. Changes an assistant made to your code and conversation history in your app remain. Removing a plugin does not reverse a patch.

### Can several apps share a project?

Yes. Codex and Antigravity share the same skill directory. Avoid two agents editing the same file concurrently. Check for duplicate skill discovery if Cursor also reads that directory.
