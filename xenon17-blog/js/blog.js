"use strict";

const formatDate = date => new Intl.DateTimeFormat("en-GB", {
  day: "2-digit", month: "short", year: "numeric", timeZone: "UTC"
}).format(new Date(date + "T00:00:00Z"));

const element = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const sortedPosts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

function renderJournal() {
  const list = document.getElementById("posts");
  if (!list) return;
  const filters = document.getElementById("filters");
  const search = document.getElementById("search");
  let active = null;
  const categories = [null, ...new Set(sortedPosts.map(post => post.category))];

  function render() {
    const term = search.value.trim().toLowerCase();
    const matching = sortedPosts.filter(post =>
      (!active || post.category === active) &&
      [post.title, post.summary, post.category].join(" ").toLowerCase().includes(term)
    );
    list.replaceChildren();
    if (!matching.length) list.append(element("p", "empty", "No matching entries."));
    for (const post of matching) {
      const link = element("a", "post-card");
      link.href = "post.html?id=" + encodeURIComponent(post.id);
      const content = element("div");
      content.append(
        element("div", "meta", formatDate(post.date) + " / " + post.category),
        element("h3", "", post.title),
        element("p", "", post.summary)
      );
      const arrow = element("span", "post-arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      link.append(content, arrow);
      list.append(link);
    }
    for (const button of filters.children) {
      button.setAttribute("aria-pressed", String(button.category === active));
    }
  }

  for (const category of categories) {
    const button = element("button", "filter", category || "All entries");
    button.type = "button";
    button.category = category;
    button.addEventListener("click", () => { active = category; render(); });
    filters.append(button);
  }
  search.addEventListener("input", render);
  document.getElementById("back-top")?.addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0 });
  });
  render();
}

function renderArticle() {
  const article = document.getElementById("article");
  if (!article) return;
  const id = new URLSearchParams(location.search).get("id");
  const post = sortedPosts.find(entry => entry.id === id);
  if (!post) {
    article.append(element("h1", "", "Entry not found"), element("p", "", "Return to the journal to choose another entry."));
    return;
  }
  document.title = post.title + " — Xenon-17";
  article.append(element("p", "meta", formatDate(post.date) + " / " + post.category),
    element("h1", "", post.title), element("p", "summary", post.summary));
  if (post.image) {
    const image = element("img", "post-image");
    image.src = post.image;
    image.alt = post.imageAlt || post.title;
    article.append(image);
  }
  const body = element("div", "article-body");
  for (const block of post.body) {
    if (block.type === "heading") body.append(element("h2", "", block.text));
    else if (block.type === "paragraph") body.append(element("p", "", block.text));
    else if (block.type === "image" && block.src) {
      const image = element("img", "post-image");
      image.src = block.src;
      image.alt = block.alt || "";
      body.append(image);
    }
  }
  article.append(body);
}

renderJournal();
renderArticle();
