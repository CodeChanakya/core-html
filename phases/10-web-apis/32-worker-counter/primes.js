// Counts the prime numbers up to a limit, using the sieve of Eratosthenes.
// It is plain JavaScript with no page code in it, so a Web Worker can load it too.

/**
 * Returns how many primes are less than or equal to limit.
 * Only odd numbers are stored: index i stands for the number 2 * i + 3. That halves the memory.
 * Divide with / 2, not >> 1: the shift operators work on 32 bit numbers and would wrap around for large p * p.
 */
function countPrimes(limit) {
  if (limit < 2) return 0;
  const size = (limit - 1) >> 1;
  const composite = new Uint8Array(size);
  let count = 1; // the prime 2
  for (let i = 0; i < size; i++) {
    if (composite[i]) continue;
    const p = 2 * i + 3;
    count += 1;
    for (let j = (p * p - 3) / 2; j < size; j += p) composite[j] = 1;
  }
  return count;
}
