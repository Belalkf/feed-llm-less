const {test} = require('node:test');
const assert = require('node:assert/strict');
const {setup, row} = require('./report_harness.cjs');

function paths(request) {
  return [...request.matchAll(/"\/local\/project\/(file-\d+\.py)"/g)].map(match => match[1]);
}
function rows(count) {
  return Array.from({length: count}, (_, i) => row(`file-${String(i).padStart(4, '0')}.py`, 400+i, 800, 2));
}

test('a small selection keeps report order across searches and task edits', () => {
  const ui = setup(rows(1000));
  const starter = paths(ui.get('request').value);
  ui.input('query', 'FILE-0900.py');
  ui.click('select');
  ui.input('query', 'file-0001.py');
  ui.click('select');
  assert.deepEqual(paths(ui.get('request').value), ['file-0001.py', 'file-0900.py']);
  ui.input('query', 'no match');
  ui.input('task', 'Check hidden files');
  assert.deepEqual(paths(ui.get('request').value), ['file-0001.py', 'file-0900.py']);
  assert.equal(ui.get('count').textContent, '0 match · 2 selected');
  ui.input('query', 'file-0001.py');
  const checkbox = ui.get('files').children[0].children[0].children[0];
  checkbox.checked = false;
  checkbox.events.change();
  assert.deepEqual(paths(ui.get('request').value), ['file-0900.py']);
  ui.click('clear');
  assert.deepEqual(paths(ui.get('request').value), starter);
});

test('a large selection keeps every picked row in report order', () => {
  const entries = rows(301);
  const ui = setup(entries);
  ui.click('select');
  assert.deepEqual(paths(ui.get('request').value), entries.slice(51).map(entry => entry.path));
  ui.click('more'); ui.click('select');
  ui.input('sort', 'path');
  ui.input('query', 'no match');
  assert.deepEqual(paths(ui.get('request').value), entries.map(entry => entry.path));
  assert.equal(ui.get('count').textContent, '0 match · 301 selected');
});
