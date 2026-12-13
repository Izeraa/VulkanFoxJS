// BatGalaxy em JS: tabela id -> acao, respostas prontas
const ACOES_PRONTAS = ['toggle_sidebar','toggle_sidebar_right','toggle_menu_baixo','toggle_dropdown','window:close'];
function criar(eventos) {
  const tabela = {};
  for (const e of eventos) tabela[e.id] = e.acao;
  return { acaoPara: (id) => tabela[id] || null };
}
module.exports = { ACOES_PRONTAS, criar };
