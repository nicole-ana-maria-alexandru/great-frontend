/*
? The Function.prototype.call() method calls the function with a given this value and arguments provided individually.

? Source: Function.prototype.call() - JavaScript | MDN

? Implement your own Function.prototype.call without calling the native call method. 
? To avoid overwriting the actual Function.prototype.call, implement the function as Function.prototype.myCall.
*/

//!PROVIDED CODE SNIPPET AND SOLUTIONS

// ! OPTION 1

/*
  @param {any} thisArg
  @param {...*} argArray
  @return {any}
 */
Function.prototype.myCall = function (thisArg, ...argArray) {

  //option 1 - this.bind(thisArg) returns a new function that has its this permanently set to thisArg & Then we immediately call it with (...argArray)
    return this.bind(thisArg)(...argArray);
};

// ! OPTION 2

/*
  @param {any} thisArg
  @param {...*} argArray
  @return {any}
 */
Function.prototype.myCall = function (thisArg, ...argArray) {
  return this.apply(thisArg, argArray);
};

/*
* 🧱 Step-by-step:

Again, this is the function we want to run.

We use apply() instead of call().

Since apply() expects arguments as an array, we just pass argArray.
*/

/*
* ✅ Summary (for beginners)

This approach just converts the call()-style arguments into the apply() format.

It’s basically a one-liner: reuse apply to do what call does.

Easiest, but it depends on another built-in method (apply), so it’s not truly from scratch.
*/


// ! OPTION 3 - This is the manual version — it’s how call() really works internally.

/*
Another approach is to create a Symbol and add it as a property to a newly-created Object with thisArg bound to it. 
This is very similar to one of the solutions to the Function.prototype.bind question.

*/

/*
  @param {any} thisArg
  @param {...*} argArray
  @return {any}
 */
Function.prototype.myCall = function (thisArg, ...argArray) {
  const sym = Symbol();              // create a unique property name
  const wrapperObj = Object(thisArg); // convert primitives to an object

  // attach the function to the object temporarily
  Object.defineProperty(wrapperObj, sym, {
    enumerable: false,
    value: this,
  });

  // call the function (this === wrapperObj)
  const result = wrapperObj[sym](...argArray);

  // cleanup
  delete wrapperObj[sym];

  return result;
};

/*
* 🧱 Step-by-step:

1. Create a unique key

    Using Symbol() ensures no name collisions (we won’t overwrite an existing property).

2. Ensure thisArg is an object

    If it’s a primitive like "hello" or 42, Object(thisArg) wraps it into a corresponding object (new String("hello"), new Number(42)).

3. Temporarily attach the function

    wrapperObj[sym] = this;

    Now we can call it like:

    wrapperObj[sym](...args);

    When called this way, this inside the function becomes wrapperObj.

4. Delete the temporary property

    To clean up and not mutate the object permanently.

5. Return the result

    Just like normal call() would.

* ✅ Summary (for beginners)

We “trick” JavaScript into using a different this by temporarily attaching the function to that object.

Using a Symbol keeps it safe and avoids property name conflicts.

This is the truest, low-level reimplementation of call() — no shortcuts.
*/
