#!/bin/sh
# Gera a cópia de teste (teste/index.html, teste/sw.js, teste/manifest.webmanifest) a partir da versão principal.
# Uso: sh teste/gerar.sh   (na raiz do repositório). Não altera nenhum arquivo fora de teste/.
set -e
cd "$(dirname "$0")/.."
URL="${TESTE_SB_URL:-https://TESTE.supabase.co}"; KEY="${TESTE_SB_KEY:-sb_publishable_TESTE}"
VER=$(sed -n 's/^const APP_VERSION="\(.*\)";/\1/p' index.html)
sed -e "s#^const SB_URL=.*#const SB_URL=\"$URL\";#" \
    -e "s#^const SB_KEY=.*#const SB_KEY=\"$KEY\";#" \
    -e "s#^const APP_VERSION=\"[^\"]*\";#const APP_VERSION=\"$VER-teste\";#" \
    -e 's#href="manifest.webmanifest"#href="manifest.webmanifest"#' \
    -e 's#\(href\|src\)="icons/#\1="../icons/#g' \
    -e 's#src="supabase.js"#src="../supabase.js"#' \
    -e 's#src="especies.js#src="../especies.js#' \
    -e 's#</head>#<link rel="stylesheet" href="visual-foco.css">\n</head>#' index.html > teste/index.html
sed -e 's#"Tank You"#"Tank You (teste)"#' -e 's#"short_name": "Tank You (teste)"#"short_name": "TY teste"#' \
    -e 's#"src": "icons/#"src": "../icons/#g' manifest.webmanifest > teste/manifest.webmanifest
sed -e 's#^const CACHE = "[^"]*";#const CACHE = "tankyou-teste-'"$VER"'";#' \
    -e 's#"supabase.js"#"../supabase.js"#' -e 's#"icons/#"../icons/#g' -e 's#"especies.js#"../especies.js#' \
    -e 's#"manifest.webmanifest"#"manifest.webmanifest", "visual-foco.css"#' \
    -e 's#ks.filter(k => k !== CACHE)#ks.filter(k => k.startsWith("tankyou-teste-") \&\& k !== CACHE)#' sw.js > teste/sw.js
echo "Cópia de teste gerada ($VER-teste)."
