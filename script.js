(function () {
  "use strict";

  var THEME_KEY = "daylist-theme";
  var TASKS_KEY = "daylist-tasks";

  /* ---------- Theme toggle ---------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeIcon = themeToggle.querySelector(".theme-toggle-icon");
  var themeLabel = themeToggle.querySelector(".theme-toggle-label");

  function applyTheme(theme) {
    var dark = theme === "dark";
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeIcon.textContent = dark ? "☀️" : "🌙";
    themeLabel.textContent = dark ? "Light mode" : "Dark mode";
  }

  function initialTheme() {
    var saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {
      /* storage unavailable (e.g. privacy mode) — fall back to system */
    }
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  applyTheme(initialTheme());

  themeToggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {
      /* ignore */
    }
  });

  /* ---------- Task list ---------- */
  var form = document.getElementById("task-form");
  var input = document.getElementById("task-input");
  var list = document.getElementById("task-list");
  var countEl = document.getElementById("task-count");
  var emptyState = document.getElementById("empty-state");
  var clearDoneBtn = document.getElementById("clear-done");

  var tasks = loadTasks();

  function loadTasks() {
    try {
      var raw = localStorage.getItem(TASKS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (t) {
        return t && typeof t.text === "string";
      });
    } catch (e) {
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (e) {
      /* ignore */
    }
  }

  function render() {
    list.textContent = "";

    tasks.forEach(function (task, index) {
      var li = document.createElement("li");
      li.className = "task-item" + (task.done ? " done" : "");

      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(task.done);
      checkbox.id = "task-check-" + index;
      checkbox.addEventListener("change", function () {
        task.done = checkbox.checked;
        saveTasks();
        render();
      });

      var label = document.createElement("label");
      label.className = "task-label";
      label.htmlFor = checkbox.id;
      label.textContent = task.text;

      var del = document.createElement("button");
      del.type = "button";
      del.className = "task-delete";
      del.setAttribute("aria-label", 'Delete task "' + task.text + '"');
      del.textContent = "✕";
      del.addEventListener("click", function () {
        tasks.splice(index, 1);
        saveTasks();
        render();
      });

      li.appendChild(checkbox);
      li.appendChild(label);
      li.appendChild(del);
      list.appendChild(li);
    });

    var doneCount = tasks.filter(function (t) {
      return t.done;
    }).length;

    countEl.textContent =
      tasks.length === 0
        ? "0 tasks"
        : doneCount + " of " + tasks.length + " done";

    emptyState.hidden = tasks.length > 0;
    clearDoneBtn.hidden = doneCount === 0;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    tasks.push({ text: text, done: false });
    saveTasks();
    render();
    input.value = "";
    input.focus();
  });

  clearDoneBtn.addEventListener("click", function () {
    tasks = tasks.filter(function (t) {
      return !t.done;
    });
    saveTasks();
    render();
  });

  render();
})();
