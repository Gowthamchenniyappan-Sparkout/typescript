"use strict";
function processValue(value) {
    if (typeof value === "string") {
        return value.length;
    }
    else {
        return value * value;
    }
}
console.log(processValue("Hello"));
console.log(processValue(5));
