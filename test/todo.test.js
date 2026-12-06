const test = require('node:test');
const assert = require('node:assert/strict');
const { addTodo, setDone, removeTodo, loadTodos, saveTodos, createTodoList, openCountLine, STORAGE_KEY } = require('../todo.js');

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
  };
}

const open = (text) => ({ text, done: false });
const done = (text) => ({ text, done: true });
const plain = (items) => items.map(({ text, done }) => ({ text, done }));

test('add appends the trimmed text at the end', () => {
  assert.deepEqual(plain(addTodo([open('buy milk')], '  call mom  ')), [open('buy milk'), open('call mom')]);
});

test('add ignores blank and spaces-only input', () => {
  const items = [open('buy milk')];
  assert.equal(addTodo(items, ''), items);
  assert.equal(addTodo(items, '   \t '), items);
});

test('add gives each to-do its own id, even with the same text', () => {
  const items = addTodo(addTodo([], 'repeat'), 'repeat');
  assert.equal(typeof items[0].id, 'string');
  assert.notEqual(items[0].id, items[1].id);
});

test('save then load returns the same items in order', () => {
  const storage = memoryStorage();
  const items = addTodo(addTodo([], 'buy milk'), 'call mom');
  saveTodos(storage, items);
  assert.deepEqual(loadTodos(storage), items);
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
  assert.deepEqual(plain(loadTodos(storage)), [open('bread'), open('tea')]);
  assert.deepEqual(plain(tabB.items()), [open('bread'), open('tea')]);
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
  assert.deepEqual(plain(loadTodos(storage)), [open('tea')]);
  assert.deepEqual(plain(list.items()), [open('tea')]);
});

test('tick marks one item done and untick opens it again', () => {
  const items = addTodo(addTodo([], 'buy milk'), 'call mom');
  const ticked = setDone(items, items[1].id, true);
  assert.deepEqual(plain(ticked), [open('buy milk'), done('call mom')]);
  assert.deepEqual(setDone(ticked, items[1].id, false), items);
});

test('delete removes only that item and keeps the order', () => {
  const items = addTodo(addTodo(addTodo([], 'buy milk'), 'call mom'), 'pay rent');
  assert.deepEqual(plain(removeTodo(items, items[1].id)), [open('buy milk'), open('pay rent')]);
});

test('ticks and deletes survive a reload in order', () => {
  const storage = memoryStorage();
  const list = createTodoList(storage);
  list.add('buy milk');
  list.add('call mom');
  list.add('pay rent');
  list.setDone(list.items()[1].id, true);
  list.remove(list.items()[2].id);
  assert.deepEqual(plain(createTodoList(storage).items()), [open('buy milk'), done('call mom')]);
});

test('a list saved by the add-todo version loads as open items and can be ticked', () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, '["buy milk","call mom"]');
  const list = createTodoList(storage);
  assert.deepEqual(plain(list.items()), [open('buy milk'), open('call mom')]);
  list.setDone(list.items()[0].id, true);
  assert.deepEqual(plain(createTodoList(storage).items()), [done('buy milk'), open('call mom')]);
});

test('a list saved without ids loads and can be ticked and deleted', () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, '[{"text":"buy milk","done":false},{"text":"call mom","done":true}]');
  const list = createTodoList(storage);
  assert.deepEqual(plain(list.items()), [open('buy milk'), done('call mom')]);
  list.setDone(list.items()[0].id, true);
  list.remove(list.items()[1].id);
  assert.deepEqual(plain(createTodoList(storage).items()), [done('buy milk')]);
});

test('a failed save on tick or delete leaves memory and storage unchanged', () => {
  const storage = memoryStorage();
  const list = createTodoList(storage);
  list.add('buy milk');
  const id = list.items()[0].id;
  storage.setItem = () => { throw new Error('QuotaExceededError'); };
  assert.throws(() => list.setDone(id, true), /Quota/);
  assert.throws(() => list.remove(id), /Quota/);
  assert.deepEqual(plain(list.items()), [open('buy milk')]);
  assert.deepEqual(plain(loadTodos(storage)), [open('buy milk')]);
});

test('a stale tab does not delete a row another tab moved', () => {
  const storage = memoryStorage();
  const tabA = createTodoList(storage);
  tabA.add('buy milk');
  tabA.add('call mom');
  tabA.add('pay rent');
  const tabB = createTodoList(storage);
  const stale = tabB.items()[0].id;
  tabA.remove(tabA.items()[0].id);
  tabB.remove(stale);
  assert.deepEqual(plain(loadTodos(storage)), [open('call mom'), open('pay rent')]);
  assert.deepEqual(plain(tabB.items()), [open('call mom'), open('pay rent')]);
});

for (const [name, seed] of [
  ['added in this version', null],
  ['saved by the add-todo version', '["repeat","repeat"]'],
]) {
  test(`a stale delete never removes another to-do with the same text (${name})`, () => {
    const storage = memoryStorage();
    if (seed) storage.setItem(STORAGE_KEY, seed);
    else { const s = createTodoList(storage); s.add('repeat'); s.add('repeat'); }
    const tabA = createTodoList(storage);
    tabA.setDone(tabA.items()[1].id, true);
    const tabB = createTodoList(storage);
    const staleOpen = tabB.items()[0].id;
    tabA.remove(tabA.items()[0].id);
    tabB.remove(staleOpen);
    tabB.setDone(staleOpen, false);
    assert.deepEqual(plain(loadTodos(storage)), [done('repeat')]);
    assert.deepEqual(plain(tabB.items()), [done('repeat')]);
  });
}

test('two rows saved with the same id: one click changes only the clicked row', () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify([
    { id: 'x', text: 'alpha', done: false },
    { id: 'x', text: 'beta', done: false },
    { id: 'k', text: 'keep', done: false },
  ]));
  const tabA = createTodoList(storage);
  const tabB = createTodoList(storage);
  const [alpha, beta] = tabA.items();
  assert.notEqual(alpha.id, beta.id);
  tabA.setDone(alpha.id, true);
  assert.deepEqual(plain(loadTodos(storage)), [done('alpha'), open('beta'), open('keep')]);
  tabA.remove(alpha.id);
  assert.deepEqual(plain(createTodoList(storage).items()), [open('beta'), open('keep')]);
  tabB.setDone(tabB.items()[1].id, true);
  assert.deepEqual(plain(loadTodos(storage)), [done('beta'), open('keep')]);
});

test('a stored old-1 beside a row without an id gives two different ids', () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, '[{"id":"old-1","text":"alpha","done":false},{"text":"beta","done":false}]');
  const list = createTodoList(storage);
  const [alpha, beta] = list.items();
  assert.notEqual(alpha.id, beta.id);
  list.setDone(beta.id, true);
  list.remove(alpha.id);
  assert.deepEqual(plain(createTodoList(storage).items()), [done('beta')]);
});

test('an id derived for a row without one never takes a stored id', () => {
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, '[{"text":"zero"},{"text":"beta"},{"id":"old-1","text":"alpha"}]');
  const [zero, beta, alpha] = loadTodos(storage);
  assert.equal(alpha.id, 'old-1');
  assert.equal(new Set([zero.id, beta.id, alpha.id]).size, 3);
});

test('two adds that draw the same id still get different ids', (t) => {
  t.mock.method(Date, 'now', () => 1);
  t.mock.method(Math, 'random', () => 0.5);
  const storage = memoryStorage();
  const list = createTodoList(storage);
  list.add('first');
  list.add('second');
  const [first, second] = list.items();
  assert.notEqual(first.id, second.id);
  list.remove(second.id);
  assert.deepEqual(plain(list.items()), [open('first')]);
  list.remove(first.id);
  assert.deepEqual(list.items(), []);
});

test('the count line is empty for an empty list', () => {
  assert.equal(openCountLine([]), '');
});

test('the count line counts open to-dos and says all done when none is open', () => {
  assert.equal(openCountLine([open('a'), done('b'), open('c')]), '還有 2 件未完成');
  assert.equal(openCountLine([done('a'), done('b')]), '全部完成');
});

test('the count line follows add, tick, untick and delete', () => {
  const todos = createTodoList(memoryStorage());
  todos.add('a'); todos.add('b');
  assert.equal(openCountLine(todos.items()), '還有 2 件未完成');
  const [a, b] = todos.items();
  todos.setDone(a.id, true);
  assert.equal(openCountLine(todos.items()), '還有 1 件未完成');
  todos.setDone(b.id, true);
  assert.equal(openCountLine(todos.items()), '全部完成');
  todos.setDone(b.id, false);
  assert.equal(openCountLine(todos.items()), '還有 1 件未完成');
  todos.remove(b.id);
  assert.equal(openCountLine(todos.items()), '全部完成');
  todos.remove(a.id);
  assert.equal(openCountLine(todos.items()), '');
});
