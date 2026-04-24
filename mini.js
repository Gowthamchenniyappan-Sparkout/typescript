"use strict";
let users = [];
function addUser(user) {
    users.push(user);
}
function getActiveUsers() {
    return users.filter(user => user.isActive);
}
function printUsers() {
    users.forEach(user => {
        console.log(`${user.name} - ${user.email} - ${user.isActive}`);
    });
}
addUser({ name: "Gowtham", email: "gowtham@gmail.com", isActive: true });
addUser({ name: "Ram", email: "ram@gmail.com", isActive: false });
addUser({ name: "Arun", email: "arun@gmail.com", isActive: true });
console.log("All Users:");
printUsers();
console.log("\nActive Users:");
console.log(getActiveUsers());
