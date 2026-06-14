function display(result) {
    console.log(result);
}

function addNumbers(a, b, callback) {
    callback(a + b);
}

addNumbers(10, 20, display);

const promise = new Promise((resolve) => {
    resolve("Promise Success");
});

promise.then(result => console.log(result));

async function greeting() {
    return "Hello Async";
}

greeting().then(result => console.log(result));

function* generator() {
    yield 1;
    yield 2;
    yield 3;
}

const gen = generator();

console.log(gen.next().value);
console.log(gen.next().value);
console.log(gen.next().value);