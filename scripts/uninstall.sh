#!/bin/sh
exec node "$(dirname "$0")/manage.mjs" uninstall "$@"
