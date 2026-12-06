var STORAGE_KEY = 'lab-todo.items';

function newId() {
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
}

function addTodo(items, text, id) {
  var trimmed = String(text).trim();
  if (!trimmed) return items;
  return items.concat([{ id: id || newId(), text: trimmed, done: false }]);
}

function setDone(items, id, done) {
  return items.map(function (item) {
    return item.id === id ? { id: item.id, text: item.text, done: done } : item;
  });
}

function removeTodo(items, id) {
  return items.filter(function (item) { return item.id !== id; });
}

// Older saves have no ids: plain strings (add-todo version) or {text, done}. Such an item gets
// an id from its position, so every tab reading the same save derives the same ids; the next
// save stores them.
function loadTodos(storage) {
  var raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    var parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(function (t, i) {
      if (typeof t === 'string') t = { text: t };
      if (!t || typeof t.text !== 'string') return null;
      return { id: typeof t.id === 'string' ? t.id : 'old-' + i, text: t.text, done: t.done === true };
    }).filter(Boolean);
  } catch (e) {
    return [];
  }
}

function saveTodos(storage, items) {
  storage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Each change starts from storage, not from this page's copy: another tab may have saved since.
// The page's copy changes only after the save succeeds. Tick and delete name the to-do by id,
// so a to-do another tab already deleted is simply not found and no other row is touched.
function createTodoList(storage) {
  var items = loadTodos(storage);
  function change(apply) {
    var next = apply(loadTodos(storage));
    saveTodos(storage, next);
    items = next;
    return items;
  }
  return {
    items: function () { return items; },
    add: function (text) {
      var current = loadTodos(storage);
      var next = addTodo(current, text);
      if (next !== current) saveTodos(storage, next);
      items = next;
      return items;
    },
    setDone: function (id, done) {
      return change(function (current) { return setDone(current, id, done); });
    },
    remove: function (id) {
      return change(function (current) { return removeTodo(current, id); });
    }
  };
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { addTodo: addTodo, setDone: setDone, removeTodo: removeTodo, loadTodos: loadTodos, saveTodos: saveTodos, createTodoList: createTodoList, STORAGE_KEY: STORAGE_KEY };
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var list = document.getElementById('l');
    var input = document.getElementById('t');
    var todos = createTodoList(window.localStorage);

    function render() {
      list.textContent = '';
      todos.items().forEach(function (item) {
        var li = document.createElement('li');
        if (item.done) li.className = 'done';
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = item.done;
        box.addEventListener('change', function () {
          try { todos.setDone(item.id, box.checked); } finally { render(); }
        });
        var span = document.createElement('span');
        span.textContent = item.text;
        var del = document.createElement('button');
        del.className = 'del';
        del.textContent = '刪除';
        del.addEventListener('click', function () {
          try { todos.remove(item.id); } finally { render(); }
        });
        li.appendChild(box);
        li.appendChild(span);
        li.appendChild(del);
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
