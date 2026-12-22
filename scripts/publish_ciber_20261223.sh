#!/usr/bin/env bash
# Publica «Ciberseguridad en España 2026» el 23-dic-2026 a las 07:00 Europe/Madrid (06:00 UTC).
# Idempotente ante reintentos: si la página y la OG ya devuelven 200, solo retira el cron.
set -euo pipefail
export PATH="/usr/local/bin:/usr/bin:/bin:/home/deploy/.local/bin"
ROOT="/home/deploy/analisis-pruebapublica"
SLUG="ciberseguridad-espana-2026-percepcion-preparacion"
DRAFT="$ROOT/borradores/$SLUG.md"
DEST="$ROOT/src/content/posts/$SLUG.md"
LOG="$ROOT/logs/publish_ciber_20261223.log"

log() { echo "[$(date -u +%FT%TZ)] $*"; }

remove_cron() {
  local tmp
  tmp=$(mktemp)
  crontab -l 2>/dev/null | grep -v 'publish_ciber_20261223.sh' > "$tmp" || true
  crontab "$tmp"
  rm -f "$tmp"
  log "cron one-shot retirado"
}

TODAY=$(date -u +%F)
if [[ "$TODAY" < "2026-12-23" ]]; then
  log "no se publica antes del 2026-12-23 (hoy: $TODAY)"
  exit 1
fi

cd "$ROOT"
[ -f "$DRAFT" ] || { log "falta el borrador: $DRAFT"; exit 1; }
for asset in ciberseguridad-espana-2026-og.png ciberseguridad-espana-2026-capas.png ciberseguridad-espana-2026-brecha.png; do
  [ -f "$ROOT/public/$asset" ] || { log "falta el asset: $asset"; exit 1; }
done

git pull --ff-only >> "$LOG" 2>&1 || log "aviso: git pull falló; sigo con el árbol actual"

sed 's/^draft: true$/draft: false/' "$DRAFT" > "$DEST"
if ! grep -q '^draft: false$' "$DEST"; then
  log "error: no se pudo cambiar draft a false"
  exit 1
fi

log "compilando blog"
npm run build >> "$LOG" 2>&1
pm2 restart analisis-pub >/dev/null 2>&1 || log "aviso: pm2 restart falló"
bash /home/deploy/scripts/cf_purge.sh pruebapublica >> "$LOG" 2>&1 || log "aviso: purge CF falló; purgar a mano"

git add "$DEST" "$ROOT/public/ciberseguridad-espana-2026-og.png" "$ROOT/public/ciberseguridad-espana-2026-capas.png" "$ROOT/public/ciberseguridad-espana-2026-brecha.png"
git commit -m "post: publicar Ciberseguridad en España 2026" >> "$LOG" 2>&1 || true
git push origin main >> "$LOG" 2>&1 || log "aviso: push falló; revisar a mano"

log "difundiendo en RRSS"
cd /home/deploy/social-poster
/usr/bin/python3 blog_social.py --post "$SLUG" >> "$LOG" 2>&1 || log "aviso: blog_social falló; revisar social-poster/blog_social.log"
cd "$ROOT"

sleep 2
CODE=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/posts/$SLUG/" || true)
IMGCODE=$(curl -s -o /dev/null -w "%{http_code}" -A "Mozilla/5.0" "https://analisis.pruebapublica.com/ciberseguridad-espana-2026-og.png" || true)
log "https://analisis.pruebapublica.com/posts/$SLUG/ -> HTTP $CODE ; og -> HTTP $IMGCODE"
if [[ "$CODE" == "200" && "$IMGCODE" == "200" ]]; then
  remove_cron
  log "publicado y difundido"
else
  log "NO se retira el cron: la página o la OG no devolvieron 200"
  exit 1
fi
