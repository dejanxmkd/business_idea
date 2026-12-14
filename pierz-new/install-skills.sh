#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
npx --yes skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max -a codex -y
npx --yes skills add https://github.com/heydamir/unslop --skill unslop -a codex -y
npx --yes skills add https://github.com/Leonxlnx/imagegen-skills --skill imagegen-frontend-web -a codex -y
