// Tradutor VulkanFoxJS: le a sintaxe simples e gera a arvore.
function traduzir(fonte) {
  const elementos = [];
  const re = /(\w+)\s*\(\s*(\w+)\s*\)\s*\{([^}]*)\}/g;
  let m;
  while ((m = re.exec(fonte)) !== null) {
    const [, tag, id, corpo] = m;
    const props = {};
    for (const linha of corpo.split(';')) {
      const p = linha.match(/(\w+)\s*=\s*"?([^";]*)"?/);
      if (p) props[p[1]] = p[2].trim();
    }
    elementos.push({ tag, id, props });
  }
  return elementos;
}
const tela = `
button(btn_jogar) { texto = "Jogar"; onclick = "screen:2" }
button(btn_fechar) { texto = "Fechar"; onclick = "window:close" }
`;
console.log(JSON.stringify(traduzir(tela), null, 2));
