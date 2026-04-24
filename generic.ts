function identity<T>(value: T): T {
  return value;
}

identity<string>("Hello");
identity<number>(10);

console.log(identity(true));          
console.log(identity([1, 2, 3]));     
console.log(identity({ name: "Gowtham" })); 