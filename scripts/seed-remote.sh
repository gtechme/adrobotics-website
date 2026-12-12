#!/usr/bin/env bash
# Replace the content of Staging or Production with the seed, in one command: pnpm seed:remote
#
# It asks for the environment's three values (typed or pasted, not shown, not saved anywhere), moves the local
# media/ folder aside so uploaded filenames do not get a "-1" suffix, runs `pnpm seed:replace`, and puts media/ back
# whatever happens. See "Replacing the content with the seed" in docs/developer/deployment.md.
set -euo pipefail
cd "$(dirname "$0")/.."

echo "This DELETES the pages, solutions, robots, news, questions, People photos and media of the environment"
echo "whose values you give, and loads them again from src/seed.ts. Users and enquiries are kept."
echo
read -r -s -p "TURSO_DATABASE_URL: " DB_URL; echo
read -r -s -p "TURSO_AUTH_TOKEN: " DB_TOKEN; echo
read -r -s -p "BLOB_READ_WRITE_TOKEN: " BLOB_TOKEN; echo

if [ -z "$DB_URL" ] || [ -z "$DB_TOKEN" ] || [ -z "$BLOB_TOKEN" ]; then
  echo "A value is missing. Nothing was changed."; exit 1
fi
case "$DB_URL" in
  libsql://*|https://*) ;;
  *) echo "The database address should start with libsql:// . Nothing was changed."; exit 1 ;;
esac

# the database's name is the first part of its address: show it, so Staging is not mistaken for Production
DB_HOST="${DB_URL#*://}"; DB_HOST="${DB_HOST%%/*}"; DB_HOST="${DB_HOST%%\?*}"
echo
echo "Database: $DB_HOST"
read -r -p "Type the word replace to go on: " SURE
if [ "$SURE" != "replace" ]; then echo "Stopped. Nothing was changed."; exit 1; fi

ASIDE=""
restore() { if [ -n "$ASIDE" ] && [ -d "$ASIDE" ] && [ ! -e media ]; then mv "$ASIDE" media; fi; }
trap restore EXIT
if [ -d media ]; then ASIDE="media.aside.$$"; mv media "$ASIDE"; fi

TURSO_DATABASE_URL="$DB_URL" TURSO_AUTH_TOKEN="$DB_TOKEN" BLOB_READ_WRITE_TOKEN="$BLOB_TOKEN" pnpm seed:replace

# the seed writes its uploads into a new media/ folder as it goes: they are in Blob now, the local copy is not needed
if [ -n "$ASIDE" ] && [ -d media ]; then rm -rf media; fi
echo
echo "Done. Open the site and its admin and check the pages."
