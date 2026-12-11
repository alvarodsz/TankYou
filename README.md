# Tank You

Controle de aquário marinho (display, nano ou mudário): parâmetros da água com faixas-alvo, habitantes (corais, peixes, invertebrados, anêmonas, macroalgas) com fotos 1:1 em luz azul e branca, mudas, contagem de pólipos e vitrine.

- Página estática no GitHub Pages; dados e fotos no Supabase (plano gratuito).
- Só a conta dona lê e edita os dados (regras de acesso no banco). A chave no código é a chave pública do Supabase.
- Instalável na tela inicial do celular (PWA).
- `.github/workflows/keepalive.yml` consulta o banco a cada 3 dias para o projeto gratuito não pausar.

## Fotos e backup (desde v1.160)
- Foto removida de um habitante ou aquário vai para a **Lixeira de fotos** (Conta → Lixeira de fotos) e pode ser restaurada por 30 dias. O arquivo não é apagado na hora; a tabela `photo_trash` guarda de onde ele saiu.
- Todo domingo às 03:00 (Brasília) a Edge Function `weekly-backup` salva o banco em `backups/db/AAAA-MM-DD.json` (últimas 12 semanas), copia toda foto nova para `backups/photos/` (essa cópia nunca é apagada) e só então tira do bucket `photos` o que está na lixeira há mais de 30 dias.
- Código: `supabase/weekly-backup.ts`; SQL: `supabase/photo_trash_backup.sql`. Nenhum segredo no repositório.
