(() => {
  const form = document.querySelector("[data-search-form]");
  const input = document.querySelector("#busca");
  const status = document.querySelector("[data-search-message]");
  const results = document.querySelector("[data-search-results]");
  const articles = Array.isArray(window.GRID_ARTICLES) ? window.GRID_ARTICLES : [];
  if (!form || !input || !status || !results) return;

  const normalize = value => String(value || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR").trim();
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  form.addEventListener("submit", event => {
    event.preventDefault();
    const query = normalize(input.value);
    results.replaceChildren();
    if (!query) {
      status.textContent = "Digite um assunto para buscar nos artigos.";
      return;
    }

    const terms = query.split(/\s+/).filter(Boolean);
    const matches = articles.filter(article => {
      const searchable = normalize([article.title, article.summary, article.category, article.slug].join(" "));
      return terms.every(term => searchable.includes(term));
    }).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

    if (!matches.length) {
      status.textContent = "Nenhum artigo encontrado. Tente outros termos ou explore todas as categorias.";
      return;
    }

    status.textContent = `${matches.length} ${matches.length === 1 ? "artigo encontrado" : "artigos encontrados"}.`;
    const fragment = document.createDocumentFragment();
    for (const article of matches) {
      const card = element("article", "featured-card");
      const imageLink = element("a", "featured-card-image");
      imageLink.href = article.href;
      const image = element("img");
      image.src = article.image;
      image.alt = article.alt || "";
      image.width = Number(article.width) || 1200;
      image.height = Number(article.height) || 675;
      image.loading = "lazy";
      image.decoding = "async";
      imageLink.append(image);

      const content = element("div", "featured-card-content");
      content.append(element("div", "eyebrow", article.category.split(" · ")[0]));
      const heading = element("h3");
      const title = element("a", "", article.title);
      title.href = article.href;
      heading.append(title);
      content.append(heading, element("p", "", article.summary));
      const read = element("a", "text-link", "Ler o artigo ↗");
      read.href = article.href;
      content.append(read);
      card.append(imageLink, content);
      fragment.append(card);
    }
    results.append(fragment);
  });
})();
