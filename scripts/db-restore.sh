#!/usr/bin/env bash
set -euo pipefail

# Drop the Match Postgres database, recreate it empty, and load data from a backup.
# Run from repo root (or anywhere): ./scripts/db-restore.sh [--yes] <path>
#
# <path>: .sql or .zip (zip must contain one SQL dump, same format as db-dump.sh).
# Paths can be relative to repo root. A bare filename is looked up under backups/.
#
# Requires: Docker (running db container), unzip (for .zip)
# Env: DB_CONTAINER, POSTGRES_* — same as scripts/db-dump.sh

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

YES=0
if [[ "${1:-}" == "--yes" || "${1:-}" == "-y" ]]; then
  YES=1
  shift
fi

if [[ $# -lt 1 ]]; then
  echo "usage: $0 [--yes] <backups/file.zip|backups/file.sql|file.zip>" >&2
  exit 1
fi

RAW="$1"

if [[ -f "${RAW}" ]]; then
  FILE="$(cd "$(dirname "${RAW}")" && pwd)/$(basename "${RAW}")"
elif [[ -f "${ROOT}/${RAW}" ]]; then
  FILE="${ROOT}/${RAW}"
elif [[ -f "${ROOT}/backups/${RAW}" ]]; then
  FILE="${ROOT}/backups/${RAW}"
else
  echo "error: file not found: ${RAW}" >&2
  exit 1
fi

case "${FILE}" in
  *.sql) ;;
  *.zip) ;;
  *)
    echo "error: expected .sql or .zip, got: ${FILE}" >&2
    exit 1
    ;;
esac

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

CONTAINER="$(resolve_container || true)"
if [[ -z "${CONTAINER}" ]]; then
  echo "error: no running Postgres container (match_db_dev or match_db). Start compose or set DB_CONTAINER." >&2
  exit 1
fi

if [[ "${YES}" -ne 1 ]]; then
  echo "This will DROP database \"${POSTGRES_DB}\" and replace all data from:"
  echo "  ${FILE}"
  read -r -p "Continue? [y/N] " confirm
  case "${confirm}" in
    [yY]) ;;
    *)
      echo "Aborted."
      exit 0
      ;;
  esac
fi

drop_and_create() {
  docker exec -e PGPASSWORD="${POSTGRES_PASSWORD}" "${CONTAINER}" \
    psql -U "${POSTGRES_USER}" -d postgres -v ON_ERROR_STOP=1 \
    -c "DROP DATABASE IF EXISTS \"${POSTGRES_DB}\" WITH (FORCE);" \
    -c "CREATE DATABASE \"${POSTGRES_DB}\";"
}

drop_and_create

if [[ "${FILE}" == *.zip ]]; then
  if ! command -v unzip &>/dev/null; then
    echo "error: unzip not found (required for .zip backups)" >&2
    exit 1
  fi
  unzip -p "${FILE}" | docker exec -i -e PGPASSWORD="${POSTGRES_PASSWORD}" "${CONTAINER}" \
    psql -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" -v ON_ERROR_STOP=1
else
  docker exec -i -e PGPASSWORD="${POSTGRES_PASSWORD}" "${CONTAINER}" \
    psql -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" -v ON_ERROR_STOP=1 <"${FILE}"
fi

echo "Restore complete into \"${POSTGRES_DB}\" (container: ${CONTAINER})"
