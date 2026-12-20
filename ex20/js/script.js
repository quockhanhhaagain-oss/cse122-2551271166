(function () {
  "use strict";

  var stage = document.getElementById("photo-stage");
  var statusEl = document.getElementById("effect-status");
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".effect-btn"));

  function applyEffect(button) {
    var effect = button.dataset.effect;
    var label = button.textContent.trim();

    // Cập nhật trạng thái nút đang chọn
    buttons.forEach(function (btn) {
      btn.classList.toggle("is-active", btn === button);
      btn.setAttribute("aria-pressed", btn === button ? "true" : "false");
    });

    // Gỡ toàn bộ lớp effect-* trước khi thêm lớp mới
    Array.prototype.slice.call(stage.classList).forEach(function (className) {
      if (className.indexOf("effect-") === 0) {
        stage.classList.remove(className);
      }
    });

    stage.classList.add("effect-" + effect);
    stage.dataset.effect = effect;
    statusEl.textContent = "Hiệu ứng đang chọn: " + label;
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyEffect(button);
    });
  });
})();
