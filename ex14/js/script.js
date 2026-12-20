(function () {
  "use strict";

  // Đánh dấu trang đã tải xong để CSS có thể dùng nếu cần
  document.documentElement.classList.add("js-ready");

  // Tải ảnh theo cơ chế lazy cho các ảnh nằm phía dưới màn hình đầu tiên
  var images = document.querySelectorAll(".wonder__img");
  images.forEach(function (img, index) {
    if (index >= 3) {
      img.setAttribute("loading", "lazy");
    }
    img.setAttribute("decoding", "async");
  });
})();
