# Contributing to Noz Coding Agentic

For a bug report, describe the host version, operating system, installation method, expected behavior and smallest example that reproduces the issue. Use synthetic data. Follow the [security policy](SECURITY.md) if the report involves private information.

## Work on a local copy

Use Git and Node.js 20 or newer. Work in a branch and keep your destination project separate from the Noz checkout. You do not need an API key to run the file checks.

1. Read the role in `skills/` and the related rules in `shared/`. Check whether an existing reference can cover the change.
2. State the behavior you want and add a case that would catch a regression.
3. Change only the affected files. Keep source links relative to the skill. Explain non-obvious constraints in short comments.
4. Run both checks below and inspect the diff. Try a new install and removal in a disposable project if installation behavior changes.

```sh
node scripts/check-plugin.mjs
node scripts/validate.mjs
git diff --check
```

## Change a role

Each skill needs a unique name, a description that says when to select it, instructions and a clear stopping point. Keep lengthy examples in the role's references. Check how the change affects read-only use and delegated work.

A new role also needs matching changes to role lists, checks, evaluation cases and documentation. Decide whether the role needs worker profiles. Review the installer and uninstaller together before changing the package layout.

## Submit a change

In the pull request, describe the user-visible change, why it matters and which checks ran. Include any untested platform, migration risk and recovery steps. Check screenshots and logs for personal details. Preserve license notices and credit new sources.

## Release packaging

The GitHub Actions workflow checks the plugin and installer, builds a ZIP from tracked files and checks the extracted package. The plugin ZIP contains skills, manifests and documentation. The repository archive also includes the installer and CI configuration.

Before publishing a release, check that version fields match, review the changelog, inspect both archives and test the plugin with a temporary profile. Extract the Actions artifact and attach its inner plugin ZIP to a release only after those checks. The workflow does not publish releases.
