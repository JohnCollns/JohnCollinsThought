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

    const tagCounts = new Map();
    for (const tag of posts.flatMap(p => p.tags || [])) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }

    const sortedTags = [...tagCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    const tagButtonMap = new Map();

    sortedTags.forEach(([tag, count]) => {
      const button = document.createElement('button');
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
      // console.log("calculateViableTags start. selected size: " + selected.size);
      // All tags which are not in selected.
      const unusedTagsSet = new Set();
      sortedTags.forEach( function(tagCountPair)  // there must be a way to one-line this whole loop. 
      {
        if (!selected.has(tagCountPair[0]))
        {
          // console.log("adding " + tagCountPair[0] + " to unusedTagsSet");
          unusedTagsSet.add(tagCountPair[0]);
        }
      });

      // Test unused tags. 
      const testSelection = new Set(selected);
      for (const tagPair of unusedTagsSet.entries()) {
        // I have no idea why this is necessary. Above I add a single string tag to the set, 
        // then when I get it out here it is a pair of itself twice. Cursed!
        const tag = tagPair[0]; 
        testSelection.add(tag);
        const potentialMatches = posts.filter(p =>
          [...testSelection].every(t => (p.tags || []).includes(t)) // AND logic
        );

        const bViable = potentialMatches.length > 0;
        // Update the colour of this tag's button. 
        tagButtonMap.get(tag).className = bViable ? 'btn btn-primary' : 'btn btn-secondary';
        //console.log(tag + " is viable with current selection: " + String(bViable));

        testSelection.delete(tag);
      }
    }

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