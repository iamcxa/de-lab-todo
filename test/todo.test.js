const test = require('node:test');
const assert = require('node:assert/strict');
const { addTodo, loadTodos, saveTodos, createTodoList, STORAGE_KEY } = require('../todo.js');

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

test('two tabs adding in turn keep both items', () => {
  const storage = memoryStorage();
  const tabA = createTodoList(storage);
  const tabB = createTodoList(storage);
  tabA.add('bread');
  tabB.add('tea');
  assert.deepEqual(loadTodos(storage), ['bread', 'tea']);
  assert.deepEqual(tabB.items(), ['bread', 'tea']);
});

test('a failed save leaves neither memory nor storage holding the item', () => {
  const storage = memoryStorage();
  const realSet = storage.setItem;
  storage.setItem = () => { throw new Error('QuotaExceededError'); };
  const list = createTodoList(storage);
  assert.throws(() => list.add('bread'), /Quota/);
  assert.deepEqual(list.items(), []);
  storage.setItem = realSet;
  list.add('tea');
  assert.deepEqual(loadTodos(storage), ['tea']);
  assert.deepEqual(list.items(), ['tea']);
});
