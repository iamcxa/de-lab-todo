const test = require('node:test');
const assert = require('node:assert/strict');
const { addTodo, setDone, removeTodo, loadTodos, saveTodos, createTodoList, STORAGE_KEY } = require('../todo.js');

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
  };
}

const open = (text) => ({ text, done: false });
const done = (text) => ({ text, done: true });

test('add appends the trimmed text at the end', () => {
  assert.deepEqual(addTodo([open('buy milk')], '  call mom  '), [open('buy milk'), open('call mom')]);
});

test('add ignores blank and spaces-only input', () => {
  const items = [open('buy milk')];
  assert.equal(addTodo(items, ''), items);
  assert.equal(addTodo(items, '   \t '), items);
});

test('save then load returns the same items in order', () => {
  const storage = memoryStorage();
  saveTodos(storage, [open('buy milk'), done('call mom')]);
  assert.deepEqual(loadTodos(storage), [open('buy milk'), done('call mom')]);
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
  assert.deepEqual(loadTodos(storage), [open('bread'), open('tea')]);
  assert.deepEqual(tabB.items(), [open('bread'), open('tea')]);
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
  assert.deepEqual(loadTodos(storage), [open('tea')]);
  assert.deepEqual(list.items(), [open('tea')]);
});

test('tick marks one item done and untick opens it again', () => {
  const items = [open('buy milk'), open('call mom')];
  const ticked = setDone(items, 1, true);
  assert.deepEqual(ticked, [open('buy milk'), done('call mom')]);
  assert.deepEqual(setDone(ticked, 1, false), items);
});

test('delete removes only that item and keeps the order', () => {
  const items = [open('buy milk'), done('call mom'), open('pay rent')];
  assert.deepEqual(removeTodo(items, 1), [open('buy milk'), open('pay rent')]);
});

test('ticks and deletes survive a reload in order', () => {
  const storage = memoryStorage();
  const list = createTodoList(storage);
  list.add('buy milk');
  list.add('call mom');
  list.add('pay rent');
  list.setDone(1, true);
  list.remove(2);
  assert.deepEqual(createTodoList(storage).items(), [open('buy milk'), done('call mom')]);
});

test('a list saved by the add-todo version loads as open items and can be ticked', () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, '["buy milk","call mom"]');
  const list = createTodoList(storage);
  assert.deepEqual(list.items(), [open('buy milk'), open('call mom')]);
  list.setDone(0, true);
  assert.deepEqual(createTodoList(storage).items(), [done('buy milk'), open('call mom')]);
});

test('a failed save on tick or delete leaves memory and storage unchanged', () => {
  const storage = memoryStorage();
  const list = createTodoList(storage);
  list.add('buy milk');
  storage.setItem = () => { throw new Error('QuotaExceededError'); };
  assert.throws(() => list.setDone(0, true), /Quota/);
  assert.throws(() => list.remove(0), /Quota/);
  assert.deepEqual(list.items(), [open('buy milk')]);
  assert.deepEqual(loadTodos(storage), [open('buy milk')]);
});

test('a stale tab does not delete a row another tab moved', () => {
  const storage = memoryStorage();
  const tabA = createTodoList(storage);
  tabA.add('buy milk');
  tabA.add('call mom');
  tabA.add('pay rent');
  const tabB = createTodoList(storage);
  tabA.remove(0);
  tabB.remove(1);
  assert.deepEqual(loadTodos(storage), [open('call mom'), open('pay rent')]);
  assert.deepEqual(tabB.items(), [open('call mom'), open('pay rent')]);
});
