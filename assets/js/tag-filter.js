// import { startCase } from 'lodash';
(function () {
  if (window.__tagFilterLoaded) return; // safe if the include is used twice
  window.__tagFilterLoaded = true;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tag-filter').forEach(init);
  });

  async function init(root) {
    const posts = await (await fetch(root.dataset.index)).json();
    const controls = root.querySelector('.tag-filter__controls');
    const results = root.querySelector('.tag-filter__results');
    const selected = new Set();

    const allTags = [...new Set(posts.flatMap(p => p.tags || []))].sort();

    // allTags.forEach(tag => {
    //   const label = document.createElement('label');
    //   const box = document.createElement('input');
    //   box.type = 'checkbox';
    //   box.addEventListener('change', () => {
    //     box.checked ? selected.add(tag) : selected.delete(tag);
    //     render();
    //   });
    //   label.append(box, ' ' + tag + ' pen ');
    //   controls.appendChild(label);
    // });

    allTags.forEach(tag => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-primary';
      button.textContent = _.startCase(tag);
      button.setAttribute('aria-pressed', 'false');
      button.activatable = true;

      button.addEventListener('click', () => {
        const isSelected = !selected.has(tag);
        if (isSelected) {
          selected.add(tag);
        } else {
          selected.delete(tag);
        }
        button.setAttribute('aria-pressed', String(isSelected));

        button.checked = isSelected;
        button.setAttribute('checked', String(isSelected));
        // button.className = isSelected ? 'btn btn-outline-primary' : 'btn btn-primary';
        render();
      });

      controls.appendChild(button);
    });

    function render() {
      const matches = posts.filter(p =>
        [...selected].every(t => (p.tags || []).includes(t)) // AND logic
      );
      results.replaceChildren(...matches.map(p => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = p.url;
        a.textContent = p.title;
        li.append(a, ` (${p.date})`);
        return li;
      }));
    }

    render();
  }
})();