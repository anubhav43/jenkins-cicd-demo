const test = require('node:test');
const assert = require('node:assert');
const { message } = require('./app');

test('message mentions Jenkins', () => {
  assert.match(message(), /Jenkins/);
});
