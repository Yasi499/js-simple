/*
    1. Дано двозначне число. Знайти:
    а) число десятків у ньому;
    б) число одиниць у ньому;
    в) суму його цифр;
    г) добуток його цифр.
* */

let number = Math.floor(10 + Math.random() * (100 - 10));   // 10 - 99
console.log("2 digit number: ", number);

let tens = Math.floor(number / 10);
let units = number % 10;

console.log("а) Tens: ", tens);
console.log("б) Units: ", units);
console.log("в) Sum: ", tens + units);
console.log("г) Product: ", tens * units);

/*
    2. Записати умову, яка є істинною, коли:
    а) кожне з чисел А та В більше 100;
    б) лише одне із чисел А та В парне;
    в) хоча б одне із чисел А та В позитивно;
    г) кожне із чисел А, В, С кратно трьом;
    д) тільки одне з чисел А, В та С менше 50;
    е) хоча одне з чисел А, В, С негативно.
* */

let a = Math.floor(Math.random() * 200);    // 0 - 199
let b = Math.floor(Math.random() * 200);
let c = Math.floor(Math.random() * 200);
console.log("A: ", a, " B: ", b, " C: ", c);

// а) кожне з чисел A та B більше 100
if (a > 100 && b > 100) {
    console.log("а) a and b > 100");
} else {
    console.log("а) not both > 100");
}

// б) лише одне із чисел A та B парне
if ((a % 2 === 0 && b % 2 !== 0) || (a % 2 !== 0 && b % 2 === 0)) {
    console.log("б) only one of a, b is even");
} else {
    console.log("б) not only one is even");
}

// г) кожне із чисел A, B, C кратно трьом
if (a % 3 === 0 && b % 3 === 0 && c % 3 === 0) {
    console.log("г) a, b, c are multiples of 3");
} else {
    console.log("г) not all are multiples of 3");
}

// д) тільки одне з чисел A, B та C менше 50
if ((a < 50 && b >= 50 && c >= 50) || (a >= 50 && b < 50 && c >= 50) || (a >= 50 && b >= 50 && c < 50)) {
    console.log("д) only one number < 50");
} else {
    console.log("д) not only one number < 50");
}

a = Math.floor(-10 + Math.random() * 20);    // -10 - 9
b = Math.floor(-10 + Math.random() * 20);
c = Math.floor(-10 + Math.random() * 20);
console.log("A: ", a, " B: ", b, " C: ", c);

// в) хоча б одне із чисел A та B позитивно
if (a > 0 || b > 0) {
    console.log("в) a or b positive");
} else {
    console.log("в) a and b not positive");
}

// е) хоча б одне з чисел A, B, C негативно
if (a < 0 || b < 0 || c < 0) {
    console.log("е) a, b or c negative");
} else {
    console.log("е) no negative numbers");
}
