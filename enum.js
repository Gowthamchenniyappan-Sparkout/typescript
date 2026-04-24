"use strict";
var Direction;
(function (Direction) {
    Direction[Direction["Up"] = 0] = "Up";
    Direction[Direction["Down"] = 1] = "Down";
    Direction[Direction["Left"] = 2] = "Left";
    Direction[Direction["Right"] = 3] = "Right";
})(Direction || (Direction = {}));
function move(direction) {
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
