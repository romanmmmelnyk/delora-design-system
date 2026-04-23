/**
 * Ensures only one date/time picker is open at a time.
 */
const pickers = new Map();
let idCounter = 0;

export function usePickerSingleton() {
  const id = `picker-${++idCounter}`;

  const register = (closeFn) => {
    pickers.set(id, closeFn);
  };

  const unregister = () => {
    pickers.delete(id);
  };

  const closeOthers = () => {
    pickers.forEach((close, key) => {
      if (key !== id) close();
    });
  };

  return { id, register, unregister, closeOthers };
}
