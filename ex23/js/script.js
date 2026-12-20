(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  // Trên thiết bị cảm ứng: chạm vào ảnh sẽ bật/tắt trạng thái phóng to như hover
  var supportsHover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  var items = document.querySelectorAll(".gallery__item");

  if (!supportsHover) {
    items.forEach(function (item) {
      item.addEventListener("click", function () {
        var wasActive = item.classList.contains("is-active");
        items.forEach(function (other) {
          other.classList.remove("is-active");
        });
        if (!wasActive) {
          item.classList.add("is-active");
        }
      });
    });
  }
})();
