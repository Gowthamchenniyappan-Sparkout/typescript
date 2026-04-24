enum Direction {
  Up,
  Down,
  Left,
  Right
}

function move(direction: Direction): string {
  switch (direction) {
    case Direction.Up:
      return "Moving Up";
    case Direction.Down:
      return "Moving Down";
    case Direction.Left:
      return "Moving Left";
    case Direction.Right:
      return "Moving Right";
    default:
      return "Invalid";
  }
}

console.log(move(Direction.Up));
console.log(move(Direction.Down));
console.log(move(Direction.Left));
console.log(move(Direction.Right));