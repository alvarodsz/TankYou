# Cópia de teste (somente leitura)

Endereço: `/teste/` (ao lado do app principal). Lê os dados e as fotos reais com o mesmo login do app, mas **não grava nada**:
`teste/readonly.js` troca o cliente do Supabase por um que só deixa passar leituras. Gravar, excluir, enviar/remover foto,
trocar senha e sair da conta são simulados na tela e somem ao recarregar. Uma faixa laranja no topo indica o modo teste.

- Visual testado: "foto e dado em foco" (`teste/visual-foco.css`). Para trocar de visual, troque esse CSS.
- Regenerar a partir do app principal (depois de cada versão nova): `sh teste/gerar.sh`. Não altera nada fora de `teste/`.
- O app principal não referencia esta pasta.
