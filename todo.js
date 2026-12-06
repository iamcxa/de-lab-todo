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

// Each add starts from storage, not from this page's copy: another tab may have saved since.
// The page's copy changes only after the save succeeds.
function createTodoList(storage) {
  var items = loadTodos(storage);
  return {
    items: function () { return items; },
    add: function (text) {
      var current = loadTodos(storage);
      var next = addTodo(current, text);
      if (next !== current) saveTodos(storage, next);
      items = next;
      return items;
    }
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addTodo: addTodo, loadTodos: loadTodos, saveTodos: saveTodos, createTodoList: createTodoList, STORAGE_KEY: STORAGE_KEY };
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var list = document.getElementById('l');
    var input = document.getElementById('t');
    var todos = createTodoList(window.localStorage);

    function render() {
      list.textContent = '';
      todos.items().forEach(function (text) {
        var li = document.createElement('li');
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(span);
        list.appendChild(li);
      });
    }

    document.getElementById('f').addEventListener('submit', function (e) {
      e.preventDefault();
      todos.add(input.value);
      render();
      input.value = '';
    });

    render();
  });
}
