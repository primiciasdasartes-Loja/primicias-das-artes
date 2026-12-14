(function () {
  const S = window.SITE, CATS = window.CATEGORIAS, PRODS = window.PRODUTOS, PROMOS = window.PROMOCOES || [];
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (t = "") => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brl = n => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const catNome = id => (CATS.find(c => c.id === id) || {}).nome || "";
  const waLink = msg => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || S.mensagemPadrao)}`;
  const waProduto = p => waLink(`Olá! Vi o produto "${p.nome}" no site da Primícias das Artes e gostaria de mais informações.`);

  /* Links gerais de WhatsApp / Instagram */
  document.querySelectorAll("[data-wa]").forEach(a => (a.href = waLink()));
  document.querySelectorAll("[data-insta]").forEach(a => {
    if (S.instagram) a.href = S.instagram; else a.hidden = true;
  });

  /* Textos */
  $("#apresentacao").textContent = S.apresentacao;
  $("#slogan").textContent = S.slogan;
  $("#rodapeSlogan").textContent = S.slogan;
  $("#ano").textContent = new Date().getFullYear();

  /* Hero: até 3 fotos reais dos produtos em destaque */
  const heroImgs = PRODS.filter(p => p.imagem).slice(0, 3);
  $("#heroFotos").innerHTML = heroImgs.map((p, i) =>
    `<div class="hf hf--${i + 1}"><img src="${esc(p.imagem)}" alt="" ${i ? 'loading="lazy"' : ""}></div>`).join("");

  /* Contato */
  const infos = [];
  if (S.whatsappExibicao) infos.push(["WhatsApp", `<a href="${waLink()}" target="_blank" rel="noopener">${esc(S.whatsappExibicao)}</a>`]);
  if (S.instagram) infos.push(["Instagram", `<a href="${esc(S.instagram)}" target="_blank" rel="noopener">${esc(S.instagramUsuario || S.instagram)}</a>`]);
  if (S.endereco) infos.push(["Endereço", esc(S.endereco)]);
  if (S.horario) infos.push(["Horário", esc(S.horario)]);
  $("#infos").innerHTML = infos.map(([k, v]) => `<li><span>${k}</span>${v}</li>`).join("");

  /* História */
  $("#historiaTxt").innerHTML = S.historia
    ? S.historia.split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join("")
    : `<p class="vazio">A história da Primícias das Artes será publicada aqui em breve.</p>`;

  /* Cartão de produto */
  function preco(p, promo) {
    if (promo) return `<span class="de">${brl(promo.precoAntigo)}</span><span class="por">${brl(promo.precoPromocional)}</span>`;
    return typeof p.preco === "number" ? `<span class="por">${brl(p.preco)}</span>` : `<span class="consulte">Consulte o preço</span>`;
  }
  function card(p, promo) {
    const foto = p.imagem
      ? `<button class="card__foto" data-abrir="${esc(p.id)}" aria-label="Ver ${esc(p.nome)}"><img src="${esc(p.imagem)}" alt="${esc(p.nome)}" loading="lazy"></button>`
      : `<div class="card__foto card__foto--vazia"><span>Foto em breve</span></div>`;
    return `<article class="card">${foto}<div class="card__corpo">
      <span class="tag">${esc(catNome(p.categoria))}</span>
      <h3>${esc(p.nome)}</h3>
      ${p.descricao ? `<p>${esc(p.descricao)}</p>` : ""}
      <div class="preco">${preco(p, promo)}</div>
      <a class="btn btn--wa btn--sm" href="${waProduto(p)}" target="_blank" rel="noopener"><svg class="ico"><use href="#i-wa"/></svg>Consultar pelo WhatsApp</a>
    </div></article>`;
  }

  /* Destaques */
  const dest = PRODS.filter(p => p.destaque);
  $("#gradeDestaques").innerHTML = dest.map(p => card(p)).join("");
  if (!dest.length) $("#destaques").hidden = true;

  /* Categorias */
  $("#cats").innerHTML = CATS.map(c => {
    const n = PRODS.filter(p => p.categoria === c.id).length;
    return `<button class="cat" data-cat="${c.id}"><strong>${esc(c.nome)}</strong><span>${n ? n + (n > 1 ? " produtos" : " produto") : "Em breve"}</span></button>`;
  }).join("");

  /* Catálogo com filtros */
  let atual = "todos";
  function filtros() {
    $("#filtros").innerHTML = [{ id: "todos", nome: "Todos" }, ...CATS].map(c =>
      `<button role="tab" class="chip" data-cat="${c.id}" aria-selected="${c.id === atual}">${esc(c.nome)}</button>`).join("");
  }
  function catalogo() {
    const lista = atual === "todos" ? PRODS : PRODS.filter(p => p.categoria === atual);
    $("#gradeCatalogo").innerHTML = lista.map(p => card(p)).join("");
    const v = $("#catVazio");
    v.hidden = lista.length > 0;
    v.textContent = "Ainda não há produtos nesta categoria. Novidades em breve!";
  }
  filtros(); catalogo();
  function escolher(id) { atual = id; filtros(); catalogo(); }
  $("#filtros").addEventListener("click", e => { const b = e.target.closest("[data-cat]"); if (b) escolher(b.dataset.cat); });
  $("#cats").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    escolher(b.dataset.cat); $("#catalogo").scrollIntoView({ behavior: "smooth" });
  });

  /* Promoções */
  const promoCards = PROMOS.map(pr => {
    const p = PRODS.find(x => x.id === pr.produtoId);
    return p ? card(p, pr) : "";
  }).filter(Boolean);
  $("#gradePromo").innerHTML = promoCards.join("");
  $("#promoVazio").hidden = promoCards.length > 0;

  /* Modal do produto */
  const modal = $("#modal");
  function abrir(id) {
    const p = PRODS.find(x => x.id === id); if (!p) return;
    const pr = PROMOS.find(x => x.produtoId === id);
    $("#mImg").src = p.imagem; $("#mImg").alt = p.nome;
    $("#mCat").textContent = catNome(p.categoria);
    $("#mTitulo").textContent = p.nome;
    $("#mDesc").textContent = p.descricao || ""; $("#mDesc").hidden = !p.descricao;
    $("#mPreco").innerHTML = preco(p, pr);
    $("#mWa").href = waProduto(p);
    modal.hidden = false; document.body.classList.add("trava"); $("#mFechar").focus();
  }
  function fechar() { modal.hidden = true; document.body.classList.remove("trava"); }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-abrir]"); if (b) abrir(b.dataset.abrir);
    if (e.target === modal) fechar();
  });
  $("#mFechar").addEventListener("click", fechar);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) fechar(); });

  /* Menu mobile */
  const btn = $("#menuBtn"), nav = $("#nav");
  btn.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    btn.setAttribute("aria-expanded", aberto);
  });
  nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("aberto"); btn.setAttribute("aria-expanded", false); } });
})();
