const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const dataFromSettings = {
    cols: 20,
    rows: 10,
    tileSize: 30,
    walls: 40,
    monsters: 2, // 20
    humans: 7,
    playerName: "Семён",
    speedPlayer: 333,
    speedMonsters: 1e3,
    stressIncreaser: 15,
    fpsSkip: 0,
    isStressReduction: true
};
// dataFromSettings.rows = Math.floor((window.innerHeight - 60) / dataFromSettings.tileSize)
// dataFromSettings.cols = Math.floor(window.innerWidth / dataFromSettings.tileSize)
const gameState = {
    screams: []
};
let humans = [];
let monsters = [];
let player = null;