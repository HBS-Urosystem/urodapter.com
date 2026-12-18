#!/usr/bin/env bash
# Makes the dated PDF of the Terms of Service, static/legal/terms-of-service-<date>.pdf,
# from the /terms-of-service page (confirmation e-mails sheet,
# docs/visszaigazolo-emailek-teendok.xlsx, row V08). <date> is `effectiveIso` in
# src/lib/content/legal.ts. The page's print styles leave only the title, the
# date and the text (components/legal/LegalPage.svelte).
#
# Run it with the dev or preview server running, whenever the Terms' text or
# `effectiveIso` changes. Keep the PDFs of earlier dates: an order is governed
# by the version in force on its day, and the Billingo e-mail links to it.
#
#   scripts/terms-pdf.sh [base URL, default http://localhost:5199]
set -euo pipefail

cd "$(dirname "$0")/.."
base="${1:-http://localhost:5199}"
date="$(sed -n "s/^const effectiveIso = '\([0-9-]*\)';$/\1/p" src/lib/content/legal.ts)"
if [[ -z "$date" ]]; then
	echo "effectiveIso not found in src/lib/content/legal.ts" >&2
	exit 1
fi

chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
out="static/legal/terms-of-service-$date.pdf"
mkdir -p static/legal

"$chrome" --headless=new --disable-gpu --no-pdf-header-footer \
	--print-to-pdf="$out" "$base/terms-of-service" 2>/dev/null
echo "$out"
