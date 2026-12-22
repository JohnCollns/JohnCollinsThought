
(function () {
  if (window.__tagListLoaded) return; // safe if the include is used twice
  window.__tagListLoaded = true;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.tag-list__controls').forEach(init);
  });

  async function init(root) {
    const controls = root;
    const postTags = window.pageTags || [];

    postTags.forEach((tag) => {
      const link = document.createElement('a');
      link.textContent = _.startCase(tag);
      link.className = 'btn btn-primary';   // see if this works. 
      const url = new URL('/JohnCollinsThought/tags/', window.location.origin);
      url.searchParams.set('preselection', tag);
      link.href = url.href;
      controls.appendChild(link);
    });

  };
})();