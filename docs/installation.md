# Installation

Use a plugin for the five skills, or install files directly in a project. Choose the second method if you need the optional worker profiles. The same workspace can list a skill twice if you use both.

## Get the files

The repository is named `coding-workflow`. The plugin keeps its original name, `noz-coding-agentic`, and the marketplace name stays `noz`.

Use the plugin ZIP for local plugin imports. Extract it into a folder you can keep. Some marketplace managers read this folder again during updates. Keep hidden directories when you copy it. The folder you select must contain `plugin.json`, `skills/`, `shared/` and `templates/`.

For the installer, development or evaluation, use the full source ZIP or clone the public repository. If you use a fork, substitute its URL.

```sh
git clone https://github.com/AjiwaLab/coding-workflow.git
cd coding-workflow
```

Review the source before trusting a plugin. The GitHub commands require a published repository and network access. You can use the local commands before publication.

## Claude Code

In a local Claude Code session, add the marketplace and install the plugin.

```text
/plugin marketplace add AjiwaLab/coding-workflow
/plugin install noz-coding-agentic@noz
```

For a local copy, run these commands in a terminal instead. Replace the path with the folder containing the manifest.

```sh
claude plugin validate "/path/to/noz/.claude-plugin/plugin.json"
claude plugin marketplace add "/path/to/noz"
claude plugin install noz-coding-agentic@noz
```

Open a new session. Look for `/noz-coding-agentic:noz-ask`. A project installation uses `/noz-ask` without the plugin prefix. See [Claude Code plugins](https://code.claude.com/docs/en/plugins/install).

## Codex

Use a CLI version that lists `plugin` in its help.

```sh
codex plugin marketplace add AjiwaLab/coding-workflow
codex plugin add noz-coding-agentic@noz
```

For a local marketplace, run this pair instead.

```sh
codex plugin marketplace add "/path/to/noz"
codex plugin add noz-coding-agentic@noz
```

Reopen Codex with the same profile. Check Plugins and search for `noz-ask` in the skill picker. With the project installer, type `$noz-ask` in chat. See [OpenAI plugin packaging](https://developers.openai.com/plugins/build/plugins).

## Antigravity

To install from GitHub, run the following command.

```sh
agy plugin install https://github.com/AjiwaLab/coding-workflow
```

For a local package, validate the extracted plugin ZIP and install that folder.

```sh
agy plugin validate "/path/to/noz" --strict
agy plugin install "/path/to/noz"
agy plugin list
```

Look for five skills under the enabled Noz entry. With a full source checkout, strict validation may flag the contributor file `AGENTS.md`. The release plugin ZIP excludes it. See [Antigravity plugins](https://antigravity.google/docs/plugins/).

## Cursor

In versions that offer **Import from Disk**, select the extracted plugin folder. Another option for installations that allow local imports is to copy the folder to `~/.cursor/plugins/local/noz-coding-agentic/`. On Windows, start in your user profile directory. Ensure `plugin.json` sits directly inside `noz-coding-agentic`.

Reload the window, inspect the plugin list and look for `noz-ask` in Agent chat. Team policies may disable local imports. Check the [plugin documentation](https://cursor.com/docs/plugins) for your version. The local layout has been checked. Desktop loading still needs a live test.

## Project installation

Run one of the following commands from the full Noz repository. Use Node.js 20 or newer. No package installation is required. Keep the destination outside the Noz source directory.

| Target | Skill folder | Optional worker profiles |
| --- | --- | --- |
| claude | `.claude/skills/` | Four in `.claude/agents/` |
| codex | `.agents/skills/` | Four in `.codex/agents/` |
| antigravity | `.agents/skills/` | None |
| cursor | `.cursor/skills/` | None |

On Windows, replace the example directory with an existing project.

```powershell
node scripts/manage.mjs install all "C:\projects\shop" --workers
```

On macOS or Linux, use a path on your machine.

```sh
node scripts/manage.mjs install all "$HOME/projects/shop" --workers
```

For one application, choose one line. Use the target name exactly as shown.

```sh
node scripts/manage.mjs install claude "/path/to/project" --workers
node scripts/manage.mjs install codex "/path/to/project" --workers
node scripts/manage.mjs install antigravity "/path/to/project"
node scripts/manage.mjs install cursor "/path/to/project"
```

Codex and Antigravity share one directory. Choose Codex with workers if you want to use both. Cursor versions that also read `.agents/skills/` may show duplicates. If you already have one target installed, add only the missing targets.

## Confirm the result

Open the destination project in a fresh session. Select the ask skill and request the entry point without edits. Check the loaded skill name, compare the answer with a source file and inspect the working tree. A successful file copy alone cannot prove that the model used the skill.

## Upgrade from 0.3.0 to 0.3.1

**Plugin users.** Refresh the marketplace and update Noz when 0.3.1 is available. For a local import, keep the old folder until you have the new package. Remove the old import through the plugin manager and import the extracted 0.3.1 folder. Restart the session and check the version and five skills. Skip the project commands below.

**Project installer users.** Keep both source folders separate. The installer compares your installed files with the files in its own checkout. Version 0.3.1 adds a behavior guide, so it refuses to remove an older layout. Back up local edits first. Use the exact checkout you installed from, even if several copies report 0.3.0.

From the original checkout, run the original command with uninstall. Keep the target, destination and worker option unchanged. Replace the example paths. This example assumes a combined install with workers.

```sh
node "/path/to/original-0.3.0/scripts/manage.mjs" uninstall all "/path/to/project" --workers
```

If removal fails, stop. Check the original files and options. If you already updated the checkout, recover the original revision in a separate folder. Do not delete conflicting files. Only after removal succeeds, run the new installer.

```sh
node "/path/to/new-0.3.1/scripts/manage.mjs" install all "/path/to/project" --workers
```

Version 0.3.1 reuses empty skill folders and preserves unrelated files. If a destination file already exists, the installer reports its path and stops before writing any target. Back up that file and resolve the conflict before retrying.

Check for the behavior guide in both Code and Debug under each installed skill folder. Start a fresh session and try a read-only investigation. To roll back, remove 0.3.1 with its own installer. Version 0.3.0 rejects existing skill folders, even empty ones. Move any remaining Noz skill folders to a safe backup location before reinstalling 0.3.0.

## Update or remove

For plugins, use the host's plugin manager. Disable or uninstall Noz there. Removing a marketplace may affect other plugins from that catalog.

For a project install, keep the previous installer and repeat the original command with `uninstall` in place of `install`. Match the original target and worker option.

```sh
node scripts/manage.mjs uninstall all "/path/to/project" --workers
```

The installer compares expected files and its installation record before removal. It stops on edited or missing files. Back up your edits and compare the originals before restoring anything. Extra files remain. Removing the shared directory affects both Codex and Antigravity. Install the new version only after removing the old one.

[Resolve installation problems](troubleshooting.md) · [Return to the README](../README.md)
