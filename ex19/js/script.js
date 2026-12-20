(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  // Ảnh đồi cát tải bất đồng bộ để không chặn hiển thị chữ
  var image = document.querySelector(".place__image");
  if (image) {
    image.setAttribute("decoding", "async");
  }
})();
