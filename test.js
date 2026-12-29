const assert = require('node:assert/strict');
const {balance, money} = require('./balance.js');
assert.deepEqual(balance('A\t0.10\t\r\nB\t0.2\t0\nC\t\t0.30'), {debit:30n, credit:30n, count:3});
assert.equal(money(5n),'0.05');
assert.equal(balance('A\t10\t0').debit,1000n);
for (const bad of ['', 'A\t1', 'A\t1\t2', 'A\t-1\t', 'A\t\t', 'A\t1,000\t', 'A\t1.123\t', '\t1\t0']) {
  assert.throws(()=>balance(bad), /Row|Paste/);
}
console.log('11 checks passed');
