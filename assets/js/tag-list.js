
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
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-primary';
      button.textContent = _.startCase(tag);
      button.setAttribute('aria-pressed', 'false');

      button.addEventListener("click", function() {
        console.log("window.location: " + window.location);
        console.log("window.location.origin: " + window.location.origin);
        const url = new URL('/JohnCollinsThought/tags/', window.location.origin);
        url.searchParams.set('preselection', tag);
        window.location.href = url.href;
        // window.open(x + "/tags/?preselection=" + tag);   // something like this instead to open in new tab. 
      });
      controls.appendChild(button);
    });

  };
})();