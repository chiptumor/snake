enum Class {
    Blank = "blank",
    Snake = "snake",
    Apple = "apple"
}

enum Direction {
    Up, Left, Down, Right
}

class Snake {
    direction: Direction;

    constructor () {
        this.direction = Direction.Right;

        // where i left off
    }
}

window.addEventListener("load", () => {
    // setup grid
    const canvas = document.getElementById("canvas");

    const size = 10;
    const arr = Array(size);
    
    arr.forEach(() => 
        canvas.replaceChildren(arr.map(() => {
            const el = document.createElement("div");
            el.replaceChildren(arr.map(() => document.createElement("div")));
            return el;
        }))
    );

    const coord = ([x, y]: [x: number, y: number])
        => canvas.children[x].children[y];

    function spawnApple() {
        const tiles = document.getElementsByClassName(Class.Blank);
        const tile = tiles[Math.floor(Math.random() * tiles.length)];
        tile.className = Class.Apple;
    }
});
