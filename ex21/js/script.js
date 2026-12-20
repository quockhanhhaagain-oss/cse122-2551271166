(function () {
  "use strict";

  var links = Array.prototype.slice.call(document.querySelectorAll(".side-menu__link"));
  var mainContent = document.getElementById("bai-tap");

  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      links.forEach(function (item) {
        item.classList.remove("is-active");
        item.removeAttribute("aria-current");
      });

      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");

      if (mainContent) {
        mainContent.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
