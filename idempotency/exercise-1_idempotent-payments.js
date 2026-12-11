// # Software Engineering Fundamentals
//
// ## Idempotency
//
// ### Exercise 1: Idempotent payments
//
// Question: when a client retries a payment with the same key, how do you
// return the saved result and avoid charging the customer twice?
//
// Expected console output:
//   { status: 'charged', amount: 50 }
//   { status: 'charged', amount: 50 }
//   { status: 'charged', amount: 20 }
//   charges: 2

const processedPayments = new Map();
let charges = 0;

const processPayment = (processedPayments, key, amount) => {
  if (!processedPayments.has(key)) {
    const payment = { status: "charged", amount };
    processedPayments.set(key, payment);

    charges++;
  }

  return processedPayments.get(key);
};

console.log(processPayment(processedPayments, "abc", 50));
console.log(processPayment(processedPayments, "abc", 50));
console.log(processPayment(processedPayments, "xyz", 20));
console.log("charges:", charges);
