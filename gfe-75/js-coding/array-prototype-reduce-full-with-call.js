// 1️⃣ Define the polyfill
Array.prototype.myReduce = function (callbackFn, initialValue) {
  const noInitialValue = initialValue === undefined;
  const len = this.length;

  if (noInitialValue && len === 0) {
    throw new TypeError('Reduce of empty array with no initial value');
  }

  let acc = noInitialValue ? this[0] : initialValue;
  let startingIndex = noInitialValue ? 1 : 0;

  for (let k = startingIndex; k < len; k++) {
    if (Object.hasOwn(this, k)) {
      acc = callbackFn(acc, this[k], k, this);
    }
  }

  return acc;
};

// 2️⃣ Use it like the real reduce
const arr = [1, 2, 3, 4];
const product = arr.myReduce((acc, val) => acc * val, 1);
console.log(product); // → 24

const sum = arr.myReduce((acc, val) => acc + val);
console.log(sum); // → 10

// ! IMPORTANT NOTES

/*
| Concept                          | Explanation                                                        |
| -------------------------------- | ------------------------------------------------------------------ |
| `Array.prototype.myReduce = ...` | Adds a new function to the shared array prototype                  |
| Affects all arrays               | Every array now “inherits” `myReduce`                              |
| How to call it                   | Just like the normal reduce: `arr.myReduce(fn, initialValue)`      |
| When to define it                | Before using it                                                    |
| Real-world use                   | For learning/polyfills only (don’t modify built-ins in production) |
*/