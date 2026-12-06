const test = require('node:test');
const assert = require('node:assert/strict');
const { addTodo, loadTodos, saveTodos, STORAGE_KEY } = require('../todo.js');

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
  };
}

test('add appends the trimmed text at the end', () => {
  assert.deepEqual(addTodo(['buy milk'], '  call mom  '), ['buy milk', 'call mom']);
});

test('add ignores blank and spaces-only input', () => {
  const items = ['buy milk'];
  assert.equal(addTodo(items, ''), items);
  assert.equal(addTodo(items, '   \t '), items);
});

test('save then load returns the same items in order', () => {
  const storage = memoryStorage();
  saveTodos(storage, ['buy milk', 'call mom']);
  assert.deepEqual(loadTodos(storage), ['buy milk', 'call mom']);
});

test('load with nothing saved or corrupt data returns an empty list', () => {
  const storage = memoryStorage();
  assert.deepEqual(loadTodos(storage), []);
  storage.setItem(STORAGE_KEY, '{not json');
  assert.deepEqual(loadTodos(storage), []);
});
