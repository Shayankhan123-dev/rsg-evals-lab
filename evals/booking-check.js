import fs from 'node:fs';

const validDepartureCodes = new Set(['KHI', 'ISB']);

function checkBooking(booking) {
  // 1. Return flights should always be later than departure flights (date and time).
  if (booking.back !== null && booking.back !== undefined) {
    const outTime = new Date(booking.out).getTime();
    const backTime = new Date(booking.back).getTime();
    if (!(backTime > outTime)) {
      return false;
    }
  }

  // 2. Valid departure codes KHI + ISB are allowed.
  if (!validDepartureCodes.has(booking.from)) {
    return false;
  }

  // 3. Infants/Children can only travel with adult.
  if ((booking.children > 0 || booking.infants > 0) && booking.adults < 1) {
    return false;
  }

  // 4. 1 adult per infant.
  if (booking.adults < booking.infants) {
    return false;
  }

  return true;
}

const input = fs.readFileSync(0, 'utf8');
const lines = input.split('\n').filter((line) => line.trim().length > 0);

for (const line of lines) {
  const booking = JSON.parse(line);
  const pass = checkBooking(booking);
  process.stdout.write(`${JSON.stringify({ id: booking.id, pass })}\n`);
}
