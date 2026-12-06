var STORAGE_KEY = 'lab-todo.items';

// Returns base, or base with the first -n suffix, that is not in taken.
function freeId(base, taken) {
  var id = base;
  for (var n = 1; taken[id]; n++) id = base + '-' + n;
  return id;
}

function idsOf(items) {
  var taken = Object.create(null);
  items.forEach(function (item) { taken[item.id] = true; });
  return taken;
}

function addTodo(items, text) {
  var trimmed = String(text).trim();
  if (!trimmed) return items;
  var id = freeId(Date.now().toString(36) + '-' + Math.random().toString(36).slice(2), idsOf(items));
  return items.concat([{ id: id, text: trimmed, done: false }]);
}

function setDone(items, id, done) {
  return items.map(function (item) {
    return item.id === id ? { id: item.id, text: item.text, done: done } : item;
  });
}

function removeTodo(items, id) {
  return items.filter(function (item) { return item.id !== id; });
}

// Stored ids are kept unless missing or repeated. A row without a usable id gets one derived
// from its position, never equal to any stored id, so every tab reading the same save derives
// the same ids; the next save stores them.
function loadTodos(storage) {
  var raw = storage.getItem(STORAGE_KEY);
  if (!raw) return [];
  var parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    return [];
  }
  if (!Array.isArray(parsed)) return [];
  var rows = parsed.map(function (t) {
    if (typeof t === 'string') t = { text: t };
    return t && typeof t.text === 'string' ? t : null;
  });
  var stored = Object.create(null);
  rows.forEach(function (t) { if (t && typeof t.id === 'string' && t.id) stored[t.id] = true; });
  var used = Object.create(null);
  var items = [];
  rows.forEach(function (t, i) {
    if (!t) return;
    var id = t.id;
    if (typeof id !== 'string' || !id || used[id]) {
      var taken = Object.assign(Object.create(null), stored, used);
      id = freeId('old-' + i, taken);
    }
    used[id] = true;
    items.push({ id: id, text: t.text, done: t.done === true });
  });
  return items;
}

function openCountLine(items) {
  if (!items.length) return '';
  var open = items.filter(function (item) { return !item.done; }).length;
  return open ? '還有 ' + open + ' 件未完成' : '全部完成';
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
  module.exports = { addTodo: addTodo, setDone: setDone, removeTodo: removeTodo, loadTodos: loadTodos, saveTodos: saveTodos, createTodoList: createTodoList, openCountLine: openCountLine, STORAGE_KEY: STORAGE_KEY };
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var list = document.getElementById('l');
    var input = document.getElementById('t');
    var count = document.getElementById('c');
    var todos = createTodoList(window.localStorage);

    function render(focusIds) {
      list.textContent = '';
      var boxes = [];
      todos.items().forEach(function (item) {
        var li = document.createElement('li');
        if (item.done) li.className = 'done';
        var box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = item.done;
        box.setAttribute('aria-label', '完成：' + item.text);
        box.addEventListener('change', function () {
          try { todos.setDone(item.id, box.checked); } finally { render([item.id]); }
        });
        boxes.push({ id: item.id, box: box });
        var span = document.createElement('span');
        span.textContent = item.text;
        var del = document.createElement('button');
        del.className = 'del';
        del.textContent = '刪除';
        del.setAttribute('aria-label', '刪除：' + item.text);
        del.addEventListener('click', function () {
          var row = boxes.findIndex(function (b) { return b.id === item.id; });
          var after = boxes.slice(row + 1).map(function (b) { return b.id; });
          try { todos.remove(item.id); } finally { render(after); }
        });
        li.appendChild(box);
        li.appendChild(span);
        li.appendChild(del);
        list.appendChild(li);
      });
      count.textContent = openCountLine(todos.items());
      if (!focusIds) return;
      var target;
      for (var i = 0; i < focusIds.length && !target; i++) {
        target = boxes.find(function (b) { return b.id === focusIds[i]; });
      }
      (target ? target.box : input).focus();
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
