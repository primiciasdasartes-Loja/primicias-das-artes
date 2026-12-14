/* ==========================================================
   CATEGORIAS, PRODUTOS E PROMOÇÕES
   Para adicionar um produto: copie um bloco { ... } da lista
   PRODUTOS, cole no final e altere os campos.
   - imagem: caminho da foto dentro de /images/products/ (ou "" se ainda não tiver)
   - preco: número em reais (ex.: 49.9) ou null se ainda não definido
   - destaque: true para aparecer em "Produtos em destaque"
   ========================================================== */
window.CATEGORIAS = [
  { id: "bolsas-de-tecido",      nome: "Bolsas de tecido" },
  { id: "bijuterias-de-tecido",  nome: "Bijuterias feitas de tecido" },
  { id: "croche-acessorios",     nome: "Bijuterias e acessórios de crochê" },
  { id: "bonecos-de-pano",       nome: "Bonecos de pano" },
  { id: "sousplats",             nome: "Sousplats" },
  { id: "roupas",                nome: "Roupas" },
  { id: "pesos-de-porta",        nome: "Pesos de porta" },
  { id: "cachepos",              nome: "Cachepôs" },
  { id: "bordados",              nome: "Bordados diversos" }
];

window.PRODUTOS = [
  {
    id: "vestido-croche",
    nome: "Vestido de Crochê",
    descricao: "",
    preco: null,
    categoria: "roupas",
    imagem: "images/products/roupas-vestidos-croche.jpg",
    destaque: true
  },
  {
    id: "bolsinhas-croche",
    nome: "Bolsinhas de Crochê",
    descricao: "",
    preco: null,
    categoria: "croche-acessorios",
    imagem: "images/products/croche-bolsinhas.jpg",
    destaque: true
  },
  {
    id: "sousplat-croche-rosa",
    nome: "Descanso de Crochê Rosa",
    descricao: "",
    preco: null,
    categoria: "sousplats",
    imagem: "images/products/descanso de croche rosa com amor.png",
    destaque: true
  },
  {
    id: "sousplats-croche-coloridos",
    nome: "Sousplats de Crochê Coloridos",
    descricao: "",
    preco: null,
    categoria: "sousplats",
    imagem: "images/products/sousplat-croche-coloridos.jpg",
    destaque: false
  },
  {
    id: "sousplats-croche-terracota",
    nome: "Sousplats de Crochê",
    descricao: "",
    preco: null,
    categoria: "sousplats",
    imagem: "images/products/sousplat-croche-terracota.jpg",
    destaque: false
  }
];

/* PROMOÇÕES — exemplo de como preencher (remova as // para ativar):
   { produtoId: "sousplat-croche-rosa", precoAntigo: 50, precoPromocional: 40 }
   O produtoId deve ser o "id" de um produto da lista acima. */
window.PROMOCOES = [
  // { produtoId: "sousplat-croche-rosa", precoAntigo: 0, precoPromocional: 0 }
];
