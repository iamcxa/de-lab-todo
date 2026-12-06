var STORAGE_KEY = 'lab-todo.items';

function addTodo(items, text) {
  var trimmed = String(text).trim();
  if (!trimmed) return items;
  return items.concat([{ text: trimmed, done: false }]);
}

function setDone(items, index, done) {
  return items.map(function (item, i) {
    return i === index ? { text: item.text, done: done } : item;
  });
}

function removeTodo(items, index) {
  return items.filter(function (item, i) { return i !== index; });
}

// The add-todo version saved plain strings; they load as open to-dos.
function loadTodos(storage) {
  var raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    var parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(function (t) {
      if (typeof t === 'string') return { text: t, done: false };
      if (t && typeof t.text === 'string') return { text: t.text, done: t.done === true };
      return null;
    }).filter(Boolean);
  } catch (e) {
    return [];
  }
}

function saveTodos(storage, items) {
  storage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Each change starts from storage, not from this page's copy: another tab may have saved since.
// The page's copy changes only after the save succeeds. A tick or delete names a row by position,
// so it is applied only when storage still holds the same text there; otherwise nothing is saved
// and the page takes storage's list.
function createTodoList(storage) {
  var items = loadTodos(storage);
  function change(index, apply) {
    var current = loadTodos(storage);
    var seen = items[index];
    if (!seen || !current[index] || current[index].text !== seen.text) {
      items = current;
      return items;
    }
    var next = apply(current);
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
    setDone: function (index, done) {
      return change(index, function (current) { return setDone(current, index, done); });
    },
    remove: function (index) {
      return change(index, function (current) { return removeTodo(current, index); });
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
      todos.items().forEach(function (item, index) {
        var li = document.createElement('li');
        if (item.done) li.className = 'done';
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = item.done;
        box.addEventListener('change', function () {
          try { todos.setDone(index, box.checked); } finally { render(); }
        });
        var span = document.createElement('span');
        span.textContent = item.text;
        var del = document.createElement('button');
        del.className = 'del';
        del.textContent = '刪除';
        del.addEventListener('click', function () {
          try { todos.remove(index); } finally { render(); }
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
