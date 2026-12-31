# Number Checker

A JavaScript exercise that describes an integer or number by returning boolean properties for its sign and parity.

## Functions

The implementation should provide these functions:

| Function | Description |
| --- | --- |
| `isPositive(number)` | Returns `true` when the number is greater than `0`. |
| `isNegative(number)` | Returns `true` when the number is less than `0`. |
| `isZero(number)` | Returns `true` when the number is exactly `0`. |
| `isEven(number)` | Returns `true` when the number is even. |
| `describeNumber(number)` | Returns an object containing `positive`, `negative`, `zero`, `even`, and `odd` properties. |

Each checker function should return a boolean, and `describeNumber` should return a new object.

## Example

Add the implementation to `index.js`, then run it with Node.js:

```javascript
console.log(describeNumber(8));
console.log(describeNumber(-3));
console.log(describeNumber(0));
console.log(describeNumber(7));
```

Expected output:

```text
{ positive: true, negative: false, zero: false, even: true, odd: false }
{ positive: false, negative: true, zero: false, even: false, odd: true }
{ positive: false, negative: false, zero: true, even: true, odd: false }
{ positive: true, negative: false, zero: false, even: false, odd: true }
```

## Requirements

- [Node.js](https://nodejs.org/) 18 or later
- A terminal

## Run the Code

1. Clone the repository:

   ```bash
   git clone https://github.com/Fafali1234557/Number-Checker.git
   cd Number-Checker
   ```

2. Put the JavaScript implementation and the example calls in `index.js`.

3. Run the program:

   ```bash
   node index.js
   ```
https://roadmap.sh/projects/js-number-checker