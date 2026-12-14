# Primícias das Artes — Site oficial

Site de catálogo da loja **Primícias das Artes** (crochê, fuxico, bonecas e bordado).
Feito com HTML, CSS e JavaScript puros: sem instalação, sem build, carrega rápido e publica direto na Vercel.

## Como ver o site no seu computador
Dê dois cliques em `index.html`. (Opcional: `npx serve .` na pasta do projeto.)

## Estrutura
```
index.html          página única (todas as seções)
css/style.css       visual do site (cores no topo, em :root)
js/main.js          monta categorias, catálogo, promoções, modal e botões
data/site.js        telefone, Instagram, endereço, textos e "Nossa História"
data/products.js    categorias, produtos e promoções
images/logo/        logo oficial
images/products/    fotos reais dos produtos
vercel.json         configuração de publicação
```

## Como atualizar (sem mexer no layout)

**Dados da loja e história** — abra `data/site.js`:
- `instagram` e `instagramUsuario`: preencha e o botão do Instagram aparece sozinho.
- `endereco` e `horario`: preencha e aparecem em "Fale com a gente".
- `historia`: cole o texto (separe parágrafos com uma linha em branco).

**Adicionar um produto** — abra `data/products.js`, copie um bloco da lista `PRODUTOS` e edite:
```js
{
  id: "nome-sem-espacos",          // único
  nome: "Nome do produto",
  descricao: "Texto curto",        // "" para não mostrar
  preco: 49.9,                     // ou null → "Consulte o preço"
  categoria: "sousplats",          // id de uma categoria da lista CATEGORIAS
  imagem: "images/products/arquivo.jpg", // "" se ainda não tem foto
  destaque: false                  // true → aparece em "Produtos em destaque"
}
```
Coloque a foto em `images/products/` (JPG, ~1200 px de largura, para carregar rápido).
Produtos sem foto aparecem com o espaço vazio "Foto em breve".

**Promoções** — em `data/products.js`, na lista `PROMOCOES`:
```js
{ produtoId: "id-do-produto", precoAntigo: 50, precoPromocional: 40 }
```

**Nova categoria** — adicione `{ id: "...", nome: "..." }` em `CATEGORIAS`.

## Publicar (GitHub + Vercel)
1. Crie um repositório no GitHub e envie esta pasta:
   ```
   git init && git add . && git commit -m "Site Primícias das Artes"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/primicias-das-artes.git
   git push -u origin main
   ```
2. Em [vercel.com](https://vercel.com) → **Add New → Project** → importe o repositório.
3. Deixe **Framework Preset: Other**, sem comando de build, e clique em **Deploy**.

A cada alteração enviada ao GitHub, a Vercel atualiza o site automaticamente.

## Observações
- O WhatsApp usa o número que aparece na logo: (84) 99939-0785.
- Nomes dos produtos atuais foram tirados dos nomes dos arquivos de foto; troque em `data/products.js`.
