function sumArray(arr: number[]): number {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }

  return sum;
}

const result = sumArray([10, 20, 30, 40]);

console.log("Sum is:", result);