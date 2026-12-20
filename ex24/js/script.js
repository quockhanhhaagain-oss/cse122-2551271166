(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  var statusEl = document.getElementById("plans-status");
  var buttons = document.querySelectorAll(".plan__button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var plan = button.dataset.plan;
      var action = button.textContent.trim();
      statusEl.textContent = "Bạn đã chọn gói " + plan + " (" + action + ").";
      statusEl.hidden = false;
    });
  });
})();
