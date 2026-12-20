(function () {
  "use strict";

  var form = document.getElementById("todo-form");
  var input = document.getElementById("todo-input");
  var errorEl = document.getElementById("form-error");
  var listEl = document.getElementById("todo-list");
  var countEl = document.getElementById("todo-count");

  var nextId = 4;
  var todos = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
  ];

  function remainingCount() {
    return todos.filter(function (todo) {
      return !todo.done;
    }).length;
  }

  function updateCount() {
    var remaining = remainingCount();
    countEl.textContent = "Còn " + remaining + " việc chưa hoàn thành";
  }

  function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
  }

  function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
    input.classList.remove("is-invalid");
    input.removeAttribute("aria-invalid");
  }

  function createTodoItem(todo, isNew) {
    var li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " is-done" : "") + (isNew ? " is-new" : "");
    li.dataset.id = String(todo.id);

    var label = document.createElement("label");
    label.className = "todo-item__main";

    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-item__checkbox";
    checkbox.checked = todo.done;
    checkbox.setAttribute("aria-label", "Đánh dấu hoàn thành: " + todo.text);

    var text = document.createElement("span");
    text.className = "todo-item__text";
    text.textContent = todo.text;

    label.appendChild(checkbox);
    label.appendChild(text);

    var deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "todo-item__delete";
    deleteBtn.textContent = "Xoá";
    deleteBtn.setAttribute("aria-label", "Xoá việc: " + todo.text);

    li.appendChild(label);
    li.appendChild(deleteBtn);
    return li;
  }

  function render(newTodoId) {
    listEl.textContent = "";

    if (todos.length === 0) {
      var empty = document.createElement("li");
      empty.className = "todo-empty";
      empty.textContent = "Danh sách trống — hãy thêm việc cần làm ở ô phía trên.";
      listEl.appendChild(empty);
    } else {
      var fragment = document.createDocumentFragment();
      todos.forEach(function (todo) {
        fragment.appendChild(createTodoItem(todo, todo.id === newTodoId));
      });
      listEl.appendChild(fragment);
    }

    updateCount();
  }

  function findTodoById(id) {
    for (var i = 0; i < todos.length; i += 1) {
      if (todos[i].id === id) {
        return todos[i];
      }
    }
    return null;
  }

  // Thêm việc mới
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var value = input.value.trim();

    if (!value) {
      showError("Vui lòng nhập nội dung việc cần làm.");
      input.focus();
      return;
    }

    var newTodo = { id: nextId, text: value, done: false };
    nextId += 1;
    todos.push(newTodo);
    input.value = "";
    clearError();
    render(newTodo.id);
    input.focus();
  });

  input.addEventListener("input", function () {
    if (!errorEl.hidden) {
      clearError();
    }
  });

  // Đổi trạng thái hoàn thành khi bấm vào ô đánh dấu / nội dung việc
  listEl.addEventListener("change", function (event) {
    var checkbox = event.target.closest(".todo-item__checkbox");
    if (!checkbox) {
      return;
    }
    var item = checkbox.closest(".todo-item");
    var todo = findTodoById(Number(item.dataset.id));
    if (!todo) {
      return;
    }
    todo.done = checkbox.checked;
    item.classList.toggle("is-done", todo.done);
    updateCount();
  });

  // Xoá việc khỏi danh sách
  listEl.addEventListener("click", function (event) {
    var deleteBtn = event.target.closest(".todo-item__delete");
    if (!deleteBtn) {
      return;
    }
    var item = deleteBtn.closest(".todo-item");
    var id = Number(item.dataset.id);
    todos = todos.filter(function (todo) {
      return todo.id !== id;
    });
    render();
  });

  render();
})();
