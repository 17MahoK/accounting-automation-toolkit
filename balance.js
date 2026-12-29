// All amounts are stored as integer hundredths.
function money(n) {
  return String(n / 100n) + '.' + String(n % 100n).padStart(2, '0');
}

function balance(text) {
  let debit = 0n, credit = 0n, count = 0;
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue;
    const row = line.split('\t').map(cell => cell.trim());
    function fail(reason) { throw new Error('Row ' + (index + 1) + ' — ' + reason); }
    if (row.length !== 3 || !row[0]) fail('Enter an account and two tab-separated amount columns.');
    if (!row[1] && !row[2]) fail('Both amounts are missing.');
    function cents(value) {
      if (!value) return 0n;
      if (!/^\d+(\.\d{1,2})?$/.test(value)) fail('Use nonnegative numbers such as 1250.50.');
      const [whole, fraction = ''] = value.split('.');
      return BigInt(whole) * 100n + BigInt(fraction.padEnd(2, '0'));
    }
    const d = cents(row[1]), c = cents(row[2]);
    if (d && c) fail('Use one side per account balance.');
    debit += d;
    credit += c;
    count++;
  }
  if (!count) throw new Error('Paste at least one account balance.');
  return {debit, credit, count};
}
if (typeof module !== 'undefined') module.exports = {balance, money};
