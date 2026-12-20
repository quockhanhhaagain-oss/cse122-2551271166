(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  // Ảnh hoa điên điển và biểu tượng danh sách tải bất đồng bộ, không chặn nội dung
  var images = document.querySelectorAll(".post img");
  images.forEach(function (img) {
    img.setAttribute("decoding", "async");
  });
})();
