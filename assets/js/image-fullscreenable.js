
(function () {
  if (window.__fullscreenableLoaded) return; // safe if the include is used twice
  window.__fullscreenableLoaded = true;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.image-fullscreenable').forEach(init);
  });

  async function init(root) {
    // const controls = root;
    // const postTags = window.pageTags || [];

    // postTags.forEach((tag) => {
    //   const link = document.createElement('a');
    //   link.textContent = _.startCase(tag);
    //   link.className = 'btn btn-primary';   // see if this works. 
    //   const url = new URL('/JohnCollinsThought/tags/', window.location.origin);
    //   url.searchParams.set('preselection', tag);
    //   link.href = url.href;
    //   controls.appendChild(link);
    // });
    
    return;

    var src = root.getAttribute('src');
    root.setAttribute('isFullscreen', false);
    console.log("Found src: " + src);

    root.addEventListener('click', () => {
      const bIsFullscreen = root.getAttribute('isFullscreen') === 'true';
      // const bNewIsFullscreen = !bIsFullscreen;
      // console.log("OnClick bIsFullscreen: " + bIsFullscreen + ", type: " + typeof(bIsFullscreen) + ", bNewIsFullscreen: " + bNewIsFullscreen);
      console.log("OnClick bIsFullscreen: " + bIsFullscreen);
      // root.className = bIsFullscreen ? 'image-fullscreenable' : 'image-fullscreened'
      // root.setAttribute('class', bIsFullscreen ? 'image-fullscreened' : 'image-fullscreenable');
      root.setAttribute('class', bIsFullscreen ? 'image-fullscreenable' : 'image-fullscreened');
    //   root.setAttribute('class', 'image-fullscreened');
      root.style.background = bIsFullscreen ? 'blue' : 'RGBA(0,0,0,.5) url('+src+') no-repeat center';
      root.setAttribute('isFullscreen', String(!bIsFullscreen));
      console.log("OnClick set IsFullscreen to: " + root.getAttribute('isFullscreen') + ", updated class to: " + root.className);
      // console.log("OnClick updated class to: " + root.className);

      // TODO: Set cursor to zoom-out / normal
    });

  };
})();