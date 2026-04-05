const DEFAULT_DELAY = 700;

function withDelay(result, delay = DEFAULT_DELAY) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(result);
    }, delay);
  });
}

export function mockCreateTransaction(transaction) {
  return withDelay({ ...transaction });
}

export function mockUpdateTransaction(id, updates) {
  return withDelay({ id, updates: { ...updates } });
}

export function mockDeleteTransaction(id) {
  return withDelay({ id });
}
