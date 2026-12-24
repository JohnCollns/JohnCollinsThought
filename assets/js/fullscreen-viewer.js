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
    window.addEventListener("scroll", onScroll);
    window.addEventListener("scrollend", onScrollEnd);
    fullPage.addEventListener('click', onFullscreenClicked);

    imgs.forEach(img => {
        img.addEventListener('click', function() {
            fullPage.style.backgroundImage = 'url(' + img.src + ')';
            fullPage.style.display = 'block';
            curIndex = imgIndices.get(img.src);
            console.log("OnImageClicked index: " + curIndex);
        });
    });

    function onScroll() {
        const bDownwardScroll = isDownwardScroll();
        prevScrollY = window.scrollY;
        // console.log("OnPageScrolled - " + (bDownwardScroll ? "down" : "up  ") + " - " + window.scrollY);
        // console.log("OnPageScrolled event.deltaY: " + event.deltaY + ", event.wheelDelta: " + event.wheelDelta);   // doesn't work :( 
        if (bScrollInputReady)
        {
            // console.log("OnPageScrolled - actioning");
            if (curIndex != -1) {
                let nextIndex = curIndex + (bDownwardScroll ? 1 : -1);
                console.log("OnPageScrolled - " + (bDownwardScroll ? "down" : "up  ") + ". nextIndex: " + nextIndex);
                if (nextIndex >= 0 && nextIndex < maxIndex) {
                    curIndex = nextIndex;
                    console.log("Updating fullscreen image to [" + curIndex + "]: " + getImageAtIndex(curIndex))
                    fullPage.style.backgroundImage = 'url(' + getImageAtIndex(curIndex) + ')';
                    // const newImg = imgIndices
                    // fullPage.style.backgroundImage = 'url(' + newImg.src + ')';
                }
            }
            bScrollInputReady = false;
        }
    }

    function onScrollEnd() {
      console.log("onScrollEnd");
      bScrollInputReady = true;
    }

    function isDownwardScroll() {
      return window.scrollY > prevScrollY;
    }

    function onFullscreenClicked() {
      console.log("OnFullscreenClicked");
      curIndex = -1;
      fullPage.style.display='none';
    }

    function getImageAtIndex(index) {
        for (let [key, value] of imgIndices) {
            if (value == index)
                return key;
        }
        return undefined;
    }
  }

  
})();