// Biblioteca unica do VulkanFoxJS: une todos os modulos para
// ajudar quem for escrever. Um require so, tudo na mao.
module.exports = Object.assign({},
  require('./WolfStorm/wolfstorm.js'),
  require('./WolfStorm/atributos.js'),
  require('./WolfStorm/camadas.js'),
  require('./WolfStorm/arvore.js'),
  { doghat: require('./Creator/DogHat/doghat.js') },
  { batgalaxy: require('./Creator/BatGalaxy/batgalaxy.js') }
);
