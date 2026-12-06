// Edge Function fetch-image (v2, v1.115). Fonte versionada; implantar com o MCP/CLI do Supabase.
// Mudanças v2: tenta sem Referer e, se 401/403/429, repete com o próprio site como Referer (hotlink);
// detecta o tipo pelos bytes (CDNs que mandam octet-stream); demais regras iguais (dono, hosts privados, 10 MB).
// Código completo implantado no projeto dkypcjxvtvgsbdovlkpk (ver get_edge_function).
