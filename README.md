# Tank You

Controle de aquário marinho (display, nano ou mudário): parâmetros da água com faixas-alvo, habitantes (corais, peixes, invertebrados, anêmonas, macroalgas) com fotos 1:1 em luz azul e branca, mudas, contagem de pólipos e vitrine.

- Página estática no GitHub Pages; dados e fotos no Supabase (plano gratuito).
- Só a conta dona lê e edita os dados (regras de acesso no banco). A chave no código é a chave pública do Supabase.
- Instalável na tela inicial do celular (PWA).
- `.github/workflows/keepalive.yml` consulta o banco a cada 3 dias para o projeto gratuito não pausar.
