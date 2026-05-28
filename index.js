// ===============================
// STRING FUNCTIONS
// ===============================

// Reverse a string
function reverseString(str) {
    let reversed = "";

    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    return reversed;
}

// Count characters
function countCharacters(str) {
    return str.length;
}

// Capitalize first letter of each word
function capitalizeWords(sentence) {
    let result = "";

    sentence = sentence.toLowerCase();

    for (let i = 0; i < sentence.length; i++) {
        if (i === 0) {
            result += sentence[i].toUpperCase();
        } else if (sentence[i - 1] === " ") {
            result += sentence[i].toUpperCase();
        } else {
            result += sentence[i];
        }
    }

    return result;
}


// ===============================
// ARRAY FUNCTIONS
// ===============================

// Find maximum
function findMax(arr) {
    let max = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }

    return max;
}

// Find minimum
function findMin(arr) {
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return min;
}

// Sum of array
function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}

// Filter array (example: values > 10)
function filterArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > 10) {
            result.push(arr[i]);
        }
    }

    return result;
}


// ===============================
// MATHEMATICAL FUNCTIONS
// ===============================

// Factorial
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

// Prime check
function isPrime(n) {
    if (n <= 1) return false;

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

// Fibonacci sequence
function fibonacci(n) {
    let a = 0;
    let b = 1;
    let sequence = [];

    if (n >= 1) sequence.push(a);
    if (n >= 2) sequence.push(b);

    for (let i = 3; i <= n; i++) {
        let c = a + b;
        sequence.push(c);
        a = b;
        b = c;
    }

    return sequence;
}


// ===============================
// TEST CALLS (optional)
// ===============================

console.log(reverseString("hello"));
console.log(countCharacters("hello world"));
console.log(capitalizeWords("hello world from js"));

console.log(findMax([3, 5, 1, 9]));
console.log(findMin([3, 5, 1, 9]));
console.log(sumArray([1, 2, 3, 4]));
console.log(filterArray([5, 12, 18, 3, 25]));

console.log(factorial(5));
console.log(isPrime(7));
console.log(fibonacci(7));