#!/usr/bin/env bash
set -euo pipefail

# AIDEV-NOTE: Deploys build/ to Loopia via FTP using lftp. Reads credentials from .env.

if [ ! -f .env ]; then
	echo "Error: .env file not found. Copy .env.example to .env and fill in your credentials."
	exit 1
fi

# shellcheck source=/dev/null
source .env

if [ -z "${FTP_USER:-}" ] || [ -z "${FTP_PASSWORD:-}" ]; then
	echo "Error: FTP_USER and FTP_PASSWORD must be set in .env"
	exit 1
fi

if [ ! -d build ]; then
	echo "Error: build/ directory not found. Run 'bun run build' first."
	exit 1
fi

echo "Deploying to holmstrom.se..."

lftp -c "
set ssl:verify-certificate no;
open -u ${FTP_USER},${FTP_PASSWORD} ftp://ftp.loopia.se;
mirror --reverse --delete --verbose build/ /public_html/;
quit
"

echo "Deploy complete."
