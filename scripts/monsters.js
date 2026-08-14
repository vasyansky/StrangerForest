let monstersCount = dataFromSettings.monsters;
let monsterChanceToSleep = 10;
let monsterChanceToAwake = 20;
let monsterChanceToChangeDir = 40;
const monsterImage = {
  path: "./assets/imgs/monster.png",
  object: null,
  pathEyes: "./assets/imgs/monster-eyes.png",
  objectEyes: null
};
function generateMonsters() {
  for (let i = 0; i < monstersCount; i++) {
    let monster = {
      col: randomCol(),
      row: randomRow(),
      dir: ["N", "E", "S", "W"][Math.floor(Math.random() * 4)],
      speed: 100,
      isSleep: false,
      isHunting: false,
      huntingTarget: null,
      isBloodTrailing: false
    };
    monsters.push(monster)
  }
}
let globalTimerForStressIncrease = null;
function drawMonsters(player, cb1, cb2) {
  if (monsters.length === 0)
    return;
  monsters.forEach(monster => {
    if (forestMap.grid[monster.row][monster.col].isLight || forestMap.grid[monster.row][monster.col].isSight) {
      if (checkIfMonsterInPlayerSight(monster, player)) {
        ctx.drawImage(monsterImage.object, monster.col * forestMap.tileSize, monster.row * forestMap.tileSize, forestMap.tileSize, forestMap.tileSize);
        if (globalTimerForStressIncrease === null) {
          globalTimerForStressIncrease = setTimeout(() => {
            if (player.group.length > 0) {
              player.group.forEach(id => {
                let hmn = humans.find(a => a.id === id);
                if (hmn)
                  hmn.stress += dataFromSettings.stressIncreaser / 2 * 2;
                if (hmn && hmn.stress >= 100) {
                  cb2(hmn.col * forestMap.tileSize + forestMap.tileSize / 4, hmn.row * forestMap.tileSize + forestMap.tileSize / 4);
                  notifyMonstersAboutNoise({
                    col: hmn.col,
                    row: hmn.row,
                    radius: player.radiusScream
                  })
                }
              })
            }
            player.stress += dataFromSettings.stressIncreaser / 2;
            cb1();
            globalTimerForStressIncrease = null
          }, 1e3)
        }
      } else if (dataFromSettings.isStressReduction) {
        if (globalTimerForStressIncrease === null) {
          globalTimerForStressIncrease = setTimeout(() => {
            if (player.group.length > 0) {
              player.group.forEach(id => {
                let hmn = humans.find(a => a.id === id);
                if (hmn)
                  hmn.stress -= dataFromSettings.stressIncreaser / 10 * 0.5;
                if (hmn.stress < 0) hmn.stress = 0
                if (hmn && hmn.stress >= 100) {
                  cb2(hmn.col * forestMap.tileSize + forestMap.tileSize / 4, hmn.row * forestMap.tileSize + forestMap.tileSize / 4);
                  notifyMonstersAboutNoise({
                    col: hmn.col,
                    row: hmn.row,
                    radius: player.radiusScream
                  })
                }
              })
            }
            player.stress -= dataFromSettings.stressIncreaser / 10 * 0.5;
            if (player.stress < 0) player.stress = 0
            cb1();
            globalTimerForStressIncrease = null
          }, 1e3)
        }
      }
    } else if (forestMap.grid[monster.row][monster.col].isFog || forestMap.grid[monster.row][monster.col].isVisited) {
      if (checkIfMonsterInPlayerSight(monster, player)) {
        ctx.drawImage(monsterImage.objectEyes, monster.col * forestMap.tileSize, monster.row * forestMap.tileSize, forestMap.tileSize, forestMap.tileSize);
        if (globalTimerForStressIncrease === null) {
          globalTimerForStressIncrease = setTimeout(() => {
            if (player.group.length > 0) {
              player.group.forEach(id => {
                let hmn = humans.find(a => a.id === id);
                if (hmn)
                  hmn.stress += dataFromSettings.stressIncreaser / 10 * 2;
                if (hmn && hmn.stress >= 100) {
                  cb2(hmn.col * forestMap.tileSize + forestMap.tileSize / 4, hmn.row * forestMap.tileSize + forestMap.tileSize / 4);
                  notifyMonstersAboutNoise({
                    col: hmn.col,
                    row: hmn.row,
                    radius: player.radiusScream
                  })
                }
              })
            }
            player.stress += dataFromSettings.stressIncreaser / 10;
            cb1();
            globalTimerForStressIncrease = null
          }, 1e3)
        }
      } else if (dataFromSettings.isStressReduction) {
        if (globalTimerForStressIncrease === null) {
          globalTimerForStressIncrease = setTimeout(() => {
            if (player.group.length > 0) {
              player.group.forEach(id => {
                let hmn = humans.find(a => a.id === id);
                if (hmn)
                  hmn.stress -= dataFromSettings.stressIncreaser / 10 * 0.5;
                  if (hmn.stress < 0) hmn.stress = 0
                if (hmn && hmn.stress >= 100) {
                  cb2(hmn.col * forestMap.tileSize + forestMap.tileSize / 4, hmn.row * forestMap.tileSize + forestMap.tileSize / 4);
                  notifyMonstersAboutNoise({
                    col: hmn.col,
                    row: hmn.row,
                    radius: player.radiusScream
                  })
                }
              })
            }
            player.stress -= dataFromSettings.stressIncreaser / 10 * 0.5;
            if (player.stress < 0) player.stress = 0
            cb1();
            globalTimerForStressIncrease = null
          }, 1e3)
        }
      }
    }
  })
}
function checkIfMonsterInPlayerSight(monster, player) {
  if (player.dir === "N") {
    if (monster.col >= player.col - player.radiusSight && monster.col <= player.col + player.radiusSight && monster.row >= player.row - player.radiusSight && monster.row <= player.row)
      return true;
    else
      return false
  } else if (player.dir === "S") {
    if (monster.col >= player.col - player.radiusSight && monster.col <= player.col + player.radiusSight && monster.row >= player.row && monster.row <= player.row + player.radiusSight)
      return true;
    else
      return false
  } else if (player.dir === "E") {
    if (monster.col >= player.col && monster.col <= player.col + player.radiusSight && monster.row >= player.row - player.radiusSight && monster.row <= player.row + player.radiusSight)
      return true;
    else
      return false
  } else if (player.dir === "W") {
    if (monster.col >= player.col - player.radiusSight && monster.col <= player.col && monster.row >= player.row - player.radiusSight && monster.row <= player.row + player.radiusSight)
      return true;
    else
      return false
  }
}
let globalTimerForMonsters = null;
function moveMonsters() {
  if (globalTimerForMonsters === null) {
    globalTimerForMonsters = setInterval(() => {
      monsters.forEach(monster => {
        if (monster.isBloodTrailing) {
          bloodDetector(monster);
          return
        }
        if (monster.isHunting) {
          if (monster.col === monster.huntingTarget.col && monster.row === monster.huntingTarget.row)
            monster.isHunting = false;
          if (Math.abs(monster.col - monster.huntingTarget.col) > 0)
            monster.col -= (monster.col - monster.huntingTarget.col) / Math.abs(monster.col - monster.huntingTarget.col);
          if (Math.abs(monster.row - monster.huntingTarget.row) > 0)
            monster.row -= (monster.row - monster.huntingTarget.row) / Math.abs(monster.row - monster.huntingTarget.row);
          return
        }
        if (!monster.isSleep)
          monster.isSleep = Math.floor(Math.random() * 100) + 1 <= monsterChanceToSleep ? true : false;
        if (monster.isSleep)
          monster.isSleep = Math.floor(Math.random() * 100) + 1 <= monsterChanceToAwake ? false : true;
        if (Math.floor(Math.random() * 100) + 1 <= monsterChanceToChangeDir ? true : false)
          monster.dir = ["N", "E", "S", "W"][Math.floor(Math.random() * 4)];
        if (monster.dir === "N")
          monster.row -= 1;
        else if (monster.dir === "E")
          monster.col += 1;
        else if (monster.dir === "S")
          monster.row += 1;
        else if (monster.dir === "W")
          monster.col -= 1;
        moveCheckerMapBorders(monster);
        checkIfMonsterAttackHuman()
      })
    }, dataFromSettings.speedMonsters)
  }
}
function checkIfMonsterAttackHuman() {
  let humanCoordArr = [];
  let monsterCoordArr = [];
  humans.forEach(h => {
    humanCoordArr.push({
      col: h.col,
      row: h.row,
      id: h.id
    })
  });
  monsters.forEach(m => {
    monsterCoordArr.push({
      col: m.col,
      row: m.row
    })
  });
  humanCoordArr.forEach(h => {
    for (let i = 0; i < monsterCoordArr.length; i++) {
      if (monsterCoordArr[i].col === h.col && monsterCoordArr[i].row === h.row) {
        humans = humans.filter(hmn => hmn.id !== h.id);
        player.group = player.group.filter(id => id !== h.id);
        removePersonFromSquadUI(h.id);
        player.speed = player.speedOriginal + player.speedOriginal * player.group.length;
        break
      }
    }
  })
}
function notifyMonstersAboutNoise(noiseObject) {
  monsters.forEach(monster => {
    if (noiseObject.radius >= Math.sqrt((monster.col - noiseObject.col) ** 2 + (monster.row - noiseObject.row) ** 2)) {
      monster.isHunting = true;
      monster.isSleep = false;
      monster.huntingTarget = {
        col: noiseObject.col,
        row: noiseObject.row
      }
    }
  })
}
function bloodDetector(monster) {
  if (monster.row - 1 >= 0 && forestMap.grid[monster.row - 1][monster.col].isBlood)
    monster.dir = "N";
  if (monster.row + 1 < forestMap.rows && forestMap.grid[monster.row + 1][monster.col].isBlood)
    monster.dir = "S";
  if (monster.col - 1 >= 0 && forestMap.grid[monster.row][monster.col - 1].isBlood)
    monster.dir = "W";
  if (monster.col + 1 < forestMap.cols && forestMap.grid[monster.row][monster.col + 1].isBlood)
    monster.dir = "E";
  if (monster.dir === "N")
    monster.row -= 1;
  else if (monster.dir === "E")
    monster.col += 1;
  else if (monster.dir === "S")
    monster.row += 1;
  else if (monster.dir === "W")
    monster.col -= 1
}
