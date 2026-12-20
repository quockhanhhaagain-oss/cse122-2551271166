(function () {
  "use strict";

  var form = document.getElementById("date-form");
  var dayInput = document.getElementById("input-day");
  var monthInput = document.getElementById("input-month");
  var yearInput = document.getElementById("input-year");

  var yearEl = document.getElementById("cal-year");
  var monthEl = document.getElementById("cal-month");
  var dayEl = document.getElementById("cal-day");
  var weekdayEl = document.getElementById("cal-weekday");
  var greetingEl = document.getElementById("greeting");
  var messageEl = document.getElementById("form-message");

  var WEEKDAYS = [
    "Chủ nhật",
    "Thứ hai",
    "Thứ ba",
    "Thứ tư",
    "Thứ năm",
    "Thứ sáu",
    "Thứ bảy"
  ];

  var pad = function (n) {
    return n < 10 ? "0" + n : String(n);
  };

  // Trả về lời chào theo giờ hiện tại của hệ thống
  function getGreeting(hour) {
    if (hour >= 5 && hour < 11) {
      return "Chào buổi sáng!";
    }
    if (hour >= 11 && hour < 13) {
      return "Chào buổi trưa!";
    }
    if (hour >= 13 && hour < 18) {
      return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
  }

  function showError(text) {
    messageEl.textContent = text;
    messageEl.hidden = false;
  }

  function clearError() {
    messageEl.textContent = "";
    messageEl.hidden = true;
  }

  // Kiểm tra ngày/tháng/năm có tồn tại trên lịch hay không
  function isValidDate(day, month, year) {
    if (year < 1 || year > 9999) {
      return false;
    }
    var date = new Date(year, month - 1, day);
    return (
      date.getFullYear() === year &&
      date.getMonth() === month - 1 &&
      date.getDate() === day
    );
  }

  function renderCalendar(day, month, year) {
    var date = new Date(year, month - 1, day);
    var hour = new Date().getHours();

    yearEl.textContent = String(year);
    monthEl.textContent = "Tháng " + month;
    dayEl.textContent = pad(day);
    weekdayEl.textContent = WEEKDAYS[date.getDay()];
    greetingEl.textContent = getGreeting(hour);
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearError();

    var day = Number(dayInput.value);
    var month = Number(monthInput.value);
    var year = Number(yearInput.value);

    if (!dayInput.value || !monthInput.value || !yearInput.value) {
      showError("Vui lòng nhập đầy đủ Ngày, Tháng và Năm.");
      return;
    }
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      showError("Ngày, tháng, năm phải là số nguyên.");
      return;
    }
    if (!isValidDate(day, month, year)) {
      showError("Ngày " + day + "/" + month + "/" + year + " không hợp lệ. Vui lòng kiểm tra lại.");
      return;
    }

    renderCalendar(day, month, year);
  }

  // Gọi hàm khi bấm nút "In lịch" bằng addEventListener
  form.addEventListener("submit", handleSubmit);
})();
