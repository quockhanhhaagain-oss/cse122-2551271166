(function () {
  "use strict";

  var form = document.getElementById("register-form");
  var successEl = document.getElementById("form-success");
  var touched = {};

  var fields = {
    fullname: {
      input: document.getElementById("fullname"),
      message: document.getElementById("fullname-message"),
      validate: validateFullname
    },
    email: {
      input: document.getElementById("email"),
      message: document.getElementById("email-message"),
      validate: validateEmail
    },
    password: {
      input: document.getElementById("password"),
      message: document.getElementById("password-message"),
      validate: validatePassword
    },
    confirm: {
      input: document.getElementById("confirm"),
      message: document.getElementById("confirm-message"),
      validate: validateConfirm
    }
  };

  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateFullname(value) {
    if (value.trim() === "") {
      return { valid: false, message: "Vui lòng nhập họ và tên" };
    }
    return { valid: true, message: "Hợp lệ" };
  }

  function validateEmail(value) {
    var email = value.trim();
    if (email === "") {
      return { valid: false, message: "Vui lòng nhập email" };
    }
    if (email.indexOf("@") === -1) {
      return { valid: false, message: "Email không hợp lệ (thiếu ký tự @)" };
    }
    var parts = email.split("@");
    if (parts.length !== 2 || parts[0] === "") {
      return { valid: false, message: "Email không hợp lệ" };
    }
    if (parts[1] === "") {
      return { valid: false, message: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (parts[1].indexOf(".") === -1) {
      return { valid: false, message: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!EMAIL_PATTERN.test(email)) {
      return { valid: false, message: "Email không hợp lệ" };
    }
    return { valid: true, message: "Hợp lệ" };
  }

  function validatePassword(value) {
    if (value === "") {
      return { valid: false, message: "Vui lòng nhập mật khẩu" };
    }
    if (value.length < 6) {
      return { valid: false, message: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { valid: true, message: "Hợp lệ" };
  }

  function validateConfirm(value) {
    if (value === "") {
      return { valid: false, message: "Vui lòng xác nhận mật khẩu" };
    }
    if (value !== fields.password.input.value) {
      return { valid: false, message: "Mật khẩu xác nhận không khớp" };
    }
    return { valid: true, message: "Hợp lệ" };
  }

  function renderField(name, result) {
    var field = fields[name];
    var wrapper = field.input.closest(".field");

    wrapper.classList.toggle("is-valid", result.valid);
    wrapper.classList.toggle("is-invalid", !result.valid);
    field.input.setAttribute("aria-invalid", result.valid ? "false" : "true");

    field.message.textContent = (result.valid ? "✓ " : "✗ ") + result.message;
    field.message.classList.toggle("is-valid", result.valid);
    field.message.classList.toggle("is-invalid", !result.valid);
    return result.valid;
  }

  function validateField(name) {
    var field = fields[name];
    var result = field.validate(field.input.value);
    renderField(name, result);
    return result.valid;
  }

  function resetField(name) {
    var field = fields[name];
    var wrapper = field.input.closest(".field");
    wrapper.classList.remove("is-valid", "is-invalid");
    field.input.removeAttribute("aria-invalid");
    field.message.textContent = "";
    field.message.classList.remove("is-valid", "is-invalid");
  }

  function hideSuccess() {
    successEl.hidden = true;
    successEl.textContent = "";
  }

  // Kiểm tra khi rời khỏi ô nhập
  Object.keys(fields).forEach(function (name) {
    var field = fields[name];

    field.input.addEventListener("blur", function () {
      touched[name] = true;
      validateField(name);
    });

    field.input.addEventListener("input", function () {
      hideSuccess();
      if (touched[name]) {
        validateField(name);
      }
      // Nếu mật khẩu thay đổi, kiểm tra lại ô xác nhận khi đã tương tác
      if (name === "password" && touched.confirm) {
        validateField("confirm");
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideSuccess();

    var firstInvalid = null;
    var allValid = true;

    Object.keys(fields).forEach(function (name) {
      touched[name] = true;
      var valid = validateField(name);
      if (!valid && firstInvalid === null) {
        firstInvalid = fields[name].input;
      }
      allValid = allValid && valid;
    });

    if (!allValid) {
      firstInvalid.focus();
      return;
    }

    successEl.textContent = "✓ Đăng ký thành công! Thông tin đã vượt qua kiểm tra.";
    successEl.hidden = false;
  });

  // Phòng trường hợp trình duyệt tự khôi phục dữ liệu form khi tải lại trang
  Object.keys(fields).forEach(function (name) {
    if (fields[name].input.value !== "") {
      resetField(name);
    }
  });
})();
