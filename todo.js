var STORAGE_KEY = 'lab-todo.items';

function addTodo(items, text) {
  var trimmed = String(text).trim();
  if (!trimmed) return items;
  return items.concat([trimmed]);
}

function loadTodos(storage) {
  var raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    var parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(function (t) { return typeof t === 'string'; }) : [];
  } catch (e) {
    return [];
  }
}

function saveTodos(storage, items) {
  storage.setItem(STORAGE_KEY, JSON.stringify(items));
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addTodo: addTodo, loadTodos: loadTodos, saveTodos: saveTodos, STORAGE_KEY: STORAGE_KEY };
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var list = document.getElementById('l');
    var input = document.getElementById('t');
    var items = loadTodos(window.localStorage);

    function render() {
      list.textContent = '';
      items.forEach(function (text) {
        var li = document.createElement('li');
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        list.appendChild(li);
      });
    }

    document.getElementById('f').addEventListener('submit', function (e) {
      e.preventDefault();
      var next = addTodo(items, input.value);
      if (next !== items) {
        items = next;
        saveTodos(window.localStorage, items);
        render();
      }
      input.value = '';
    });

    render();
  });
}
