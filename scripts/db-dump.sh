#!/usr/bin/env bash
set -euo pipefail

# Create a zipped SQL dump of the Match Postgres database (pg_dump).
# Run from anywhere: ./scripts/db-dump.sh
# Requires: Docker (running db container), zip
#
# Env (optional): DB_CONTAINER — override auto-detected container name
# Credentials: root .env POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB (defaults match .env.example)

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [[ -f .env ]]; then
  set -a
  # shellcheck disable=SC1091
  source .env
  set +a
fi

POSTGRES_USER="${POSTGRES_USER:-postgres}"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-postgres}"
POSTGRES_DB="${POSTGRES_DB:-match}"

resolve_container() {
  if [[ -n "${DB_CONTAINER:-}" ]]; then
    echo "$DB_CONTAINER"
    return 0
  fi
  local c
  for c in match_db_dev match_db; do
    if docker inspect "$c" &>/dev/null && [[ $(docker inspect -f '{{.State.Running}}' "$c") == "true" ]]; then
      echo "$c"
      return 0
    fi
  done
  return 1
}

if ! command -v docker &>/dev/null; then
  echo "error: docker not found" >&2
  exit 1
fi
if ! command -v zip &>/dev/null; then
  echo "error: zip not found" >&2
  exit 1
fi

CONTAINER="$(resolve_container || true)"
if [[ -z "${CONTAINER}" ]]; then
  echo "error: no running Postgres container (match_db_dev or match_db). Start compose or set DB_CONTAINER." >&2
  exit 1
fi

STAMP="$(date +%Y%m%d-%H%M%S)"
mkdir -p backups
SQL="backups/match-${STAMP}.sql"
ZIP="backups/match-${STAMP}.zip"

docker exec -e PGPASSWORD="${POSTGRES_PASSWORD}" "${CONTAINER}" \
  pg_dump -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" --no-owner --no-acl >"${SQL}"

zip -qj "${ZIP}" "${SQL}"
rm -f "${SQL}"

echo "Wrote ${ZIP} (container: ${CONTAINER})"
