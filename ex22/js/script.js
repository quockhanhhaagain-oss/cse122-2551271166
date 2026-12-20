(function () {
  "use strict";

  var body = document.body;
  var toggle = document.getElementById("theme-toggle");
  var statusEl = document.getElementById("theme-status");

  function updateThemeUI() {
    var isDark = body.classList.contains("toi");

    toggle.setAttribute("aria-checked", isDark ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"
    );
    toggle.title = isDark ? "Đang ở chế độ tối — bấm để chuyển sang sáng" : "Đang ở chế độ sáng — bấm để chuyển sang tối";

    statusEl.textContent = isDark
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  }

  // Thêm / bỏ class .toi trên <body> khi bấm nút gạt
  toggle.addEventListener("click", function () {
    body.classList.toggle("toi");
    updateThemeUI();
  });

  updateThemeUI();
})();
