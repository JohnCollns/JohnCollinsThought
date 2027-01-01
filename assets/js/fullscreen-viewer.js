// Source - https://stackoverflow.com/a/67816263
// Posted by A Haworth
// Retrieved 2026-12-24, License - CC BY-SA 4.0

(function () {
  if (window.__fullscreen_viewer) return; // safe if the include is used twice
  window.__fullscreen_viewer = true;

  // var bScrollInputReady = true;

  document.addEventListener('DOMContentLoaded', () => {
    console.log("fs-viewer DOMContentLoaded");
    getPics();
    // window.addEventListener("scroll", onScroll);
    // window.addEventListener("scrollend", onScrollEnd);
  });

  function getPics() {
    const imgs = document.querySelectorAll('.image-fullscreenable');
    const fullPage = document.querySelector('#fullpage');

    // console.log("getPics num imgs: " + imgs.length);
    const imgIndices = new Map();
    let curIndex = 0;
    imgs.forEach((img) => {
        console.log("img[" + curIndex + "]: " + img.src);
        imgIndices.set(img.src, curIndex);
        curIndex += 1;
    })
    const maxIndex = curIndex;
    console.log("getPics num imgs: " + imgs.length + ", maxIndex: " + maxIndex);
    
    let bScrollInputReady = true;
    let prevScrollY = -1.0;
    let bFullscreenMode = false;
    const scrollThreshold = 198.0;
    let accumulatedScroll = 0.0;
    // window.addEventListener("scroll", onScroll);
    // window.addEventListener("scrollend", onScrollEnd);
    const maxScroll = maxIndex * scrollThreshold;
    fullPage.addEventListener('click', onFullscreenClicked);

    imgs.forEach(img => {
        img.addEventListener('click', function() {
            toggleFullscreenMode(true);
            fullPage.style.backgroundImage = 'url(' + img.src + ')';
            fullPage.style.display = 'block';
            curIndex = imgIndices.get(img.src);
            console.log("OnImageClicked index: " + curIndex);
        });
    });

    // function onScroll() {
    //     const bDownwardScroll = isDownwardScroll();
    //     prevScrollY = window.scrollY;
    //     console.log("OnPageScrolled - " + (bDownwardScroll ? "down" : "up  ") + " - " + window.scrollY);
    //     // console.log("OnPageScrolled event.deltaY: " + event.deltaY + ", event.wheelDelta: " + event.wheelDelta);   // doesn't work :( 
    //     if (bScrollInputReady)
    //     {
    //         // console.log("OnPageScrolled - actioning");
    //         if (curIndex != -1) {
    //             let nextIndex = curIndex + (bDownwardScroll ? 1 : -1);
    //             console.log("OnPageScrolled - " + (bDownwardScroll ? "down" : "up  ") + ". nextIndex: " + nextIndex);
    //             if (nextIndex >= 0 && nextIndex < maxIndex) {
    //                 curIndex = nextIndex;
    //                 console.log("Updating fullscreen image to [" + curIndex + "]: " + getImageAtIndex(curIndex))
    //                 fullPage.style.backgroundImage = 'url(' + getImageAtIndex(curIndex) + ')';
    //                 // const newImg = imgIndices
    //                 // fullPage.style.backgroundImage = 'url(' + newImg.src + ')';
    //             }
    //         }
    //         bScrollInputReady = false;
    //     }
    // }

    // function onScrollEnd() {
    //   console.log("onScrollEnd");
    //   bScrollInputReady = true;
    // }

    // function isDownwardScroll() {
    //   return window.scrollY > prevScrollY;
    // }

    function onFullscreenClicked() {
      console.log("OnFullscreenClicked");
      curIndex = -1;
      fullPage.style.display='none';
      toggleFullscreenMode(false);
    }

    function getImageAtIndex(index) {
        for (let [key, value] of imgIndices) {
            if (value == index)
                return key;
        }
        return undefined;
    }

    function toggleFullscreenMode(bEnableFullscreen){
      console.log("toggleFullscreenMode: " + bEnableFullscreen);  // DEBUG DELETE
      if (bEnableFullscreen){
        bFullscreenMode = true;
        // TODO: Bind mousewheel and arrow key events. 
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('wheel', onWheelScrolled, {passive: false});
        // TODO: Disable page scrolling
      }
      else {
        bFullscreenMode = false;
        // TODO: Unbind mousewheel and arrow key events. 
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('wheel', onWheelScrolled);
        // TODO: Enable page scrolling 
      }
    }

    function onKeyDown(event) {
      console.log("OnKeyDown: " + event.key); // DEBUG DELETE
      switch (event.key) {
        // is this how you right this in js?
        case "ArrowDown":
        case "ArrowRight":
          event.preventDefault();
          onArrowKeyDown(true);
          break;
        case "ArrowUp":
        case "ArrowLeft":
          event.preventDefault();
          onArrowKeyDown(false);
          break;
      }
    }

    // this function may be totally redundant, could replace with `incrementFullscreenImage(bDownwards);`
    function onArrowKeyDown(bDownwards) {
      console.log("onArrowKeyDown bDownwards: " + bDownwards); // DEBUG DELETE
      incrementFullscreenImage(bDownwards);
    }

    function onWheelScrolled(event) {
      if (event.ctrlKey) 
        return;
      event.preventDefault();
      
      const unit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;

      if (Math.sign(delta) !== Math.sign(accumulatedScroll))
        accumulatedScroll = 0.0;
      accumulatedScroll += delta;
      accumulatedScroll = clamp(accumulatedScroll, -maxScroll, maxScroll);

      console.log("onWheelScrolled delta: " + delta + ", accumulatedScroll: " + accumulatedScroll); // DEBUG

      while (Math.abs(accumulatedScroll) >= scrollThreshold) {
        const bDownwards = accumulatedScroll > 0.0;
        incrementFullscreenImage(bDownwards);
        accumulatedScroll -= scrollThreshold * (bDownwards ? 1.0 : -1.0);
      }
    }

    function incrementFullscreenImage(bDownwards) {
      let nextIndex = curIndex + (bDownwards ? 1 : -1);
      console.log("incrementFullscreenImage - " + (bDownwards ? "down" : "up  ") + ". nextIndex: " + nextIndex);
      if (nextIndex >= 0 && nextIndex < maxIndex) {
          curIndex = nextIndex;
          console.log("  Updating fullscreen image to [" + curIndex + "]: " + getImageAtIndex(curIndex))
          fullPage.style.backgroundImage = 'url(' + getImageAtIndex(curIndex) + ')';
      }
    }

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  }

  
})();