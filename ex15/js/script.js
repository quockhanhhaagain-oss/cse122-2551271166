(function () {
  "use strict";

  var expressionEl = document.getElementById("expression");
  var resultEl = document.getElementById("result");
  var keypadEl = document.querySelector(".keypad");

  var OPERATORS = ["+", "−", "×", "÷"];
  var DISPLAY_MINUS = "−";
  var justEvaluated = true; // Ban đầu hiển thị phép tính mẫu đã có kết quả
  var expression = "12 + 8 × 3";
  var lastValue = 36;

  /* ---------- Bộ phân tích và tính biểu thức (không dùng eval) ---------- */

  function tokenize(expr) {
    var tokens = [];
    var i = 0;
    var text = expr.replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/");

    while (i < text.length) {
      var ch = text[i];

      if (/\s/.test(ch)) {
        i += 1;
        continue;
      }

      if (/[0-9.]/.test(ch)) {
        var start = i;
        var dotCount = 0;
        while (i < text.length && /[0-9.]/.test(text[i])) {
          if (text[i] === ".") {
            dotCount += 1;
          }
          i += 1;
        }
        var numberText = text.slice(start, i);
        if (dotCount > 1 || numberText === ".") {
          throw new Error("Số không hợp lệ");
        }
        tokens.push({ type: "number", value: Number(numberText) });
        continue;
      }

      if ("+-*/()%".indexOf(ch) !== -1) {
        tokens.push({ type: ch === "(" || ch === ")" ? "paren" : "op", value: ch });
        i += 1;
        continue;
      }

      throw new Error("Ký tự không hợp lệ");
    }

    return tokens;
  }

  function evaluate(expr) {
    var tokens = tokenize(expr);
    if (tokens.length === 0) {
      throw new Error("Biểu thức trống");
    }
    var pos = 0;

    function peek() {
      return tokens[pos];
    }

    function consume() {
      var token = tokens[pos];
      pos += 1;
      return token;
    }

    function parseExpression() {
      var value = parseTerm();
      while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
        var op = consume().value;
        var right = parseTerm();
        value = op === "+" ? value + right : value - right;
      }
      return value;
    }

    function parseTerm() {
      var value = parseUnary();
      while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/")) {
        var op = consume().value;
        var right = parseUnary();
        if (op === "/") {
          if (right === 0) {
            throw new Error("Không thể chia cho 0");
          }
          value = value / right;
        } else {
          value = value * right;
        }
      }
      return value;
    }

    function parseUnary() {
      if (peek() && peek().type === "op" && (peek().value === "-" || peek().value === "+")) {
        var op = consume().value;
        var operand = parseUnary();
        return op === "-" ? -operand : operand;
      }
      return parsePostfix();
    }

    function parsePostfix() {
      var value = parsePrimary();
      while (peek() && peek().type === "op" && peek().value === "%") {
        consume();
        value = value / 100;
      }
      return value;
    }

    function parsePrimary() {
      var token = peek();
      if (!token) {
        throw new Error("Biểu thức chưa đầy đủ");
      }
      if (token.type === "number") {
        consume();
        return token.value;
      }
      if (token.type === "paren" && token.value === "(") {
        consume();
        var value = parseExpression();
        if (!peek() || peek().value !== ")") {
          throw new Error("Thiếu dấu ngoặc đóng");
        }
        consume();
        return value;
      }
      throw new Error("Biểu thức chưa đầy đủ");
    }

    var result = parseExpression();
    if (pos < tokens.length) {
      throw new Error("Biểu thức không hợp lệ");
    }
    if (!Number.isFinite(result)) {
      throw new Error("Kết quả không hợp lệ");
    }
    return result;
  }

  /* ---------- Định dạng và hiển thị ---------- */

  function roundNumber(value) {
    return parseFloat(value.toPrecision(12));
  }

  function formatNumber(value) {
    var rounded = roundNumber(value);
    if (Object.is(rounded, -0)) {
      rounded = 0;
    }
    var abs = Math.abs(rounded);
    var text;
    if (abs !== 0 && (abs >= 1e12 || abs < 1e-9)) {
      text = rounded.toExponential(6).replace(/\.?0+e/, "e");
    } else {
      text = String(rounded);
    }
    return text.replace("-", DISPLAY_MINUS);
  }

  function expressionFromValue(value) {
    return String(roundNumber(value)).replace("-", DISPLAY_MINUS);
  }

  function render() {
    expressionEl.textContent = expression;
    resultEl.textContent = formatNumber(lastValue);
  }

  function updatePreview() {
    expressionEl.textContent = expression;
    if (!expression.trim()) {
      lastValue = 0;
      resultEl.textContent = "0";
      return;
    }
    try {
      lastValue = roundNumber(evaluate(expression));
      resultEl.textContent = formatNumber(lastValue);
    } catch (error) {
      // Biểu thức đang nhập dở: giữ nguyên kết quả xem trước gần nhất
    }
  }

  function showError(message) {
    resultEl.textContent = "Lỗi";
    resultEl.setAttribute("title", message);
  }

  function clearResultTitle() {
    resultEl.removeAttribute("title");
  }

  /* ---------- Xử lý thao tác ---------- */

  function inputDigit(digit) {
    clearResultTitle();
    if (justEvaluated) {
      expression = digit;
      justEvaluated = false;
    } else {
      var lastChar = expression.slice(-1);
      if (lastChar === ")" || lastChar === "%") {
        expression += " × " + digit;
      } else if (/[0-9.]/.test(lastChar)) {
        var segment = expression.split(/[+−×÷()]/).pop();
        if (segment === "0") {
          expression = expression.slice(0, -1) + digit;
        } else if (segment.length < 15) {
          expression += digit;
        }
      } else {
        expression += digit;
      }
    }
    updatePreview();
  }

  function inputDot() {
    clearResultTitle();
    if (justEvaluated) {
      expression = "0.";
      justEvaluated = false;
      updatePreview();
      return;
    }
    var trimmed = expression.replace(/\s+$/, "");
    var lastChar = trimmed.slice(-1);
    if (lastChar === ")" || lastChar === "%") {
      expression = trimmed + " × 0.";
    } else {
      var segment = trimmed.split(/[+−×÷()]/).pop();
      if (segment.indexOf(".") !== -1) {
        return;
      }
      if (segment === "") {
        expression = trimmed + "0.";
      } else {
        expression = trimmed + ".";
      }
    }
    updatePreview();
  }

  function inputOperator(op) {
    clearResultTitle();
    if (justEvaluated) {
      expression = expressionFromValue(lastValue) + " " + op + " ";
      justEvaluated = false;
      updatePreview();
      return;
    }

    var trimmed = expression.replace(/\s+$/, "");
    var lastChar = trimmed.slice(-1);

    if (trimmed === "") {
      if (op === DISPLAY_MINUS) {
        expression = op;
        updatePreview();
      }
      return;
    }

    if (OPERATORS.indexOf(lastChar) !== -1) {
      expression = trimmed.slice(0, -1) + op + " ";
    } else if (lastChar === "(") {
      if (op === DISPLAY_MINUS) {
        expression = trimmed + op;
      } else {
        return;
      }
    } else {
      expression = trimmed + " " + op + " ";
    }
    justEvaluated = false;
    updatePreview();
  }

  function inputPercent() {
    clearResultTitle();
    if (justEvaluated) {
      expression = expressionFromValue(lastValue) + "%";
      justEvaluated = false;
      updatePreview();
      return;
    }
    var trimmed = expression.replace(/\s+$/, "");
    var lastChar = trimmed.slice(-1);
    if (trimmed === "" || lastChar === "(" || OPERATORS.indexOf(lastChar) !== -1 || lastChar === "%") {
      return;
    }
    expression = trimmed + "%";
    updatePreview();
  }

  function countOpenParens(text) {
    var open = 0;
    for (var i = 0; i < text.length; i += 1) {
      if (text[i] === "(") {
        open += 1;
      } else if (text[i] === ")") {
        open -= 1;
      }
    }
    return open;
  }

  function inputParen(forced) {
    clearResultTitle();
    if (justEvaluated) {
      if (forced === ")") {
        return;
      }
      expression = "(";
      justEvaluated = false;
      updatePreview();
      return;
    }

    var trimmed = expression.replace(/\s+$/, "");
    var lastChar = trimmed.slice(-1);
    var open = countOpenParens(trimmed);

    if (forced === "(") {
      if (/[0-9.)%]/.test(lastChar)) {
        expression = trimmed + " × (";
      } else {
        expression = trimmed + "(";
      }
    } else if (forced === ")") {
      if (open > 0 && /[0-9.)%]/.test(lastChar)) {
        expression = trimmed + ")";
      }
    } else {
      // Nút "()" thông minh: tự mở hoặc đóng ngoặc theo ngữ cảnh
      if (/[0-9.)%]/.test(lastChar)) {
        if (open > 0) {
          expression = trimmed + ")";
        } else {
          expression = trimmed + " × (";
        }
      } else {
        expression = trimmed + "(";
      }
    }
    updatePreview();
  }

  function calculate() {
    clearResultTitle();
    if (!expression.trim()) {
      lastValue = 0;
      justEvaluated = false;
      render();
      return;
    }
    try {
      lastValue = roundNumber(evaluate(expression));
      resultEl.textContent = formatNumber(lastValue);
      expressionEl.textContent = expression;
      justEvaluated = true;
    } catch (error) {
      showError(error.message);
    }
  }

  function clearAll() {
    clearResultTitle();
    expression = "";
    lastValue = 0;
    justEvaluated = false;
    render();
  }

  function backspace() {
    clearResultTitle();
    if (justEvaluated) {
      clearAll();
      return;
    }
    var trimmed = expression.replace(/\s+$/, "");
    if (trimmed === "") {
      return;
    }
    var lastChar = trimmed.slice(-1);
    if (OPERATORS.indexOf(lastChar) !== -1) {
      trimmed = trimmed.slice(0, -1).replace(/\s+$/, "");
    } else {
      trimmed = trimmed.slice(0, -1);
    }
    expression = trimmed;
    updatePreview();
  }

  function handleAction(action, value) {
    switch (action) {
      case "digit":
        inputDigit(value);
        break;
      case "dot":
        inputDot();
        break;
      case "operator":
        inputOperator(value);
        break;
      case "percent":
        inputPercent();
        break;
      case "paren":
        inputParen();
        break;
      case "equals":
        calculate();
        break;
      case "clear":
        clearAll();
        break;
      default:
        break;
    }
  }

  // Gắn sự kiện cho bàn phím trên màn hình
  keypadEl.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }
    handleAction(button.dataset.action, button.dataset.value);
  });

  // Hỗ trợ nhập bằng bàn phím vật lý
  document.addEventListener("keydown", function (event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    var key = event.key;
    var target = event.target;
    if (target && target.tagName === "BUTTON" && (key === "Enter" || key === " ")) {
      return;
    }

    if (/^[0-9]$/.test(key)) {
      event.preventDefault();
      inputDigit(key);
    } else if (key === "." || key === ",") {
      event.preventDefault();
      inputDot();
    } else if (key === "+") {
      event.preventDefault();
      inputOperator("+");
    } else if (key === "-") {
      event.preventDefault();
      inputOperator(DISPLAY_MINUS);
    } else if (key === "*" || key === "x" || key === "X") {
      event.preventDefault();
      inputOperator("×");
    } else if (key === "/") {
      event.preventDefault();
      inputOperator("÷");
    } else if (key === "%") {
      event.preventDefault();
      inputPercent();
    } else if (key === "(") {
      event.preventDefault();
      inputParen("(");
    } else if (key === ")") {
      event.preventDefault();
      inputParen(")");
    } else if (key === "Enter" || key === "=") {
      event.preventDefault();
      calculate();
    } else if (key === "Backspace") {
      event.preventDefault();
      backspace();
    } else if (key === "Escape" || key === "Delete") {
      event.preventDefault();
      clearAll();
    }
  });

  // Hiển thị trạng thái ban đầu giống hình minh hoạ
  render();
})();
