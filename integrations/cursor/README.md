# Cursor

Run `node scripts/manage.mjs install cursor PROJECT` from the Noz repository root. Replace PROJECT with an existing workspace path. If you already installed `all`, skip this step.

Open the project in Cursor. Check that `.cursor/skills/noz-ask/SKILL.md` exists. Start a new Agent chat and select `/noz-ask` from the skill menu if available. Ask it to identify the app entry point without editing files.

This target installs five project skills. It does not create worker profiles. Remove them with `node scripts/manage.mjs uninstall cursor PROJECT`. If you installed all targets together, prefer the matching `uninstall all` command.
