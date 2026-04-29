#!/usr/bin/env bash
set -euo pipefail

# ── helpers ───────────────────────────────────────────────────────────────────
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
BOLD='\033[1m'
RESET='\033[0m'

info()    { echo -e "${CYAN}${BOLD}[match]${RESET} $*"; }
success() { echo -e "${GREEN}${BOLD}[match]${RESET} $*"; }
warn()    { echo -e "${YELLOW}${BOLD}[match]${RESET} $*"; }
error()   { echo -e "${RED}${BOLD}[match]${RESET} $*" >&2; }

usage() {
  echo -e "
${BOLD}Usage:${RESET}
  ./start.sh [command]

${BOLD}Commands:${RESET}
  dev         Start all services in development mode (hot reload)
  prod        Build and start all services in production mode
  stop        Stop all running containers
  down        Stop and remove containers + volumes
  logs        Tail logs from all containers
  seed        Seed the database
  migrate     Run pending database migrations
  studio      Open Prisma Studio
  ps          Show container status
  help        Show this help message

${BOLD}Examples:${RESET}
  ./start.sh dev
  ./start.sh prod
  ./start.sh logs
  ./start.sh down
"
}

# ── checks ────────────────────────────────────────────────────────────────────
check_deps() {
  if ! command -v docker &>/dev/null; then
    error "Docker is not installed. https://docs.docker.com/get-docker/"
    exit 1
  fi
  if ! docker compose version &>/dev/null; then
    error "Docker Compose v2 is required. Update Docker Desktop or install the plugin."
    exit 1
  fi
}

check_env() {
  local missing=0
  for f in .env api/.env api/.env.production frontend/.env frontend/.env.production; do
    if [[ ! -f "$f" ]]; then
      warn "Missing env file: $f  (copy from ${f%.production*}.env.example)"
      missing=1
    fi
  done
  if [[ $missing -eq 1 ]]; then
    error "One or more .env files are missing. Aborting."
    exit 1
  fi
}

# ── commands ──────────────────────────────────────────────────────────────────
cmd_dev() {
  info "Starting in ${BOLD}development${RESET}${CYAN} mode..."
  docker compose -f docker-compose.dev.yml up --build "$@"
}

cmd_prod() {
  info "Building and starting in ${BOLD}production${RESET}${CYAN} mode..."
  docker compose -f docker-compose.yml up --build -d "$@"
  success "All services are up."
  echo ""
  docker compose -f docker-compose.yml ps
  echo ""
  success "Frontend → http://localhost:3000"
  success "API      → http://localhost:4000"
}

cmd_stop() {
  info "Stopping containers..."
  docker compose -f docker-compose.yml stop 2>/dev/null || true
  docker compose -f docker-compose.dev.yml stop 2>/dev/null || true
  success "Done."
}

cmd_down() {
  warn "This will remove all containers and volumes. Data will be lost."
  read -r -p "Continue? [y/N] " confirm
  case "${confirm}" in
    [yY]) ;;
    *)
      info "Aborted."
      exit 0
      ;;
  esac
  docker compose -f docker-compose.yml down -v 2>/dev/null || true
  docker compose -f docker-compose.dev.yml down -v 2>/dev/null || true
  success "Done."
}

cmd_logs() {
  local compose_file="docker-compose.yml"
  if docker compose -f docker-compose.dev.yml ps --quiet 2>/dev/null | grep -q .; then
    compose_file="docker-compose.dev.yml"
  fi
  docker compose -f "$compose_file" logs -f "$@"
}

cmd_seed() {
  info "Seeding the database..."
  docker compose -f docker-compose.dev.yml exec api node prisma/seed.js
  success "Seed complete."
}

cmd_migrate() {
  info "Running migrations..."
  docker compose -f docker-compose.dev.yml exec api npx prisma migrate deploy
  success "Migrations applied."
}

cmd_studio() {
  info "Opening Prisma Studio on http://localhost:5555 ..."
  docker compose -f docker-compose.dev.yml exec api npx prisma studio
}

cmd_ps() {
  info "Production containers:"
  docker compose -f docker-compose.yml ps 2>/dev/null || true
  echo ""
  info "Development containers:"
  docker compose -f docker-compose.dev.yml ps 2>/dev/null || true
}

# ── entrypoint ────────────────────────────────────────────────────────────────
COMMAND="${1:-help}"

check_deps

case "$COMMAND" in
  dev)     check_env; shift; cmd_dev "$@" ;;
  prod)    check_env; shift; cmd_prod "$@" ;;
  stop)    cmd_stop ;;
  down)    cmd_down ;;
  logs)    shift; cmd_logs "$@" ;;
  seed)    cmd_seed ;;
  migrate) cmd_migrate ;;
  studio)  cmd_studio ;;
  ps)      cmd_ps ;;
  help|--help|-h) usage ;;
  *)
    error "Unknown command: $COMMAND"
    usage
    exit 1
    ;;
esac
