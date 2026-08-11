let isPreIntro = true;
let preIntroHTML = document.querySelector(".preintro");
let introHTML = document.querySelector(".intro");
let introLogoHTML = document.querySelector(".intro .logo");
let introGotogameHTML = document.querySelector(".gotogame");
let isIntro = false;
let lobbyHTML = document.querySelector(".lobby");
let isLobby = false;
let isGame = false;
let isOutro = false;
let outroHTML = document.querySelector(".outro");
let settingsHTML = document.querySelector(".settings-new-game");
let settingsPlayerNameHTML = document.querySelector("#name-settings-player");
settingsPlayerNameHTML.value = shuffle(humanMaleNames)[0];
dataFromSettings.playerName = settingsPlayerNameHTML.value;
let settingsColsHTML = settingsHTML.querySelector("#map-settings-cols");
let settingsRowsHTML = settingsHTML.querySelector("#map-settings-rows");
let settingsCellInPxHTML = settingsHTML.querySelector("#map-settings-cell-in-px");
let settingsWallsHTML = settingsHTML.querySelector("#map-settings-walls");
let settingsMonstersHTML = settingsHTML.querySelector("#spawn-settings-monsters");
let settingsHumansHTML = settingsHTML.querySelector("#spawn-settings-humans");
let settingsSpeedPlayerHTML = settingsHTML.querySelector("#speed-settings-player");
let settingsSpeedMonstersHTML = settingsHTML.querySelector("#speed-settings-monsters");
let settingsStressSpeedForPersonHTML = settingsHTML.querySelector("#stress-settings");
let settingsFPSSkipFramesHTML = settingsHTML.querySelector('#fps-settings-frameskip');
let settingsStressReductionHTML = settingsHTML.querySelector('#stress-settings-reduction');
let helpHTML = document.querySelector(".help");
let uiMsgModalHTML = document.querySelector(".ui-msg-modal");
let squadColumnHTML = document.querySelector(".squad-full-col");

settingsStressReductionHTML.addEventListener("input", event => {
  let isStressReduction = null;
  if (event.target.checked) isStressReduction = true;
  else isStressReduction = false;
  dataFromSettings.isStressReduction = isStressReduction
  settingsStressReductionHTML.checked = isStressReduction
})
settingsFPSSkipFramesHTML.addEventListener("input", event => {
  let framesToSkip = null;
  if (event.target.value.trim() === "")
    framesToSkip = 0;
  else
    framesToSkip = parseInt(event.target.value);
  if (framesToSkip < 0) framesToSkip = 0;
  if (framesToSkip > 15) framesToSkip = 15;
  dataFromSettings.fpsSkip = framesToSkip;
  settingsFPSSkipFramesHTML.value = framesToSkip;
})
settingsStressSpeedForPersonHTML.addEventListener("input", event => {
  let stressS = null;
  if (event.target.value.trim() === "")
    stressS = 1;
  else
    stressS = parseInt(event.target.value);
  if (stressS < 1)
    stressS = 1;
  if (stressS > 100)
    stressS = 100;
  dataFromSettings.stressIncreaser = stressS;
  settingsStressSpeedForPersonHTML.value = stressS
});
settingsSpeedPlayerHTML.addEventListener("input", event => {
  let speed = null;
  if (event.target.value.trim() === "")
    speed = 333;
  else
    speed = parseInt(event.target.value);
  if (speed < 250)
    speed = 250;
  if (speed > 1e3)
    speed = 1e3;
  dataFromSettings.speedPlayer = speed;
  settingsSpeedPlayerHTML.value = speed
});
settingsSpeedMonstersHTML.addEventListener("input", event => {
  let speed = null;
  if (event.target.value.trim() === "")
    speed = 1e3;
  else
    speed = parseInt(event.target.value);
  if (speed < 500)
    speed = 500;
  if (speed > 3e3)
    speed = 3e3;
  dataFromSettings.speedMonsters = speed;
  settingsSpeedMonstersHTML.value = speed
});
settingsPlayerNameHTML.addEventListener("input", event => {
  let name = null;
  if (event.target.value.trim() === "")
    name = shuffle(humanMaleNames)[0];
  else
    name = event.target.value.trim();
  dataFromSettings.playerName = name;
  settingsPlayerNameHTML.value = name
});
settingsColsHTML.addEventListener("input", event => {
  let cols = null;
  if (event.target.value.trim() === "")
    cols = 42;
  else
    cols = parseInt(event.target.value);
  if (cols < 2)
    cols = 2;
  if (cols * dataFromSettings.tileSize > getScreenSize().w) {
    cols = Math.floor(getScreenSize().w / dataFromSettings.tileSize)
  }
  dataFromSettings.cols = cols;
  settingsColsHTML.value = cols
});
settingsRowsHTML.addEventListener("input", event => {
  let rows = null;
  if (event.target.value.trim() === "")
    rows = 22;
  else
    rows = parseInt(event.target.value);
  if (rows < 1)
    rows = 1;
  if (rows * dataFromSettings.tileSize > getScreenSize().hTrue) {
    rows = Math.floor(getScreenSize().hTrue / dataFromSettings.tileSize)
  }
  dataFromSettings.rows = rows;
  settingsRowsHTML.value = rows
});
settingsCellInPxHTML.addEventListener("input", event => {
  let cellpx = null;
  if (event.target.value.trim() === "")
    cellpx = 30;
  else
    cellpx = parseInt(event.target.value);
  if (cellpx < 30)
    cellpx = 30;
  if (cellpx > 60)
    cellpx = 60;
  if (cellpx * dataFromSettings.rows > getScreenSize().hTrue)
    cellpx = Math.floor(getScreenSize().hTrue / dataFromSettings.rows);
  if (cellpx * dataFromSettings.cols > getScreenSize().w)
    cellpx = Math.floor(getScreenSize().w / dataFromSettings.cols);
  dataFromSettings.tileSize = cellpx;
  settingsCellInPxHTML.value = cellpx
});
settingsWallsHTML.addEventListener("input", event => {
  let walls = null;
  if (event.target.value.trim() === "")
    walls = 0;
  else
    walls = parseInt(event.target.value);
  if (walls > 50)
    walls = 50;
  dataFromSettings.walls = walls;
  settingsWallsHTML.value = walls
});
settingsMonstersHTML.addEventListener("input", event => {
  let monsters = null;
  if (event.target.value.trim() === "")
    monsters = 0;
  else
    monsters = parseInt(event.target.value);
  if (monsters > 30)
    monsters = 30;
  dataFromSettings.monsters = monsters;
  settingsMonstersHTML.value = monsters
});
settingsHumansHTML.addEventListener("input", event => {
  let humans = null;
  if (event.target.value.trim() === "")
    humans = 0;
  else
    humans = parseInt(event.target.value);
  if (humans > 10)
    humans = 10;
  dataFromSettings.humans = humans;
  settingsHumansHTML.value = humans
});
function updateSettingsUIByData() {
  settingsPlayerNameHTML.value = dataFromSettings.playerName;
  settingsColsHTML.value = dataFromSettings.cols;
  settingsRowsHTML.value = dataFromSettings.rows;
  settingsCellInPxHTML.value = dataFromSettings.tileSize;
  settingsWallsHTML.value = dataFromSettings.walls;
  settingsMonstersHTML.value = dataFromSettings.monsters;
  settingsHumansHTML.value = dataFromSettings.humans;
  settingsSpeedPlayerHTML.value = dataFromSettings.speedPlayer;
  settingsSpeedMonstersHTML.value = dataFromSettings.speedMonsters;
  settingsStressSpeedForPersonHTML.value = dataFromSettings.stressIncreaser
  settingsFPSSkipFramesHTML.value = dataFromSettings.fpsSkip;
  settingsStressReductionHTML.checked = dataFromSettings.isStressReduction;
}
function createPlayer() {
  return {
    id: 1e3,
    col: randomCol(),
    row: randomRow(),
    x: null,
    y: null,
    dir: "E",
    box: [],
    blood: false,
    radiusSight: 7,
    radiusScream: 10,
    stress: 0,
    hp: 100,
    speed: 333,
    speedOriginal: dataFromSettings.speedPlayer,
    image: {
      path: "./assets/imgs/player.png",
      object: null
    },
    imageFlashlight: {
      path: "./assets/imgs/playerFlashlight.png",
      object: null
    },
    isFlashlight: false,
    group: [],
    name: dataFromSettings.playerName,
    maleOrFemale: "m"
  }
}
player = createPlayer();
function generatePlayerInitialPos() {
  player.col = 0;
  player.row = randomRow()
}
let winCondition = null;
const winConditionImage = {
  path: "./assets/imgs/escape.png",
  object: null
};
function generateWinCondition() {
  winCondition = {
    x: (forestMap.cols - 1) * forestMap.tileSize,
    y: randomRowY()
  };
  winCondition.col = forestMap.cols - 1;
  winCondition.row = getRowFromY(winCondition.y);
  forestMap.grid[winCondition.row][winCondition.col].t = "grass-escape"
}
function checkWinOrFail() {
  monsters.forEach(monster => {
    if (monster.col === player.col && monster.row === player.row) {
      isGameRunning = false;
      isGame = false;
      isOutro = true;
      uiMsgModal("Вы проиграли. Вам не удалось выбраться из леса, монстр настиг вас.", "outro-a")
    }
  });
  if (winCondition.col === player.col && winCondition.row === player.row) {
    isGameRunning = false;
    isGame = false;
    isOutro = true;
    let str = "";
    if (player.group.length > 0) {
      str = ` и даже спасти ${player.group.length} нежданных попутчиков, за что они вам сердечно благодарны`
    }
    uiMsgModal(`Вы выиграли. Вам удалось выбраться из леса${str}, примите поздравления!`, "outro-a")
  } else if (player.stress >= 100) {
    isGameRunning = false;
    isGame = false;
    isOutro = true;
    uiMsgModal(`Вы проиграли. "ЛУЧШЕ УЖАСНЫЙ КОНЕЦ ЧЕМ УЖАС БЕЗ КОНЦА" вопите вы, призывая монстров. Что ж, по крайней мере у кого-то сегодня в этом холодном лесу будет тёплый обед...`, "outro-a")
  }
}
let isImgsLoaded = 0;
function loadImg() {
  Object.keys(tileSet).forEach(tile => {
    tileSet[tile].object = new Image;
    tileSet[tile].object.onload = function () {
      isImgsLoaded++
    };
    tileSet[tile].object.src = tileSet[tile].path
  });
  monsterImage.object = new Image;
  monsterImage.object.onload = function () {
    isImgsLoaded++
  };
  monsterImage.object.src = monsterImage.path;
  monsterImage.objectEyes = new Image;
  monsterImage.objectEyes.onload = function () {
    isImgsLoaded++
  };
  monsterImage.objectEyes.src = monsterImage.pathEyes;
  player.image.object = new Image;
  player.image.object.onload = function () {
    isImgsLoaded++
  };
  player.image.object.src = player.image.path;
  player.imageFlashlight.object = new Image;
  player.imageFlashlight.object.onload = function () {
    isImgsLoaded++
  };
  player.imageFlashlight.object.src = player.imageFlashlight.path;
  humanImage.objectFemale = new Image;
  humanImage.objectFemale.onload = function () {
    isImgsLoaded++
  };
  humanImage.objectFemale.src = humanImage.pathFemale;
  humanImage.objectMale = new Image;
  humanImage.objectMale.onload = function () {
    isImgsLoaded++
  };
  humanImage.objectMale.src = humanImage.pathMale
}
function drawPlayer() {
  ctx.save();
  player.x = player.col * forestMap.tileSize;
  player.y = player.row * forestMap.tileSize;
  ctx.translate(player.x + forestMap.tileSize / 2, player.y + forestMap.tileSize / 2);
  let degrees = null;
  if (player.dir === "E")
    degrees = -90;
  if (player.dir === "W")
    degrees = 90;
  if (player.dir === "N")
    degrees = 180;
  if (player.dir === "S")
    degrees = 0;
  const radians = degrees * Math.PI / 180;
  ctx.rotate(radians);
  if (player.isFlashlight)
    ctx.drawImage(player.imageFlashlight.object, -forestMap.tileSize / 2, -forestMap.tileSize / 2, forestMap.tileSize, forestMap.tileSize);
  else
    ctx.drawImage(player.image.object, -forestMap.tileSize / 2, -forestMap.tileSize / 2, forestMap.tileSize, forestMap.tileSize);
  ctx.restore()
}
function drawCommonObjectWithRotation(col, row, dir, imgObj) {
  ctx.save();
  let x = col * forestMap.tileSize;
  let y = row * forestMap.tileSize;
  ctx.translate(x + forestMap.tileSize / 2, y + forestMap.tileSize / 2);
  let degrees = null;
  if (dir === "E")
    degrees = -90;
  if (dir === "W")
    degrees = 90;
  if (dir === "N")
    degrees = 180;
  if (dir === "S")
    degrees = 0;
  const radians = degrees * Math.PI / 180;
  ctx.rotate(radians);
  ctx.drawImage(imgObj, -forestMap.tileSize / 2, -forestMap.tileSize / 2, forestMap.tileSize, forestMap.tileSize);
  ctx.restore()
}
function moveChecker() {
  if (player.col < 0)
    player.col = 0;
  if (player.col === forestMap.cols)
    player.col = forestMap.cols - 1;
  if (player.row < 0)
    player.row = 0;
  if (player.row === forestMap.rows)
    player.row = forestMap.rows - 1;
  if (forestMap.grid[player.row][player.col].t.startsWith("wall")) {
    if (player.dir === "E")
      player.col -= 1;
    if (player.dir === "W")
      player.col += 1;
    if (player.dir === "N")
      player.row += 1;
    if (player.dir === "S")
      player.row -= 1
  }
  markVisited(player.col, player.row);
  if (player.isFlashlight)
    markLighted(player.col, player.row, player.dir);
  markSight(player.col, player.row, player.dir)
}
function moveCheckerMapBorders(object) {
  if (object.col < 0)
    object.col = 0;
  if (object.col === forestMap.cols)
    object.col = forestMap.cols - 1;
  if (object.row < 0)
    object.row = 0;
  if (object.row === forestMap.rows)
    object.row = forestMap.rows - 1
}
let isGameRunning = false;
let slow = 0;
function loop() {
  if (isGameRunning) {
    requestAnimationFrame(loop);
    if (++slow < dataFromSettings.fpsSkip)
      return;
    slow = 0;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawMap();
    drawMonsters(player, updateSquadUI, screamAnimation);
    drawHumans(player);
    moveChecker();
    drawPlayer();
    checkWinOrFail()
  }
}
window.addEventListener("keyup", e => {
  if (e.code === "ShiftLeft") {
    // document.querySelector(".squad-full").style.zIndex = "unset";
    document.querySelector(".squad-full").removeAttribute('style');
    // document.querySelector(".squad").style.overflow = "hidden"
    document.querySelector(".squad").removeAttribute('style')
  }
});
let globalTimerForPlayer = null;
window.addEventListener("keydown", async e => {
  if (e.code === "ShiftLeft") {
    document.querySelector(".squad-full").style.zIndex = 1;
    document.querySelector(".squad").style.overflow = "unset"
  }
  if (isPreIntro) {
    if (e.code === "Space") {
      isPreIntro = false;
      isIntro = true;
      introGotogameHTML.classList.add("gotogame-hide-anim");
      setTimeout(() => {
        preIntroHTML.classList.add("hideme");
        introGotogameHTML.classList.add("hideme");
        intro();
        audioOSTplay()
      }, 990)
    }
  } else if (isIntro) {
    if (e.code === "Space") {
      isIntro = false;
      isLobby = true;
      introGotogameHTML.classList.add("gotogame-hide-anim");
      introHTML.classList.add("global-hide-anim");
      setTimeout(() => {
        introGotogameHTML.classList.add("hideme");
        introHTML.classList.add("hideme");
        lobbyHTML.classList.remove("hideme");
        lobbyHTML.classList.add("global-show-anim");
        updateSettingsUIByData()
      }, 990)
    }
  } else if (isLobby) {
    if (e.code === "Escape") {
      closeSettings();
      closeHELP()
    }
  } else if (isGame) {
    if (e.code === "Escape") {
      closeSettings();
      closeHELP()
    }
    if (settingsHTML.classList.contains("hideme") && helpHTML.classList.contains("hideme")) {
      console.log(player.stress);
      console.log(humans);
      if (e.code === "ArrowLeft") {
        if (globalTimerForPlayer === null) {
          if (player.col - 1 >= 0 && forestMap.grid[player.row][player.col - 1].t.startsWith("grass")) {
            let playerPrevCol = player.col;
            let playerPrevRow = player.row;
            let playerPrevDir = player.dir;
            player.x -= forestMap.tileSize;
            player.col -= 1;
            stepAnimation(player.x + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col,
              row: player.row,
              radius: 1
            });
            moveHumansInGroup(player, playerPrevCol, playerPrevRow, playerPrevDir)
          } else {
            stepAnimation(player.x - forestMap.tileSize + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col - 1,
              row: player.row,
              radius: 1
            })
          }
          player.dir = "W";
          globalTimerForPlayer = setTimeout(() => {
            clearTimeout(globalTimerForPlayer);
            globalTimerForPlayer = null
          }, player.speed)
        }
      } else if (e.code === "ArrowRight") {
        if (globalTimerForPlayer === null) {
          if (player.col + 1 < forestMap.cols && forestMap.grid[player.row][player.col + 1].t.startsWith("grass")) {
            let playerPrevCol = player.col;
            let playerPrevRow = player.row;
            let playerPrevDir = player.dir;
            player.x += forestMap.tileSize;
            player.col += 1;
            stepAnimation(player.x + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col,
              row: player.row,
              radius: 1
            });
            moveHumansInGroup(player, playerPrevCol, playerPrevRow, playerPrevDir)
          } else {
            stepAnimation(player.x + forestMap.tileSize + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col + 1,
              row: player.row,
              radius: 1
            })
          }
          player.dir = "E";
          globalTimerForPlayer = setTimeout(() => {
            clearTimeout(globalTimerForPlayer);
            globalTimerForPlayer = null
          }, player.speed)
        }
      } else if (e.code === "ArrowUp") {
        if (globalTimerForPlayer === null) {
          if (player.row - 1 >= 0 && forestMap.grid[player.row - 1][player.col].t.startsWith("grass")) {
            let playerPrevCol = player.col;
            let playerPrevRow = player.row;
            let playerPrevDir = player.dir;
            player.y -= forestMap.tileSize;
            player.row -= 1;
            stepAnimation(player.x + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col,
              row: player.row,
              radius: 1
            });
            moveHumansInGroup(player, playerPrevCol, playerPrevRow, playerPrevDir)
          } else {
            stepAnimation(player.x + forestMap.tileSize / 4, player.y - forestMap.tileSize + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col,
              row: player.row - 1,
              radius: 1
            })
          }
          player.dir = "N";
          globalTimerForPlayer = setTimeout(() => {
            clearTimeout(globalTimerForPlayer);
            globalTimerForPlayer = null
          }, player.speed)
        }
      } else if (e.code === "ArrowDown") {
        if (globalTimerForPlayer === null) {
          if (player.row + 1 < forestMap.rows && forestMap.grid[player.row + 1][player.col].t.startsWith("grass")) {
            let playerPrevCol = player.col;
            let playerPrevRow = player.row;
            let playerPrevDir = player.dir;
            player.y += forestMap.tileSize;
            player.row += 1;
            stepAnimation(player.x + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col,
              row: player.row,
              radius: 1
            });
            moveHumansInGroup(player, playerPrevCol, playerPrevRow, playerPrevDir)
          } else {
            stepAnimation(player.x + forestMap.tileSize / 4, player.y + forestMap.tileSize + forestMap.tileSize / 4);
            notifyMonstersAboutNoise({
              col: player.col,
              row: player.row + 1,
              radius: 1
            })
          }
          player.dir = "S";
          globalTimerForPlayer = setTimeout(() => {
            clearTimeout(globalTimerForPlayer);
            globalTimerForPlayer = null
          }, player.speed)
        }
      } else if (e.code === "KeyW") {
        player.dir = "N"
      } else if (e.code === "KeyA") {
        player.dir = "W"
      } else if (e.code === "KeyS") {
        player.dir = "S"
      } else if (e.code === "KeyD") {
        player.dir = "E"
      }
      if (e.code === "KeyQ") {
        screamAnimation(player.x + forestMap.tileSize / 4, player.y + forestMap.tileSize / 4);
        notifyMonstersAboutNoise({
          col: player.col,
          row: player.row,
          radius: player.radiusScream
        })
      }
      if (e.code === "KeyE") {
        if (player.isFlashlight) {
          player.isFlashlight = false;
          markNotLighted()
        } else {
          player.isFlashlight = true;
          markLighted(player.col, player.row, player.dir)
        }
      }
      if (e.code === "KeyX") {
        let arr = humans.filter(h => forestMap.grid[h.row][h.col].isSight && !h.isInGroup);
        arr.forEach(candidat => {
          let lastHumanInGroup = null;
          let freeCells = [];
          if (player.group.length > 0) {
            lastHumanInGroup = humans.find(hm => hm.id === player.group[player.group.length - 1]);
            freeCells = findFreeCellsAround(lastHumanInGroup.col, lastHumanInGroup.row)
          } else {
            lastHumanInGroup = player;
            freeCells = findFreeCellsAround(player.col, player.row)
          }
          if (freeCells.length > 0) {
            candidat.isInGroup = true;
            player.group.push(candidat.id);
            candidat.col = freeCells[0].col;
            candidat.row = freeCells[0].row;
            candidat.dir = calcDirForAByB(candidat, lastHumanInGroup)
          }
          addPersonToSquadUI(candidat)
        });
        player.speed = player.speedOriginal + player.speedOriginal * player.group.length
      }
    }
  } else if (isOutro) {
    if (e.code === "Space" && uiMsgModalHTML.classList.contains("outro-a")) {
      uiMsgModalHTML.classList.remove("global-show-anim-1000");
      uiMsgModalHTML.classList.add("global-hide-anim-1000");
      setTimeout(() => {
        uiMsgModalHTML.classList.add("hideme");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        uiMsgModalHTML.classList.remove("outro-a")
      }, 990)
    }
  }
});
function stepAnimation(x, y, isVFX = true) {
  let canvasPosition = canvas.getBoundingClientRect();
  let stepVFX = document.createElement("div");
  stepVFX.style.position = "absolute";
  stepVFX.style.top = canvasPosition.y + y + "px";
  stepVFX.style.left = canvasPosition.x + x + "px";
  stepVFX.classList.add("step-circle");
  if (isVFX)
    audioStepPlay();
  document.querySelector(".vfx").append(stepVFX);
  setTimeout(() => {
    stepVFX.remove()
  }, 1e3)
}
function screamAnimation(x, y) {
  let canvasPosition = canvas.getBoundingClientRect();
  let stepVFX = document.createElement("div");
  stepVFX.style.position = "absolute";
  stepVFX.style.top = canvasPosition.y + y + "px";
  stepVFX.style.left = canvasPosition.x + x + "px";
  stepVFX.classList.add("scream-circle");
  document.querySelector(".vfx").append(stepVFX);
  setTimeout(() => {
    stepVFX.remove()
  }, 1e3)
}
async function intro() {
  introHTML.classList.add("intro-anim");
  introHTML.classList.remove("hideme");
  await sleep(1e3);
  let letters = [...introLogoHTML.querySelectorAll("span")];
  letters = shuffle(letters);
  introLogoHTML.classList.add("intro-logo-squeeze");
  introLogoHTML.classList.add("intro-logo-squeeze-end");
  for (let i = 0; i < letters.length; i++) {
    if (letters[i].textContent.trim() === "")
      continue;
    letters[i].classList.add("intro-letter-anim");
    letters[i].classList.remove("transparent-text");
    await sleep(1e3)
  }
  await sleep(3e3);
  if (isIntro) {
    introGotogameHTML.classList.remove("gotogame-hide-anim");
    introGotogameHTML.classList.add("gotogame-show-anim");
    introGotogameHTML.classList.remove("hideme")
  }
}
function main() {
  isGameRunning = false;
  globalTimerForStressIncrease = null;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  squadColumnHTML.innerHTML = "";
  isImgsLoaded = 0;
  forestMap.grid = [];
  monstersCount = dataFromSettings.monsters;
  monsters = [];
  humansCount = dataFromSettings.humans;
  humans = [];
  player = createPlayer();
  addPersonToSquadUI(player);
  isLobby = false;
  isGame = true;
  closeHELP();
  closeSettings();
  if (uiMsgModalHTML.classList.contains("outro-a")) {
    uiMsgModalHTML.classList.remove("global-show-anim-1000");
    uiMsgModalHTML.classList.add("global-hide-anim-1000");
    setTimeout(() => {
      uiMsgModalHTML.classList.add("hideme");
      uiMsgModalHTML.classList.remove("outro-a")
    }, 990)
  }
  setupMapFromSettings();
  updateSettingsUIByData();
  setupCanvas();
  canvas.focus();
  generatePlayerInitialPos();
  generateMap();
  generateMonsters();
  moveMonsters();
  generateHumans();
  generateWinCondition();
  checkMazeOfWinPath(forestMap.grid, player.col, player.row, winCondition.col, winCondition.row, "wall");
  loadImg();
  let interval = setTimeout(() => {
    if (isImgsLoaded === Object.keys(tileSet).length + 1 + 1 + 1 + 2 + 1) {
      clearTimeout(interval);
      isGameRunning = true;
      loop()
    }
  }, 1e3)
}
function showHELP() {
  if (helpHTML.classList.contains("hideme")) {
    closeSettings();
    helpHTML.classList.remove("global-hide-anim-1000");
    helpHTML.classList.add("global-show-anim-1000");
    helpHTML.classList.remove("hideme")
  } else {
    helpHTML.classList.remove("global-show-anim-1000");
    helpHTML.classList.add("global-hide-anim-1000");
    setTimeout(() => {
      helpHTML.classList.add("hideme")
    }, 990)
  }
}
function closeHELP() {
  helpHTML.classList.remove("global-show-anim-1000");
  helpHTML.classList.remove("global-hide-anim-1000");
  helpHTML.classList.add("hideme")
}
function settings() {
  if (settingsHTML.classList.contains("hideme")) {
    closeHELP();
    settingsHTML.classList.remove("global-hide-anim-1000");
    settingsHTML.classList.add("global-show-anim-1000");
    settingsHTML.classList.remove("hideme")
  } else {
    settingsHTML.classList.remove("global-show-anim-1000");
    settingsHTML.classList.add("global-hide-anim-1000");
    setTimeout(() => {
      settingsHTML.classList.add("hideme")
    }, 990)
  }
}
function closeSettings() {
  settingsHTML.classList.remove("global-show-anim-1000");
  settingsHTML.classList.remove("global-hide-anim-1000");
  settingsHTML.classList.add("hideme")
}
function getScreenSize() {
  return {
    h: lobbyHTML.getBoundingClientRect().height,
    w: lobbyHTML.getBoundingClientRect().width,
    hTrue: lobbyHTML.getBoundingClientRect().height - 60
  }
}
function uiMsgModal(text, htmlClass, cb = null) {
  if (uiMsgModalHTML.classList.contains("hideme")) {
    uiMsgModalHTML.classList.add("global-show-anim-1000");
    uiMsgModalHTML.classList.remove("hideme");
    uiMsgModalHTML.querySelector("p").textContent = text;
    uiMsgModalHTML.classList.add(htmlClass)
  }
}
function addPersonToSquadUI(person) {
  if (squadColumnHTML.querySelector(`[data-id='${person.id}']`) === null) {
    squadColumnHTML.innerHTML += `<div class="squad-person" data-id="${person.id !== undefined ? person.id : 1e3}">\n  <div class="squad-person-name">${person.name}</div>\n  <div class="squad-person-ava"><img src="${person.maleOrFemale === "m" ? "./assets/imgs/ava-male.png" : "./assets/imgs/ava-female.png"}"></div>\n  <div class="squad-person-state">\n    <div class="squad-person-state-stress"\n    style="background: linear-gradient(to right,\n    rgba(0,0,0,${(person.stress / 100).toFixed(2)}),\n    rgba(0,0,0,${(person.stress / 100).toFixed(2)}) ${person.stress.toFixed(0)}%,\n    rgba(0,0,0,0) ${person.stress.toFixed(0)}%);">\n      <span>У</span>\n      <span>Ж</span>\n      <span>А</span>\n      <span>С</span>\n    </div>\n    \x3c!-- <div class="squad-person-state-hp"></div> --\x3e\n  </div>\n</div>`
  }
}
function removePersonFromSquadUI(personId) {
  if (squadColumnHTML.querySelector(`[data-id='${personId}']`) !== null) {
    squadColumnHTML.querySelector(`[data-id='${personId}']`).remove()
  }
}
function updateSquadUI() {
  [...squadColumnHTML.querySelectorAll(`[data-id]`)].forEach(personHTML => {
    let person = null;
    if (parseInt(personHTML.dataset.id) === 1e3)
      person = player;
    else if (player.group.length > 0) {
      person = humans.find(h => h.id === parseInt(personHTML.dataset.id))
    }
    personHTML.querySelector(".squad-person-state-stress").setAttribute("style", `background: linear-gradient(to right,\n    rgba(0,0,0,${(person.stress / 100).toFixed(2)}),\n    rgba(0,0,0,${(person.stress / 100).toFixed(2)}) ${person.stress.toFixed(0)}%,\n    rgba(0,0,0,0) ${person.stress.toFixed(0)}%);`)
  })
}
squadColumnHTML.addEventListener("click", event => {
  let personHTML = event.target.closest(".squad-person");
  if (personHTML) {
    if (parseInt(personHTML.dataset.id) < 1e3) {
      player.group = player.group.filter(id => id !== parseInt(personHTML.dataset.id));
      humans.forEach(h => {
        if (h.id === parseInt(personHTML.dataset.id)) {
          h.isInGroup = false
        }
      });
      personHTML.remove()
    }
  }
});
