// Source - https://stackoverflow.com/a/67816263
// Posted by A Haworth
// Retrieved 2026-12-24, License - CC BY-SA 4.0

(function () {
  if (window.__fullscreen_viewer) return; // safe if the include is used twice
  window.__fullscreen_viewer = true;

  document.addEventListener('DOMContentLoaded', () => {
    console.log("fs-viewer DOMContentLoaded");
    getPics();
  });

  function getPics() { //just for this demo
  //const imgs = document.querySelectorAll('.gallery img');
  const imgs = document.querySelectorAll('.image-fullscreenable');
  const fullPage = document.querySelector('#fullpage');

  // console.log("getPics num imgs: " + img.length + ", found fullpage: " + (fullPage == null));
  console.log("getPics num imgs: " + imgs.length);

  imgs.forEach(img => {
    img.addEventListener('click', function() {
      fullPage.style.backgroundImage = 'url(' + img.src + ')';
      fullPage.style.display = 'block';
    });
  });
  }
})();