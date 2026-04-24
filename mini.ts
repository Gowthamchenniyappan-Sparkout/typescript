interface User {
  name: string;
  email: string;
  isActive: boolean;
}

let users: User[] = [];

function addUser(user: User): void {
  users.push(user);
}

function getActiveUsers(): User[] {
  return users.filter(user => user.isActive);
}

function printUsers(): void {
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