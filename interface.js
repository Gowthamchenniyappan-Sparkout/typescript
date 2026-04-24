"use strict";
function checkResult(student) {
    return student.mark >= 50 ? "Pass" : "Fail";
}
const student1 = { name: "Gowtham", mark: 75 };
const student2 = { name: "Ram", mark: 40 };
console.log(student1.name, ":", checkResult(student1));
console.log(student2.name, ":", checkResult(student2));
