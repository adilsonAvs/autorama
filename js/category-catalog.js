(() => {
  const articles = Array.isArray(window.GRID_ARTICLES) ? window.GRID_ARTICLES : [];
  const content = document.querySelector("[data-category-content]");
  const title = document.querySelector("[data-category-title]");
  const description = document.querySelector("[data-category-description]");
  const topic = new URLSearchParams(location.search).get("tema");
  if (!content || !title || !description) return;

  const categories = {
    pilotagem: {title:"Técnicas de Pilotagem", description:"Guias sobre controle, frenagem, trajetória, aderência e leitura da pista.", test:a => /^(Técnica de pilotagem|Pilotagem)/i.test(a.category)},
    mecanica: {title:"Mecânica e Preparação", description:"Conteúdos sobre transmissão, eixos, engrenagens e rodas dos carrinhos.", test:a => a.category.startsWith("Mecânica")},
    montagem: {title:"Montagem e Projetos de Pistas", description:"Planejamento do espaço, escolha de traçados, construção de bases e montagem da primeira pista.", test:a => a.category.startsWith("Montagem")},
    colecionismo: {title:"Colecionismo e Miniaturas", description:"Guias para escolher, identificar, organizar e conservar carrinhos e itens de coleção.", test:a => a.category.startsWith("Colecionismo")},
    historia: {title:"História do Autorama", description:"Artigos sobre a história do hobby, modelos clássicos e suas transformações.", test:a => a.category.startsWith("História")},
    "cenarios-modelismo": {title:"Cenários e Modelismo", description:"Planejamento e construção de paisagens, boxes, arquibancadas e detalhes em miniatura.", test:a => a.category.startsWith("Cenários")},
    manetes: {title:"Manetes e Controles", description:"Guias sobre funcionamento, escolha, compatibilidade e conservação de controles de autorama.", test:a => a.category.startsWith("Manetes")},
    carrinhos: {title:"Manetes e Controles", description:"Guias sobre funcionamento, escolha, compatibilidade e conservação de controles de autorama.", test:a => a.category.startsWith("Manetes")},
    manutencao: {title:"Manutenção", description:"Orientações de inspeção e cuidados de manutenção para carrinhos de autorama.", test:a => a.category.startsWith("Manutenção")},
    comparativos: {title:"Comparativos", description:"Comparações para entender diferenças entre sistemas e avaliar opções para sua pista.", test:a => a.category.startsWith("Comparativos")},
    pistas: {title:"Projeto de Pista", description:"Planejamento de curvas, retas e espaço para projetar uma pista de autorama.", test:a => a.category.startsWith("Pistas")}
  };
  const selected = categories[topic];
  if (!selected) return;
  title.textContent = selected.title;
  description.textContent = selected.description;
  const matches = articles.filter(selected.test).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  if (!matches.length) return;

  const list = document.createElement("div");
  list.className = "scenario-category-list";
  for (const article of matches) {
    const card = document.createElement("article");
    card.className = "article-result";
    const imageLink = document.createElement("a");
    imageLink.href = article.href;
    const image = document.createElement("img");
    image.src = article.image;
    image.alt = article.alt || "";
    image.width = Number(article.width) || 1200;
    image.height = Number(article.height) || 675;
    image.loading = "lazy";
    image.decoding = "async";
    imageLink.append(image);
    const details = document.createElement("div");
    const eyebrow = document.createElement("div");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = article.category.split(" · ")[0];
    const heading = document.createElement("h2");
    const link = document.createElement("a");
    link.href = article.href;
    link.textContent = article.title;
    heading.append(link);
    const summary = document.createElement("p");
    summary.textContent = article.summary;
    const read = document.createElement("a");
    read.className = "text-link";
    read.href = article.href;
    read.textContent = "Ler o artigo ↗";
    details.append(eyebrow, heading, summary, read);
    card.append(imageLink, details);
    list.append(card);
  }
  content.replaceChildren(list);
})();
