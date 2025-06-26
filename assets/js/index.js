// Semantic Pullquotes
document.addEventListener("DOMContentLoaded", function (event) {
  function pullQuote(el) {
    var parentParagraph = el.parentNode;
    parentParagraph.style.position = "relative";
    var clone = el.cloneNode(true);
    clone.setAttribute("class", "semantic-pull-quote--pulled");
    // Hey y’all, watch this!
    parentParagraph.parentNode.parentNode.insertBefore(
      clone,
      parentParagraph.parentNode,
    );

    if (!clone.getAttribute("data-content")) {
      clone.setAttribute("data-content", clone.innerHTML);
      clone.innerHTML = null;
    }
  }

  var pullQuotes = document.getElementsByClassName("semantic-pull-quote");

  for (var i = 0; i < pullQuotes.length; i++) {
    pullQuote(pullQuotes[i]);
  }
  
  let menuLink = document.querySelector('a[href*="/menu/"]');
  console.log(menuLink);
  menuLink.addEventListener("click", (e) => {
    // let target = e.target.closest("a");
    // if (target) {
    // if (target.getAttribute("href").startsWith("/menu/")) {
    e.preventDefault(); // tell the browser not to respond to the link click
    // then maybe do something elsei
    document.querySelector(".page-menu").classList.toggle("hidden");
    document.querySelector(".page-menu").hidden = false;
    document.body.classList.toggle("menu-active");
    // }
    // }
  });

   // Intercept menu click if JS is enabled, and render menu in place rather than going to /menu
  let menuCloseLink = document.querySelector("#inline-menu-close-button");
  console.log(menuCloseLink);
  menuCloseLink.addEventListener("click", (e) => {
    // let target = e.target.closest("a");
    // if (target) {
    // if (target.getAttribute("href").startsWith("/menu/")) {
    e.preventDefault(); // tell the browser not to respond to the link click
    // then maybe do something else
    document.querySelector(".page-menu").classList.toggle("hidden");
    document.querySelector(".page-menu").hidden = true;
    document.body.classList.toggle("menu-active");
    // }
    // }
  });

const images = document.querySelectorAll('.post__content img, .page__content img');

  images.forEach(img => {
    if (img.naturalWidth < 400 && img.naturalHeight < 400) {
      img.classList.add("thumb--jsthumb");
    }
  });
  
});

