#!/usr/bin/env bash
# Publica el post del G20 de Miami: 16-dic-2026 a las 07:00 Europe/Madrid (06:00 UTC).
# Idempotente ante reintentos: si el post ya está publicado, solo retira el cron.
set -euo pipefail
export PATH="/usr/local/bin:/usr/bin:/bin:/home/deploy/.local/bin"
ROOT="/home/deploy/analisis-pruebapublica"
SLUG="g20-miami"
DEST="$ROOT/src/content/posts/g20-miami.md"
LOG="$ROOT/logs/publish_g20_20261216.log"

log() { echo "[$(date -u +%FT%TZ)] $*"; }

remove_cron() {
  local tmp
  tmp=$(mktemp)
  crontab -l 2>/dev/null | grep -v 'publish_g20_20261216.sh' > "$tmp" || true
  crontab "$tmp"
  rm -f "$tmp"
  log "cron one-shot retirado"
}

TODAY=$(date -u +%F)
if [[ "$TODAY" < "2026-12-16" ]]; then
  log "no se publica antes del 2026-12-16 (hoy: $TODAY)"
  exit 1
fi

cd "$ROOT"
if [[ ! -f "$DEST" ]]; then
  log "falta el post: $DEST"
  exit 1
fi

# Si ya está publicado y servido, no republicar; solo limpiar el cron.
CODE0=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/posts/$SLUG/" || true)
if grep -q '^draft: false$' "$DEST" && [[ "$CODE0" == "200" ]]; then
  log "el post ya está publicado (HTTP 200); no se toca"
  remove_cron
  exit 0
fi

git pull --ff-only >> "$LOG" 2>&1 || log "aviso: git pull falló; sigo con el árbol actual"

sed -i 's/^draft: true$/draft: false/' "$DEST"
if ! grep -q '^draft: false$' "$DEST"; then
  log "error: no se pudo cambiar draft a false"
  exit 1
fi

log "compilando blog"
npm run build >> "$LOG" 2>&1
pm2 restart analisis-pub >/dev/null
bash /home/deploy/scripts/cf_purge.sh pruebapublica >> "$LOG" 2>&1 || log "aviso: purge CF falló; purgar a mano"

git add "$DEST"
git commit -m "post: publicar G20 de Miami (serie El nuevo tablero mundial 4/4)" >> "$LOG" 2>&1 || true
git push origin main >> "$LOG" 2>&1 || log "aviso: push falló; revisar a mano"

log "difundiendo en RRSS"
cd /home/deploy/social-poster
/usr/bin/python3 blog_social.py --post "$SLUG" >> "$LOG" 2>&1 || log "aviso: blog_social falló; revisar social-poster/blog_social.log"
cd "$ROOT"

sleep 2
CODE=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/posts/$SLUG/" || true)
IMGCODE=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/g20-miami-og.png" || true)
log "https://analisis.pruebapublica.com/posts/$SLUG/ -> HTTP $CODE ; og -> HTTP $IMGCODE"
if [[ "$CODE" == "200" && "$IMGCODE" == "200" ]]; then
  remove_cron
  log "publicado y difundido"
else
  log "NO se retira el cron: la página o la OG no devolvieron 200"
  exit 1
fi
