#!/usr/bin/env bash
# Comprueba que el sitio en vivo sirve el mismo bundle que se acaba de compilar en dist/.
# Uso: bash scripts/verify-live-deploy.sh [url]
set -euo pipefail

SITE="${1:-https://ideasycoloresgt.site}"
ATTEMPTS="${ATTEMPTS:-6}"
WAIT_SECONDS="${WAIT_SECONDS:-10}"

bundle() { grep -oE 'assets/index-[A-Za-z0-9_-]+\.js' | sed -n 1p || true; }

expected="$(bundle < dist/index.html)"
if [ -z "$expected" ]; then
  echo "::error::No se encontró el bundle principal en dist/index.html"
  exit 1
fi

live=""
for i in $(seq 1 "$ATTEMPTS"); do
  live="$( (curl -fsSL --max-time 20 "$SITE/?deploy-check=$(date +%s)" || true) | bundle)"
  if [ "$live" = "$expected" ]; then
    if curl -fsS --max-time 20 -o /dev/null "$SITE/$expected"; then
      echo "Publicado: $SITE sirve $expected"
      exit 0
    fi
  fi
  echo "Intento $i/$ATTEMPTS: esperado=$expected en vivo=${live:-sin respuesta}"
  if [ "$i" -lt "$ATTEMPTS" ]; then sleep "$WAIT_SECONDS"; fi
done

echo "::error title=El sitio no se actualizó::Se esperaba $expected y el sitio sirve ${live:-nada}. Revisa HOSTINGER_SERVER_DIR (docs/DEPLOYMENT.md, sección 2)."
exit 1
