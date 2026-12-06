export function createArticleDisplay(data) {
  const template = document.getElementById('article-display-template');
  const el = template.content.firstElementChild.cloneNode(true);

  el.querySelectorAll('[data-text]').forEach(node => {
    node.textContent = data[node.dataset.text] ?? '';   // textContent avoids XSS
  });
  el.querySelectorAll('[data-src]').forEach(node => {
    node.src = data[node.dataset.src] ?? '';
  });
  el.querySelectorAll('[data-href]').forEach(node => {
    node.href = data[node.dataset.href] ?? '#';
  });

  return el;
}

export function createArticleDisplayContainer() {
    const template = document.getElementById('article-display-container-template');
    return template.content.firstElementChild.cloneNode(true);
}