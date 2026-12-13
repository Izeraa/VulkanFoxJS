// DogHat em JS: traduz a arvore para o FrontEnd e a tabela do BatGalaxy
function traduzir(raiz) {
  const elementos = [], eventos = [];
  (function andar(el) {
    elementos.push(el);
    const onclick = el.core.scriptatt && el.core.scriptatt.onclick;
    if (onclick) eventos.push({ id: el.id, acao: onclick });
    el.children.forEach(andar);
  })(raiz);
  return { elementos, eventos };
}
module.exports = { traduzir };
