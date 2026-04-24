"use strict";
function identity(value) {
    return value;
}
identity("Hello");
identity(10);
console.log(identity(true));
console.log(identity([1, 2, 3]));
console.log(identity({ name: "Gowtham" }));
