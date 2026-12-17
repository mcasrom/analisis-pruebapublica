#!/usr/bin/env bash
# Publica «El umbral que Europa no quiere nombrar» el 18-dic-2026 a las 07:00 Europe/Madrid (06:00 UTC).
set -euo pipefail
export PATH="/usr/local/bin:/usr/bin:/bin:/home/deploy/.local/bin"
ROOT="/home/deploy/analisis-pruebapublica"
SLUG="umbral-europa-2027"
DEST="$ROOT/src/content/posts/umbral-europa-2027.md"
LOG="$ROOT/logs/publish_umbral_europa_20261218.log"

log() { echo "[$(date -u +%FT%TZ)] $*"; }
remove_cron() {
  local tmp
  tmp=$(mktemp)
  crontab -l 2>/dev/null | grep -v 'publish_umbral_europa_20261218.sh' > "$tmp" || true
  crontab "$tmp"
  rm -f "$tmp"
  log "cron one-shot retirado"
}

TODAY=$(date -u +%F)
if [[ "$TODAY" < "2026-12-18" ]]; then
  log "no se publica antes del 2026-12-18 (hoy: $TODAY)"
  exit 1
fi

cd "$ROOT"
if [[ ! -f "$DEST" ]]; then
  log "falta el post: $DEST"
  exit 1
fi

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
git commit -m "post: publicar El umbral que Europa no quiere nombrar (El nuevo tablero mundial 5/5)" >> "$LOG" 2>&1 || true
git push origin main >> "$LOG" 2>&1 || log "aviso: push falló; revisar a mano"

log "difundiendo en RRSS"
cd /home/deploy/social-poster
/usr/bin/python3 blog_social.py --post "$SLUG" >> "$LOG" 2>&1 || log "aviso: blog_social falló; revisar social-poster/blog_social.log"
cd "$ROOT"

sleep 2
CODE=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/posts/$SLUG/" || true)
IMGCODE=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/umbral-europa-2027-og.png" || true)
log "https://analisis.pruebapublica.com/posts/$SLUG/ -> HTTP $CODE ; og -> HTTP $IMGCODE"
if [[ "$CODE" == "200" && "$IMGCODE" == "200" ]]; then
  remove_cron
  log "publicado y difundido"
else
  log "NO se retira el cron: la página o la OG no devolvieron 200"
  exit 1
fi
