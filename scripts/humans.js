let humansCount = dataFromSettings.monsters;
const humanImage = {
    pathFemale: "./assets/imgs/human-female.png",
    objectFemale: null,
    pathMale: "./assets/imgs/human-male.png",
    objectMale: null
};
const humanMaleNames = ["Гигачад", "Антон Сычёв", "Чад", "Ванька Ерохин", "Дима", "Семён", "kisanya69"];
const humanFemaleNames = ["Лена", "Ульяна", "Славя", "Мику", "Юля", "Женя", "Алиса Двачевская"];
function generateHumans() {
    for (let i = 0; i < humansCount; i++) {
        let human = {
            id: i,
            col: randomCol(),
            row: randomRow(),
            dir: ["N", "E", "S", "W"][Math.floor(Math.random() * 4)],
            speed: 100,
            stress: Math.floor(Math.random() * 30),
            hp: 100,
            isBleed: false,
            isPanic: false,
            isInGroup: false,
            maleOrFemale: Boolean(Math.floor(Math.random() * 2)) ? "m" : "f",
            name: ""
        };
        if (human.maleOrFemale === "m")
            human.name = shuffle(humanMaleNames)[0];
        else
            human.name = shuffle(humanFemaleNames)[0];
        humans.push(human)
    }
}
function drawHumans(player) {
    humans.forEach(human => {
        if (player.group.indexOf(human.id) > -1) {
            if (human.maleOrFemale === "m") {
                drawCommonObjectWithRotation(human.col, human.row, human.dir, humanImage.objectMale)
            } else {
                drawCommonObjectWithRotation(human.col, human.row, human.dir, humanImage.objectFemale)
            }
        } else if (forestMap.grid[human.row][human.col].isLight || forestMap.grid[human.row][human.col].isSight) {
            if (human.maleOrFemale === "m") {
                ctx.drawImage(humanImage.objectMale, human.col * forestMap.tileSize, human.row * forestMap.tileSize, forestMap.tileSize, forestMap.tileSize)
            } else {
                ctx.drawImage(humanImage.objectFemale, human.col * forestMap.tileSize, human.row * forestMap.tileSize, forestMap.tileSize, forestMap.tileSize)
            }
        }
    })
}
function moveHumansInGroup(player, playerPrevCol, playerPrevRow, playerPrevDir) {
    if (player.group.length > 0) {
        let prevDir = playerPrevDir;
        let prevCol = playerPrevCol,
        prevRow = playerPrevRow;
        let newPrevDir = "N";
        let newPrevCol = 0,
        newPrevRow = 0;
        for (let i = 0; i < player.group.length; i++) {
            let human = humans.find(h => h.id === player.group[i]);
            newPrevCol = human.col;
            newPrevRow = human.row;
            newPrevDir = human.dir;
            human.col = prevCol;
            human.row = prevRow;
            human.dir = prevDir;
            prevCol = newPrevCol;
            prevRow = newPrevRow;
            prevDir = newPrevDir;
            stepAnimation(human.col * forestMap.tileSize + forestMap.tileSize / 4, human.row * forestMap.tileSize + forestMap.tileSize / 4, false);
            notifyMonstersAboutNoise({
                col: human.col,
                row: human.row,
                radius: 1
            })
        }
    }
}
