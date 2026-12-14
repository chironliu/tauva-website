export const defaults = {
  people: '30', requests: '20', days: '22',
  input: '1200', output: '300', inputPrice: '2', outputPrice: '8',
};

export type Budget = typeof defaults;
export const fields = Object.keys(defaults) as Array<keyof Budget>;

export function estimate(values: Budget) {
  const number = (key: keyof Budget) => Number(values[key]);
  if (fields.some(key => !values[key].trim() || !Number.isFinite(number(key)) || number(key) < 0)) return null;
  const people = number('people');
  const days = number('days');
  if (![people, days].every(Number.isSafeInteger) || days > 31) return null;

  const calls = people * days * number('requests');
  const prompt = calls * number('input') * number('inputPrice') / 1_000_000;
  const completion = calls * number('output') * number('outputPrice') / 1_000_000;
  const total = prompt + completion;
  if (calls > Number.MAX_SAFE_INTEGER || !Number.isFinite(total) || total > Number.MAX_SAFE_INTEGER / 100) return null;
  return { calls, prompt, completion, total };
}
