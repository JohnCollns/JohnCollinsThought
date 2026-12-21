const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

function formatDate(value) {
  const [y, m, d] = String(value).slice(0, 10).split('-').map(Number);
  if (!y || !m || !d)
    return String(value);
  return dateFormatter.format(new Date(Date.UTC(y, m - 1, d)));
}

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
  el.querySelectorAll('[data-date]').forEach(node => {
    const value = data[node.dataset.date];
    node.hidden = !value;
    if (value) {
      node.dateTime = value;
      node.textContent = formatDate(value);
    }
  });

  return el;
}

export function createArticleDisplayContainer() {
    const template = document.getElementById('article-display-container-template');
    return template.content.firstElementChild.cloneNode(true);
}