(() => {
  const config = window.SITE_CONFIG || {};
  const slogan = typeof config.slogan === "string" && config.slogan.trim() && !config.slogan.includes("[") ? config.slogan : "Pistas, carrinhos e histórias";
  const nav = [
    ["Início", "index.html"], ["Pistas", "categoria.html?tema=pistas"],
    ["Carrinhos", "categoria.html?tema=carrinhos"], ["Montagem e Projetos de Pistas", "categoria.html?tema=montagem"],
    ["Manutenção", "categoria.html?tema=manutencao"], ["Colecionismo", "categoria.html?tema=colecionismo"],
    ["História", "categoria.html?tema=historia"], ["Mecânica", "categoria.html?tema=mecanica"],
    ["Cenários", "categoria.html?tema=cenarios-modelismo"]
  ];
  const footerPages = [
    ["Sobre", "sobre.html"], ["Contato", "contato.html"], ["Equipe editorial", "equipe.html"],
    ["Política de Privacidade", "politica-de-privacidade.html"], ["Política de Cookies", "politica-de-cookies.html"], ["Termos de uso", "termos.html"], ["Aviso legal", "aviso-legal.html"]
  ];
  const header = document.querySelector("[data-site-header]");
  if (header) header.innerHTML = `<a class="skip-link" href="#conteudo">Pular para o conteúdo</a><div class="topline"><div class="wrap topline-inner"><span>Um espaço para quem gosta de autorama</span><a href="contato.html">Fale com a gente <span aria-hidden="true">↗</span></a></div></div><div class="wrap masthead"><a class="brand brand-header" href="index.html" aria-label="Grid do Autorama, página inicial"><img class="brand-banner" src="assets/banner-grid-do-autorama.svg" alt="Grid do Autorama — pistas, carrinhos e histórias"></a><button class="menu-toggle" aria-expanded="false" aria-controls="menu-principal">Menu</button><nav id="menu-principal" aria-label="Navegação principal"><ul>${nav.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></nav></div>`;
  const footer = document.querySelector("[data-site-footer]");
  if (footer) footer.innerHTML = `<div class="footer-main wrap"><div class="footer-about"><a class="brand brand-light" href="index.html"><img class="brand-logo" src="assets/logo-grid-do-autorama.svg" alt=""><span><strong>Grid do Autorama</strong><small>${slogan}</small></span></a><p>Um portal dedicado ao hobby do autorama: suas pistas, seus carrinhos, sua cultura e tudo o que envolve esse universo.</p><p><a href="mailto:${config.contactEmail || "adilsonvsantos@gmail.com"}">${config.contactEmail || "adilsonvsantos@gmail.com"}</a></p></div><div><h2>Explore</h2><ul>${nav.slice(1).map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}</ul></div><div><h2>O projeto</h2><ul>${footerPages.map(([label, href]) => `<li><a href="${href}">${label}</a></li>`).join("")}<li><a href="preferencias-de-cookies.html">Preferências de Cookies</a></li></ul></div></div><div class="footer-bottom"><div class="wrap"><span>© <span data-year></span> Grid do Autorama</span><span>Conteúdo editorial independente.</span></div></div>`;
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector(".menu-toggle");
  if (toggle) toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    document.querySelector("#menu-principal").classList.toggle("is-open", !open);
  });
  const email = document.querySelector("[data-contact-email]");
  if (email) { email.textContent = config.contactEmail || "adilsonvsantos@gmail.com"; if (config.contactEmail && !config.contactEmail.includes("[")) email.href = `mailto:${config.contactEmail}`; }
  const preferencesScript = document.createElement("script");
  preferencesScript.src = "js/cookie-preferences.js";
  document.body.append(preferencesScript);
  const validDomain = typeof config.domain === "string" && config.domain.trim() !== "" && !config.domain.includes("[");
  const servedOnPublicHost = ["http:", "https:"].includes(location.protocol) && !["localhost", "127.0.0.1", "::1"].includes(location.hostname);
  if (validDomain || servedOnPublicHost) {
    const base = validDomain ? config.domain.replace(/\/$/, "") : location.origin;
    const route = location.pathname.endsWith("/index.html") ? location.pathname.slice(0, -"index.html".length) : location.pathname;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `${base}${route}`;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = `${base}${route}`;
    const resolveAssetUrl = value => {
      try {
        const assetUrl = new URL(value, base);
        return `${base}${assetUrl.pathname}${assetUrl.search}${assetUrl.hash}`;
      } catch {
        return value;
      }
    };
    document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach(meta => {
      meta.content = resolveAssetUrl(meta.content);
    });
    document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
      try {
        const data = JSON.parse(script.textContent);
        if (typeof data.image === "string") data.image = resolveAssetUrl(data.image);
        if (Array.isArray(data.image)) data.image = data.image.map(resolveAssetUrl);
        script.textContent = JSON.stringify(data);
      } catch { /* Ignore unrelated invalid JSON-LD rather than blocking the page. */ }
    });
  }
})();

