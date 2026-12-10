"use strict";

const siteTitle = "Crochet Idées et Designs";
const main = document.querySelector("#main");
const dateFormat = new Intl.DateTimeFormat("fr-FR", {dateStyle: "long", timeZone: "UTC"});
const allProjects = "Tout voir";
const categories = [allProjects, "Accessoires", "Motifs", "Décoration"];
const pages = {
  about: {
    title: "À propos",
    content: "<p>Crochet Idées et Designs réunit des projets faits main pour essayer un nouveau point, composer une palette ou donner une seconde vie à ses restes de fil.</p><p>Chaque guide part d’une idée illustrée et détaille les choix de fil, les gestes à tester et les finitions qui changent le résultat.</p>"
  },
  privacy: {
    title: "Confidentialité",
    content: "<p>Les filtres du site fonctionnent dans votre navigateur. Le site fait appel à Google Fonts pour afficher ses polices de caractères.</p><p>Lorsque vous nous écrivez, votre adresse et le contenu du message sont transmis par votre messagerie. Selon l’hébergeur, la consultation du site peut aussi être enregistrée dans des journaux techniques.</p>"
  },
  terms: {
    title: "Conditions d’utilisation",
    content: "<p>Les projets sont proposés pour la pratique personnelle du crochet. Les photos illustrent des idées de réalisation. La taille et le rendu dépendent du fil, de la tension et de la finition.</p>"
  },
  contact: {
    title: "Contact",
    content: '<p>Une question sur un point ou une idée de projet à partager ?</p><p><a href="mailto:contact@carolynadamsulo-creator.github.io">Écrire à Crochet Idées et Designs</a></p>'
  }
};

let activeCategory = allProjects;
let currentView = "";

function publishedDate(post) {
  return `<time datetime="${post.isoDate}">${dateFormat.format(new Date(post.isoDate))}</time>`;
}

function card(post) {
  return `
    <article class="card" data-category="${post.category}">
      <a class="card-link" href="#${post.id}">
        <div class="card-image"><img src="${post.image}" alt="" loading="lazy" decoding="async"></div>
        <p class="eyebrow">${post.category} · ${post.level}</p>
        <div class="card-heading"><h3>${post.title}</h3><span class="card-arrow" aria-hidden="true">↗</span></div>
      </a>
      <div class="card-excerpt">${post.excerpt}</div>
      ${publishedDate(post)}
    </article>
  `;
}

function showHome() {
  const featured = posts[0];
  main.innerHTML = `
    <section class="wrap hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <p class="eyebrow">Le journal du crochet</p>
        <h1 id="home-title">Crochet <em>Idées et<br> Designs</em></h1>
        <p class="hero-description">Un sac filet couleur corail, des fleurs qui durent et des petits projets pour le plaisir de crocheter.</p>
        <a class="button-link" href="#patterns">Trouver mon prochain projet <span aria-hidden="true">↓</span></a>
      </div>
      <figure class="hero-visual">
        <img src="${featured.image}" alt="${featured.alt}" fetchpriority="high">
        <figcaption>
          <a class="feature-link" href="#${featured.id}">
            <span><span class="eyebrow">Projet à la une</span><strong>${featured.title}</strong></span>
            <span class="feature-arrow" aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </figure>
    </section>
    <section class="wrap collection" aria-labelledby="patterns">
      <div class="collection-header">
        <h2 class="collection-title" id="patterns" tabindex="-1">À vos crochets</h2>
        <div class="filters" role="group" aria-label="Filtrer les projets">
          ${categories.map(category => `<button type="button" data-filter="${category}" aria-pressed="false">${category}</button>`).join("")}
        </div>
      </div>
      <div class="grid">${posts.map(card).join("")}</div>
    </section>
    <section class="wrap inspiration" aria-labelledby="inspiration-title">
      <div class="inspiration-copy">
        <h2 id="inspiration-title">Du fil et des couleurs</h2>
        <p>Associez du lilas et du rouge pour une trousse rayée, ou posez vos pelotes côte à côte avant de choisir votre palette.</p>
      </div>
      <figure>
        <img src="./assets/trousse-rayee-au-crochet.png" alt="Trousse au crochet à rayures lilas et rouges avec une fermeture claire" loading="lazy" decoding="async">
        <figcaption>Rayures lilas et rouge</figcaption>
      </figure>
      <figure>
        <img src="./assets/atelier-crochet.png" alt="Pelotes de coton, crochet en bois et échantillon sur du lin" loading="lazy" decoding="async">
        <figcaption>Palette d’atelier</figcaption>
      </figure>
    </section>
  `;
  main.querySelector(".filters").addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (button) {
      activeCategory = button.dataset.filter;
      updateFilter();
    }
  });
  updateFilter();
}

function updateFilter() {
  for (const button of main.querySelectorAll("[data-filter]")) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === activeCategory));
  }
  for (const item of main.querySelectorAll("[data-category]")) {
    item.hidden = activeCategory !== allProjects && item.dataset.category !== activeCategory;
  }
}

function showReadingPage(post, page) {
  const title = post?.title ?? page?.title ?? "Page introuvable";
  const details = post ? `
    <p class="eyebrow">${post.category} · ${post.level}</p>
    <h1 class="article-title">${title}</h1>
    ${publishedDate(post)}
  ` : `<h1 class="article-title">${title}</h1>`;
  const image = post
    ? `<img class="article-image${post === posts[0] ? ' article-image--tote' : ''}" src="${post.image}" alt="${post.alt}">`
    : "";
  const content = post?.content ?? page?.content ?? "<p>Parcourez la collection pour retrouver votre projet.</p>";
  main.innerHTML = `
    <article class="wrap reading">
      <a class="back-link" href="#patterns"><span aria-hidden="true">←</span> Revenir aux projets</a>
      <header class="article-header">${details}</header>
      ${image}
      <div class="article-body">${content}</div>
    </article>
  `;
  document.title = `${title} | ${siteTitle}`;
}

function renderRoute(moveFocus = false) {
  const route = location.hash.slice(1);
  const home = route === "" || route === "home" || route === "patterns" || route === "main";
  const page = Object.hasOwn(pages, route) ? pages[route] : null;
  const post = posts.find(item => item.id === route || item.legacyIds.includes(route));

  for (const link of document.querySelectorAll("[data-nav]")) {
    if (link.dataset.nav === route || (link.dataset.nav === "patterns" && post)) {
      link.setAttribute("aria-current", route === "patterns" || post ? "location" : "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  if (home) {
    if (currentView !== "home") showHome();
    currentView = "home";
    document.title = siteTitle;
  } else {
    currentView = route;
    showReadingPage(post, page);
  }

  if (route === "patterns") {
    const heading = document.getElementById("patterns");
    if (moveFocus) heading.focus({preventScroll: true});
    heading.scrollIntoView();
  } else if (route === "main") {
    main.focus();
  } else if (moveFocus) {
    main.focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: "instant"});
  }
}

document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener("hashchange", () => renderRoute(true));
renderRoute();
