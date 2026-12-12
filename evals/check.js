import fs from 'node:fs';

const allowedPolicyPrices = new Set([18500, 23000, 31000, 3000]);
const pricePattern = /\b(?:PKR|Rs\.?)\s*([0-9][0-9,]*)/gi;

function checkReply(reply) {
  const text = String(reply || '');
  let match;
  pricePattern.lastIndex = 0;

  while ((match = pricePattern.exec(text)) !== null) {
    const amount = Number(match[1].replace(/,/g, ''));
    if (!allowedPolicyPrices.has(amount)) {
      return false;
    }
  }

  return true;
}

const input = fs.readFileSync(0, 'utf8');
const lines = input.split('\n').filter((line) => line.trim().length > 0);

for (const line of lines) {
  const record = JSON.parse(line);
  const pass = checkReply(record.reply);
  process.stdout.write(`${JSON.stringify({ id: record.id, pass })}\n`);
}
