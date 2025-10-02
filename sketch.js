// @ts-check
/// <reference path="./node_modules/@types/p5/global.d.ts"/>

let NROWS = 6;
let NCOLS = 5;
// Updated in setup
let ROW_SEP = 0;
let COL_SEP = 0;
// Used in drawRuneGrid
let RUNE_ROWS = 5;
let RUNE_COLS = 3;

function setup() {
  createCanvas(windowWidth, windowHeight)
  resetSketch()
  console.log('Press SPACE to stop looping or r to reset.')
  ROW_SEP = windowHeight / (NROWS + 1);
  COL_SEP = windowWidth / (NCOLS + 1);
  noLoop();
}

function draw() {
  // drawGrid();
  let runeGrid = drawRuneGrid({
    nRows: RUNE_ROWS,
    nCols: RUNE_COLS,
    centerX: windowWidth/2,
    centerY: windowHeight/2,
    w: windowWidth/3,
    h: windowHeight/2
  });
  runeWalker(runeGrid);
}

function drawGrid() {
  fill(200, 50, 50);
  noStroke();
  for (let i = 0; i < NROWS; i++) {
    for (let j = 0; j < NCOLS; j++) {
      // circle((j+1)*COL_SEP, (i+1)*ROW_SEP, 10);
      // drawRuneGrid((j+1)*COL_SEP, (i+1)*ROW_SEP);
    }
  }
}

// @ts-ignore
function drawRuneGrid({ nRows, nCols, centerX, centerY, w, h }) {
  let runeGrid = make2Darray(nRows, nCols);
  fill(200, 50, 50);
  noStroke();
  let runeRowSep = h / nRows;
  let runeColSep = w / nCols;
  let offsetX = centerX - (w + runeColSep)/2;
  let offsetY = centerY - (h + runeRowSep)/2;
  for (let i = 0; i < RUNE_ROWS; i++) {
    for (let j = 0; j < RUNE_COLS; j++) {
      let x = (j+1)*runeColSep + offsetX;
      let y = (i+1)*runeRowSep + offsetY;
      circle(x, y, 5);
      runeGrid[i][j] = {x: x, y: y};
    }
  }
  return runeGrid
}

function resetSketch() {
  background(50);
}

// @ts-ignore
function runeWalker(runeGrid) {
  let startX = floor(random(0, runeGrid.length));
  let startY = floor(random(0, runeGrid[0].length));
  console.log(startX)
  console.log(startY)
}

function mouseClicked() {
  fill(250, 50, 50);
  circle(mouseX, mouseY, 50);
}
