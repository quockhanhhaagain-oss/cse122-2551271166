(function () {
  "use strict";

  var clockEl = document.getElementById("clock");
  var greetingEl = document.getElementById("greeting");
  var IMAGE_PATH = "images/";

  // Đổi một số (0-99) thành 2 ảnh: hàng chục + hàng đơn vị
  function createDigitPair(value) {
    var pair = [];
    var tens = Math.floor(value / 10);
    var ones = value % 10;
    pair.push(createDigitImage(tens));
    pair.push(createDigitImage(ones));
    return pair;
  }

  function createDigitImage(digit) {
    var img = document.createElement("img");
    img.src = IMAGE_PATH + "0" + digit + ".gif";
    img.alt = "";
    img.className = "clock__digit";
    img.width = 16;
    img.height = 21;
    return img;
  }

  function createColon() {
    var img = document.createElement("img");
    img.src = IMAGE_PATH + "haicham.gif";
    img.alt = "";
    img.className = "clock__colon";
    img.width = 16;
    img.height = 21;
    return img;
  }

  // Trả về lời chào theo giờ hệ thống
  function getGreeting(hour) {
    if (hour >= 5 && hour < 11) {
      return "Chào buổi sáng";
    }
    if (hour >= 11 && hour < 13) {
      return "Chào buổi trưa";
    }
    if (hour >= 13 && hour < 18) {
      return "Chào buổi chiều";
    }
    return "Chào buổi tối";
  }

  function pad(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function renderClock() {
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();

    var fragment = document.createDocumentFragment();
    createDigitPair(hours).forEach(function (img) { fragment.appendChild(img); });
    fragment.appendChild(createColon());
    createDigitPair(minutes).forEach(function (img) { fragment.appendChild(img); });
    fragment.appendChild(createColon());
    createDigitPair(seconds).forEach(function (img) { fragment.appendChild(img); });

    clockEl.replaceChildren(fragment);
    clockEl.setAttribute(
      "aria-label",
      "Đồng hồ " + pad(hours) + " giờ " + pad(minutes) + " phút " + pad(seconds) + " giây"
    );
    greetingEl.textContent = getGreeting(hours);
  }

  // Cập nhật mỗi giây
  renderClock();
  setInterval(renderClock, 1000);

  // Khi quay lại tab, cập nhật ngay để không bị trễ
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      renderClock();
    }
  });
})();
