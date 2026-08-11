const forestMap = {
    cols: 42,
    rows: 22,
    tileSize: 30,
    percTrees: 33,
    grid: []
};
let forestTileSet = ["grass", "wall"];
let tileSet = {
    grass: {
        path: "./assets/imgs/grass.png",
        object: null
    },
    "grass-fog": {
        path: "./assets/imgs/fog.png",
        object: null
    },
    "grass-visited": {
        path: "./assets/imgs/grass-visited.png",
        object: null
    },
    "grass-light": {
        path: "./assets/imgs/grass-light.png",
        object: null
    },
    wall: {
        path: "./assets/imgs/tree.png",
        object: null
    },
    "wall-fog": {
        path: "./assets/imgs/fog.png",
        object: null
    },
    "wall-visited": {
        path: "./assets/imgs/tree-visited.png",
        object: null
    },
    "wall-light": {
        path: "./assets/imgs/tree-light.png",
        object: null
    },
    "grass-escape": {
        path: "./assets/imgs/grass-escape.png",
        object: null
    },
    "grass-escape-fog": {
        path: "./assets/imgs/fog.png",
        object: null
    },
    "grass-escape-visited": {
        path: "./assets/imgs/grass-escape-visited.png",
        object: null
    },
    "grass-escape-light": {
        path: "./assets/imgs/grass-escape-light.png",
        object: null
    }
};
function setupCanvas() {
    console.log(`setupCanvas cols:${forestMap.cols} rows:${forestMap.rows} tile:${forestMap.tileSize}px`);
    canvas.setAttribute("width", `${forestMap.cols * forestMap.tileSize}px`);
    canvas.setAttribute("height", `${forestMap.rows * forestMap.tileSize}px`)
}
function setupMapFromSettings() {
    forestMap.cols = dataFromSettings.cols;
    forestMap.rows = dataFromSettings.rows;
    forestMap.tileSize = dataFromSettings.tileSize;
    forestMap.percTrees = dataFromSettings.walls;
    console.log("update Forest Map", forestMap)
}
function generateMap() {
    for (let y = 0; y < forestMap.rows; y++) {
        forestMap.grid.push([]);
        for (let x = 0; x < forestMap.cols; x++) {
            let tile = {
                row: y,
                col: x,
                t: randomTileWithPercentTrees(forestMap.percTrees),
                isVisited: false,
                isFog: true,
                isLight: false,
                isSight: false,
                isBlood: false
            };
            if (tile.col === player.col && tile.row === player.row)
                tile.t = "grass";
            forestMap.grid[y].push(tile)
        }
    }
    forestMap.grid.forEach(y => {
        y.forEach(x => {
            if (x.t === "wall") {
                x.t = Boolean(Math.floor(Math.random() * 2)) ? "wall" : "grass"
            }
        })
    })
}
function randomTile() {
    return forestTileSet[Math.floor(Math.random() * forestTileSet.length)]
}
function randomTileWithPercentTrees(percent) {
    let rnd = Math.random() * 100;
    if (rnd <= percent)
        return "wall";
    else
        return "grass"
}
function drawMap() {
    let suffix = "-fog";
    for (let y = 0; y < forestMap.rows; y++) {
        for (let x = 0; x < forestMap.cols; x++) {
            if (forestMap.grid[y][x].isLight)
                suffix = "-light";
            else if (forestMap.grid[y][x].isSight)
                suffix = "";
            else if (forestMap.grid[y][x].isVisited)
                suffix = "-visited";
            ctx.drawImage(tileSet[forestMap.grid[y][x].t + suffix].object, x * forestMap.tileSize, y * forestMap.tileSize, forestMap.tileSize, forestMap.tileSize);
            suffix = "-fog"
        }
    }
}
function markVisited(colC, rowC) {
    let arr = [[colC - 1, rowC - 1], [colC, rowC - 1], [colC + 1, rowC - 1], [colC - 1, rowC], [colC, rowC], [colC + 1, rowC], [colC - 1, rowC + 1], [colC, rowC + 1], [colC + 1, rowC + 1]];
    arr = arr.filter(coord => {
        if (coord[0] < 0 || coord[1] < 0)
            return false;
        if (coord[0] >= forestMap.cols || coord[1] >= forestMap.rows)
            return false;
        else
            return true
    });
    arr.forEach(coord => {
        forestMap.grid[coord[1]][coord[0]].isFog = false;
        forestMap.grid[coord[1]][coord[0]].isVisited = true
    })
}
function markLighted(colC, rowC, dir) {
    markNotLighted();
    let arr = [];
    if (dir === "E")
        arr = [[colC + 1, rowC], [colC + 2, rowC], [colC + 3, rowC]];
    if (dir === "W")
        arr = [[colC - 1, rowC], [colC - 2, rowC], [colC - 3, rowC]];
    if (dir === "N")
        arr = [[colC, rowC - 1], [colC, rowC - 2], [colC, rowC - 3]];
    if (dir === "S")
        arr = [[colC, rowC + 1], [colC, rowC + 2], [colC, rowC + 3]];
    arr = arr.filter(coord => {
        if (coord[0] < 0 || coord[1] < 0)
            return false;
        if (coord[0] >= forestMap.cols || coord[1] >= forestMap.rows)
            return false;
        else
            return true
    });
    arr.forEach(coord => {
        forestMap.grid[coord[1]][coord[0]].isFog = false;
        forestMap.grid[coord[1]][coord[0]].isVisited = true;
        forestMap.grid[coord[1]][coord[0]].isLight = true
    })
}
function markNotLighted() {
    forestMap.grid.forEach(row => row.forEach(cell => cell.isLight = false))
}
function markSight(colC, rowC, dir) {
    markNotSight();
    let arr = [];
    if (dir === "E")
        arr = [[colC, rowC - 1], [colC + 1, rowC - 1], [colC, rowC], [colC + 1, rowC], [colC, rowC + 1], [colC + 1, rowC + 1]];
    if (dir === "W")
        arr = [[colC - 1, rowC - 1], [colC, rowC - 1], [colC - 1, rowC], [colC, rowC], [colC - 1, rowC + 1], [colC, rowC + 1]];
    if (dir === "N")
        arr = [[colC - 1, rowC - 1], [colC, rowC - 1], [colC + 1, rowC - 1], [colC - 1, rowC], [colC, rowC], [colC + 1, rowC]];
    if (dir === "S")
        arr = [[colC - 1, rowC], [colC, rowC], [colC + 1, rowC], [colC - 1, rowC + 1], [colC, rowC + 1], [colC + 1, rowC + 1]];
    arr = arr.filter(coord => {
        if (coord[0] < 0 || coord[1] < 0)
            return false;
        if (coord[0] >= forestMap.cols || coord[1] >= forestMap.rows)
            return false;
        else
            return true
    });
    arr.forEach(coord => {
        forestMap.grid[coord[1]][coord[0]].isFog = false;
        forestMap.grid[coord[1]][coord[0]].isVisited = true;
        forestMap.grid[coord[1]][coord[0]].isSight = true
    })
}
function markNotSight() {
    forestMap.grid.forEach(row => row.forEach(cell => cell.isSight = false))
}
function getColFromX(x) {
    return Math.floor(x / forestMap.tileSize)
}
function getRowFromY(y) {
    return Math.floor(y / forestMap.tileSize)
}
function randomCol() {
    return Math.floor(Math.random() * forestMap.cols)
}
function randomColX() {
    return randomCol() * forestMap.tileSize
}
function randomRow() {
    return Math.floor(Math.random() * forestMap.rows)
}
function randomRowY() {
    return randomRow() * forestMap.tileSize
}
function checkMazeOfWinPath(mazeMap, playerCol, playerRow, winCol, winRow, blockTileName = "wall") {
    console.log(playerCol, playerRow, winCol, winRow);
    console.log(mazeMap);
    let mazeForTest = [];
    for (let row = 0; row < mazeMap.length; row++) {
        mazeForTest.push([]);
        for (let col = 0; col < mazeMap[row].length; col++) {
            if (mazeMap[row][col].t.startsWith(blockTileName))
                mazeForTest[row].push("█");
            else
                mazeForTest[row].push(" ")
        }
    }
    console.log(mazeForTest);
    mazeForTest[playerRow][playerCol] = "p";
    mazeForTest[winRow][winCol] = "w";
    checkMaze_print(mazeForTest);
    checkMaze_flood(mazeForTest, playerCol, playerRow);
    checkMaze_print(mazeForTest);
    let result = checkMaze_afterFlood(mazeForTest, playerCol, playerRow, winCol, winRow);
    if (result.isWinFlooded === false) {
        result.pathCoords.forEach(coord => {
            mazeMap[coord[0]][coord[1]].t = "grass";
            mazeForTest[coord[0]][coord[1]] = "#"
        });
        checkMaze_print(mazeForTest)
    }
}
function checkMaze_flood(maze, pCol, pRow) {
    let neighbors = checkMaze_listOfNeighborCells(maze, pCol, pRow);
    for (let i = 0; i < neighbors.length; i++) {
        let nb = neighbors[i];
        if (maze[nb.row][nb.col] === " " || maze[nb.row][nb.col] === "w" || maze[nb.row][nb.col] === "p") {
            maze[nb.row][nb.col] = "~";
            checkMaze_flood(maze, nb.col, nb.row)
        }
    }
}
function checkMaze_listOfNeighborCells(mazeMap, currCol, currRow) {
    let arr = [];
    if (currRow - 1 >= 0 && currRow - 1 < mazeMap.length)
        arr.push({
            col: currCol,
            row: currRow - 1
        });
    if (currCol + 1 >= 0 && currCol + 1 < mazeMap[currRow].length)
        arr.push({
            col: currCol + 1,
            row: currRow
        });
    if (currRow + 1 >= 0 && currRow + 1 < mazeMap.length)
        arr.push({
            col: currCol,
            row: currRow + 1
        });
    if (currCol - 1 >= 0 && currCol - 1 < mazeMap[currRow].length)
        arr.push({
            col: currCol - 1,
            row: currRow
        });
    return arr
}
function checkMaze_afterFlood(maze, playerCol, playerRow, winCol, winRow) {
    let pathCoords = [];
    let isWinFlooded = true;
    if (maze[winRow][winCol] === "w")
        isWinFlooded = false;
    if (isWinFlooded === false) {
        let minDistanceY = winRow - playerRow;
        let minDistanceX = winCol - playerCol;
        let closestRow = playerRow;
        let closestCol = playerCol;
        for (let r = 0; r < maze.length; r++) {
            for (let c = 0; c < maze[r].length; c++) {
                if (maze[r][c] === "~") {
                    if (Math.abs(r - winRow) < minDistanceY && Math.abs(c - winCol) < minDistanceX) {
                        closestRow = r;
                        closestCol = c;
                        minDistanceY = Math.abs(r - winRow);
                        minDistanceX = Math.abs(c - winCol)
                    }
                }
            }
        }
        console.log(closestCol, closestRow, winCol, winRow);
        while (closestCol !== winCol) {
            pathCoords.push([closestRow, ++closestCol]);
            console.log(closestCol)
        }
        while (closestRow !== winRow) {
            pathCoords.push([closestRow > winRow ? --closestRow : ++closestRow, closestCol])
        }
    }
    return {
        isWinFlooded: isWinFlooded,
        pathCoords: pathCoords
    }
}
function checkMaze_print(maze) {
    console.log(maze.reduce((str, row) => {
            str += row.join("") + "\n";
            return str
        }, ""))
}
function findFreeCellsAround(col, row) {
    let arr = [];
    if (row - 1 >= 0 && forestMap.grid[row - 1][col].t.startsWith("grass"))
        arr.push({
            col: col,
            row: row - 1
        });
    if (col - 1 >= 0 && forestMap.grid[row][col - 1].t.startsWith("grass"))
        arr.push({
            col: col - 1,
            row: row
        });
    if (col + 1 < forestMap.cols && forestMap.grid[row][col + 1].t.startsWith("grass"))
        arr.push({
            col: col + 1,
            row: row
        });
    if (row + 1 < forestMap.rows && forestMap.grid[row + 1][col].t.startsWith("grass"))
        arr.push({
            col: col,
            row: row + 1
        });
    return arr
}
function calcDirForAByB(a, b) {
    if (b.col > a.col)
        return "E";
    else if (b.col < a.col)
        return "W";
    else if (b.row > a.row)
        return "S";
    else if (b.row < a.row)
        return "N";
    else
        return "N"
}
