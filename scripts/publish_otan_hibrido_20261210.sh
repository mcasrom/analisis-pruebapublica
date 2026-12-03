#!/usr/bin/env bash
# Publica "La OTAN y el umbral híbrido" el jueves 10-dic-2026 a las 08:00 CET (07:00 UTC).
set -euo pipefail
export PATH="/usr/local/bin:/usr/bin:/bin:/home/deploy/.local/bin"
ROOT="/home/deploy/analisis-pruebapublica"
SLUG="otan-umbral-hibrido-detectar-no-es-decidir"
DEST="$ROOT/src/content/posts/$SLUG.md"
LOG="$ROOT/logs/publish_otan_hibrido_20261210.log"
LOCK="/tmp/otan_hibrido_publish.lock"
mkdir -p "$ROOT/logs"
exec 9>"$LOCK"
flock -n 9 || { echo "otra publicación en curso" >&2; exit 1; }
cd "$ROOT"
[ -f "$DEST" ] || { echo "falta $DEST" >&2; exit 1; }
if grep -q '^draft: false$' "$DEST"; then
  echo "ya publicado; nada que hacer"
  exit 0
fi
grep -q '^draft: true$' "$DEST" || { echo "estado draft inesperado" >&2; exit 1; }
cp "$DEST" "$DEST.bak-publish-20261210"
if ! git pull --ff-only >>"$LOG" 2>&1; then
  echo "git pull falló; se conserva draft" | tee -a "$LOG" >&2
  exit 1
fi
sed -i 's/^draft: true$/draft: false/' "$DEST"
if ! npm run build >>"$LOG" 2>&1; then
  mv "$DEST.bak-publish-20261210" "$DEST"
  echo "build falló; se restaura draft:true" | tee -a "$LOG" >&2
  exit 1
fi
pm2 restart analisis-pub >>"$LOG" 2>&1
bash /home/deploy/scripts/cf_purge.sh pruebapublica >>"$LOG" 2>&1 || echo "aviso: purge CF falló" >>"$LOG"
git add "$DEST"
git commit -m "post: publicar la OTAN y el umbral híbrido" >>"$LOG" 2>&1 || true
git push origin main >>"$LOG" 2>&1 || echo "aviso: push falló" >>"$LOG"
cd /home/deploy/social-poster
/usr/bin/python3 blog_social.py --post "$SLUG" >>"$LOG" 2>&1 || echo "aviso: blog_social falló" >>"$LOG"
CODE="$(curl -s -o /dev/null -w '%{http_code}' -A 'Mozilla/5.0' "https://analisis.pruebapublica.com/posts/$SLUG/")"
echo "post HTTP $CODE" >>"$LOG"
if [ "$CODE" = "200" ]; then
  TMP="$(mktemp)"
  crontab -l 2>/dev/null | grep -v 'publish_otan_hibrido_20261210.sh' > "$TMP" || true
  crontab "$TMP"
  rm -f "$TMP"
  echo "cron retirado" >>"$LOG"
else
  echo "no se retira cron: HTTP $CODE" >>"$LOG" >&2
  exit 1
fi
