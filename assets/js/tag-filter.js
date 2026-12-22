import { createArticleDisplay, createArticleDisplayContainer } from '../../assets/js/article-display.js';
// import { createArticleDisplay, createArticleDisplayContainer } from {{ '/assets/js/article-display.js' | relative_url }};

(function () {
  if (window.__tagFilterLoaded) return; // safe if the include is used twice
  window.__tagFilterLoaded = true;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tag-filter').forEach(init);
  });

  async function init(root) {
    const posts = await (await fetch(root.dataset.index)).json();
    const controls = root.querySelector('.tag-filter__controls');
    const count = root.querySelector('.tag-filter__count');
    const results = root.querySelector('.tag-filter__results');
    const selected = new Set();
    
    const params = new URLSearchParams(window.location.search);
    const preselectedTag = params.get('preselection');
    if (preselectedTag)
      selected.add(preselectedTag);

    // DEBUG
    console.log("Params: " + params);
    console.log("Preselection: " + preselectedTag);
  
    // TODO: Make the button have the highlight circle active when preselected
    // TODO: When a preselection is active, grey out unviable tags
    
    const tagCounts = new Map();
    for (const tag of posts.flatMap(p => p.tags || [])) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }

    const sortedTags = [...tagCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    const tagButtonMap = new Map();

    sortedTags.forEach(([tag, count]) => {
      const button = document.createElement('button');
      // const isPreselected = preselectedTag == tag;
      button.type = 'button';
      button.className = 'btn btn-primary';
      button.textContent = count + " " + _.startCase(tag);  // eg "2 Australia" - Not amazing formatting, may want to rethink later. 
      button.setAttribute('aria-pressed', 'false');
      button.activatable = true;
      tagButtonMap.set(tag, button);

      button.addEventListener('click', () => {
        const isSelected = !selected.has(tag);
        if (isSelected) {
          selected.add(tag);
        } else {
          selected.delete(tag);
        }
        button.setAttribute('aria-pressed', String(isSelected));

        // button.checked = isSelected;
        // button.setAttribute('checked', String(isSelected));
        // button.check
        // button.className = isSelected ? 'btn btn-outline-primary' : 'btn btn-primary';
        calculateViableTags();
        render();
      });

      controls.appendChild(button);
    });


    // Determine which tags, which if selected, would result in 0 matches, and grey them out. 
    function calculateViableTags() {
      const testSelection = new Set(selected);
      sortedTags.forEach( function(tagCountPair) {
        const tag = tagCountPair[0]; 
        testSelection.add(tag);
        const potentialMatches = posts.filter(p =>
          [...testSelection].every(t => (p.tags || []).includes(t)) // AND logic
        );
        
        const bViable = potentialMatches.length > 0;
        // Update the colour of this tag's button. 
        tagButtonMap.get(tag).className = bViable ? 'btn btn-primary' : 'btn btn-secondary';
        // console.log(" " + tag + " is viable with current selection: " + String(bViable));

        if (!selected.has(tag))
          testSelection.delete(tag);
      });

      // TODO: Sort tags such that greyed out options sit at the right hand side. Can order tags by num associated articles. 
    }

    function render() {
      const matches = posts.filter(p =>
        [...selected].every(t => (p.tags || []).includes(t)) // AND logic
      );
      matches.sort((a, b) => b.date.localeCompare(a.date));

      count.textContent = "Number of articles matching query: " + matches.length;

      const container = createArticleDisplayContainer();
      container.append(...matches.map(p => createArticleDisplay({
        title: p.title,
        description: p.description,
        thumbnail: p.thumbnail,
        url: p.url,
        date: p.date
      })));

      results.replaceChildren(container);

      // console.log("Article[1]: " + typeof(matches[1]) + " - " + matches[1].title + " - " + matches[1].description + " - " + matches[1].thumbnail + " - " + matches[1].url + " - " + matches[1].date + " - " + matches[1].tags);

      // Old, list elements version. 
      // results.replaceChildren(...matches.map(p => {
      //   const li = document.createElement('li');
      //   const a = document.createElement('a');
      //   a.href = p.url;
      //   a.textContent = p.title;
      //   li.append(a, ` (${p.date})`);
      //   return li;
      // }));
    }

    render();
  }
})();