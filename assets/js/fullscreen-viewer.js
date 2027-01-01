(function () {
  if (window.__fullscreen_viewer) return; // safe if the include is used twice
  window.__fullscreen_viewer = true;

  document.addEventListener('DOMContentLoaded', () => {
    getPics();
  });

  function getPics() {
    const imgs = document.querySelectorAll('.image-fullscreenable');
    const fullPage = document.querySelector('#fullpage');

    const imgIndices = new Map();
    let curIndex = 0;
    imgs.forEach((img) => {
        // console.log("img[" + curIndex + "]: " + img.src);
        imgIndices.set(img.src, curIndex);
        curIndex += 1;
    })
    const maxIndex = curIndex;
    // console.log("getPics num imgs: " + imgs.length + ", maxIndex: " + maxIndex);
    
    let bFullscreenMode = false;
    // const scrollThreshold = 198.0;
    // let accumulatedScroll = 0.0;
    // const maxScroll = maxIndex * scrollThreshold;
    fullPage.addEventListener('click', (event) => {toggleFullscreenMode(false);} );

    imgs.forEach(img => {
        img.addEventListener('click', function() {
            toggleFullscreenMode(true);
            fullPage.style.backgroundImage = 'url(' + img.src + ')';
            fullPage.style.display = 'block';
            curIndex = imgIndices.get(img.src);
            // console.log("OnImageClicked index: " + curIndex);
        });
    });

    function getImageAtIndex(index) {
        for (let [key, value] of imgIndices) {
            if (value == index)
                return key;
        }
        return undefined;
    }

    function toggleFullscreenMode(bEnableFullscreen){
      if (bEnableFullscreen){
        bFullscreenMode = true;
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('wheel', onWheelScrolled, {passive: false});
      }
      else {
        bFullscreenMode = false;
        curIndex = -1;
        fullPage.style.display='none';

        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('wheel', onWheelScrolled);
      }
    }

    function onKeyDown(event) {
      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          event.preventDefault();
          incrementFullscreenImage(true);
          break;
        case "ArrowUp":
        case "ArrowLeft":
          event.preventDefault();
          incrementFullscreenImage(false);
          break;
        case "Escape":
          toggleFullscreenMode(false);
          break;
      }
    }

    function onWheelScrolled(event) {
      if (event.ctrlKey) 
        return;
      event.preventDefault();
      
      const unit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;

      const bDownwards = delta > 0.0;
      incrementFullscreenImage(bDownwards);

      // If trackpad scrolling is unusable, try reviving this. 

      // if (Math.sign(delta) !== Math.sign(accumulatedScroll))
      //   accumulatedScroll = 0.0;
      // accumulatedScroll += delta;
      // accumulatedScroll = clamp(accumulatedScroll, -maxScroll, maxScroll);

      // console.log("onWheelScrolled delta: " + delta + ", accumulatedScroll: " + accumulatedScroll); // DEBUG

      // while (Math.abs(accumulatedScroll) >= scrollThreshold) {
      //   const bDownwards = accumulatedScroll > 0.0;
      //   incrementFullscreenImage(bDownwards);
      //   accumulatedScroll -= scrollThreshold * (bDownwards ? 1.0 : -1.0);
      // }
    }

    function incrementFullscreenImage(bDownwards) {
      let nextIndex = curIndex + (bDownwards ? 1 : -1);
      // console.log("incrementFullscreenImage - " + (bDownwards ? "down" : "up  ") + ". nextIndex: " + nextIndex);
      if (nextIndex >= 0 && nextIndex < maxIndex) {
          curIndex = nextIndex;
          // console.log("  Updating fullscreen image to [" + curIndex + "]: " + getImageAtIndex(curIndex))
          fullPage.style.backgroundImage = 'url(' + getImageAtIndex(curIndex) + ')';
      }
    }

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  }

  
})();