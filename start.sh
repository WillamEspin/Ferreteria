#!/bin/bash
# ============================================================
# Ferretería E-Commerce — Start Script
# Inicia todos los servicios: API + Admin + Tienda
# ============================================================
set -e

ROOT="$(cd "$(dirname "$0")" && pwd)"
API_DIR="$ROOT/api"
ADMIN_DIR="$ROOT/admin"
TIENDA_DIR="$ROOT/tienda"
LOG_DIR="$ROOT/logs"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

mkdir -p "$LOG_DIR"

cleanup() {
    echo -e "\n${YELLOW}Deteniendo servicios...${NC}"
    kill $(jobs -p) 2>/dev/null
    wait 2>/dev/null
    echo -e "${GREEN}Todos los servicios detenidos.${NC}"
}
trap cleanup EXIT INT TERM

# ── helpers ──
check_cmd() { command -v "$1" >/dev/null 2>&1; }
info()  { echo -e "${CYAN}[INFO]${NC}  $*"; }
ok()    { echo -e "${GREEN}[OK]${NC}    $*"; }
warn()  { echo -e "${YELLOW}[WARN]${NC}  $*"; }
fail()  { echo -e "${RED}[FAIL]${NC}  $*"; }

health_check() {
    local url="$1" label="$2" max_wait="${3:-30}"
    info "Esperando a $label..."
    for ((i=0; i<max_wait; i++)); do
        if curl -sf "$url" >/dev/null 2>&1; then
            ok "$label responde en $url"
            return 0
        fi
        sleep 1
    done
    fail "$label no responde después de ${max_wait}s — $url"
    return 1
}

# ── 1. Prerrequisitos ──
echo ""
info "═══ Verificando prerrequisitos ═══"

ERR=0
check_cmd php    || { fail "Falta php — ejecuta: brew install php@8.4"; ERR=1; }
check_cmd composer || { fail "Falta composer — ejecuta: brew install composer"; ERR=1; }
check_cmd node   || { fail "Falta node — ejecuta: brew install node@22"; ERR=1; }
check_cmd pnpm   || { fail "Falta pnpm — ejecuta: npm install -g pnpm"; ERR=1; }
check_cmd psql   || { fail "Falta psql — ejecuta: brew install postgresql@16"; ERR=1; }
[[ $ERR -eq 1 ]] && exit 1

PHP_VERSION=$(php -v | head -1 | sed 's/.*PHP \([0-9]*\.[0-9]*\).*/\1/')
info "PHP $PHP_VERSION  |  Node $(node -v)  |  pnpm $(pnpm -v)"

# ── 2. Limpiar cachés ──
echo ""
info "═══ Limpiando cachés ═══"
rm -rf "$ADMIN_DIR/.nuxt" "$ADMIN_DIR/node_modules/.cache" 2>/dev/null
rm -rf "$TIENDA_DIR/.nuxt" "$TIENDA_DIR/node_modules/.cache" 2>/dev/null
ok "Cachés limpiadas"

# ── 3. PostgreSQL ──
echo ""
info "═══ PostgreSQL ═══"

if pg_isready -q 2>/dev/null; then
    ok "PostgreSQL ya está corriendo"
else
    info "Iniciando PostgreSQL..."
    brew services start postgresql@16 >/dev/null 2>&1
    sleep 2
    if pg_isready -q 2>/dev/null; then
        ok "PostgreSQL iniciado"
    else
        fail "No se pudo iniciar PostgreSQL"
        exit 1
    fi
fi

# Asegurar base de datos
psql postgres -tc "SELECT 1 FROM pg_roles WHERE rolname='ferreteria'" 2>/dev/null | grep -q 1 \
    || psql postgres -c "CREATE USER ferreteria WITH PASSWORD 'secret' CREATEDB;" 2>/dev/null
psql postgres -tc "SELECT 1 FROM pg_database WHERE datname='ferreteria'" 2>/dev/null | grep -q 1 \
    || psql postgres -c "CREATE DATABASE ferreteria OWNER ferreteria;" 2>/dev/null
ok "Base de datos ferreteria lista"

# ── 3b. Redis ──
if redis-cli ping >/dev/null 2>&1; then
    ok "Redis ya está corriendo"
else
    info "Iniciando Redis..."
    if command -v redis-server >/dev/null 2>&1; then
        brew services start redis >/dev/null 2>&1
        sleep 2
        if redis-cli ping >/dev/null 2>&1; then
            ok "Redis iniciado"
        else
            warn "No se pudo iniciar Redis — el API usará caché/sesión en archivo"
        fi
    else
        warn "Redis no está instalado — el API usará caché/sesión en archivo"
    fi
fi

# ── 4. API (Laravel) ──
echo ""
info "═══ API (Laravel) ═══"

cd "$API_DIR"

if [ ! -f "vendor/autoload.php" ]; then
    info "Ejecutando composer install..."
    composer install --no-interaction --quiet 2>&1 | tail -1
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    php artisan key:generate --quiet
fi

mkdir -p storage/framework/{sessions,views,cache,testing} storage/logs

if [ ! -f "public/storage" ]; then
    php artisan storage:link --quiet 2>/dev/null
fi

php artisan migrate --force > "$LOG_DIR/api-migrate.log" 2>&1
ok "Migraciones ejecutadas"

php artisan serve --host=0.0.0.0 --port=8000 > "$LOG_DIR/api.log" 2>&1 &
API_PID=$!
ok "API iniciada (PID $API_PID) — http://localhost:8000"
sleep 2

# ── 5. Admin (Nuxt + Materialize) ──"
echo ""
info "═══ Admin Panel ═══"

cd "$ADMIN_DIR"

if [ ! -d "node_modules" ]; then
    info "Instalando dependencias del admin..."
    pnpm install 2>&1 | tail -1
fi

if [ "${BUILD:-0}" = "1" ]; then
    info "Compilando admin para producción..."
    pnpm build > "$LOG_DIR/admin-build.log" 2>&1
    node .output/server/index.mjs > "$LOG_DIR/admin.log" 2>&1 &
else
    pnpm dev --port 3000 > "$LOG_DIR/admin.log" 2>&1 &
fi
ADMIN_PID=$!
ok "Admin Panel iniciado (PID $ADMIN_PID) — http://localhost:3000"

# ── 6. Tienda (Nuxt + Tailwind) ──
echo ""
info "═══ Tienda ═══"

cd "$TIENDA_DIR"

if [ ! -d "node_modules" ]; then
    info "Instalando dependencias de la tienda..."
    pnpm install --no-frozen-lockfile 2>&1 | tail -1
fi

pnpm dev --port 3001 > "$LOG_DIR/tienda.log" 2>&1 &
TIENDA_PID=$!
ok "Tienda iniciada (PID $TIENDA_PID) — http://localhost:3001"

# ── 7. Health Checks ──
echo ""
info "═══ Verificando servicios ═══"

# Los health checks corren en paralelo para que cada servicio
# disponga del tiempo completo de arranque (primera build = más lenta)
sleep 5
health_check "http://127.0.0.1:8000/" "API (Laravel)" 45 &
API_HC=$!
health_check "http://127.0.0.1:8000/api/v1/products" "API Products" 45 &
API_P_HC=$!
health_check "http://127.0.0.1:3001" "Tienda" 120 &
TIENDA_HC=$!
health_check "http://127.0.0.1:3000" "Admin Panel" 120 &
ADMIN_HC=$!

HC_FAIL=0
for hc in "$API_HC" "$API_P_HC" "$TIENDA_HC" "$ADMIN_HC"; do
    wait "$hc" || HC_FAIL=1
done
[ $HC_FAIL -eq 1 ] && { fail "Algún servicio no respondió a tiempo"; exit 1; }

# ── 8. Resumen ──
echo ""
echo -e "${CYAN}═══════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}  ✅  Todos los servicios están activos                      ${NC}"
echo -e "${CYAN}═══════════════════════════════════════════════════════════════${NC}"
echo ""
echo -e "  ${GREEN}API${NC}         ${CYAN}http://localhost:8000${NC}     (Laravel 12)"
echo -e "  ${GREEN}Admin Panel${NC}  ${CYAN}http://localhost:3000${NC}     (Nuxt 4 + Vuetify)"
echo -e "  ${GREEN}Tienda${NC}      ${CYAN}http://localhost:3001${NC}     (Nuxt 4 + Tailwind)"
echo ""
echo -e "  Logs: $LOG_DIR/"
echo ""
echo -e "  Presiona ${YELLOW}Ctrl+C${NC} para detener todos los servicios"
echo ""

# ── 9. Esperar ──
wait
