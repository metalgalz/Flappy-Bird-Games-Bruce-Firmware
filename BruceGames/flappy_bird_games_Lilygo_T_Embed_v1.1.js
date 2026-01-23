var d = require('display');
var k = require('keyboard');
var a = require('audio');

// ==========================================
// 1. CONFIGURATION & GLOBALS
// ==========================================

// Screen
var dw = d.width();
var dh = d.height();
var spr = d.createSprite();

// Colors
var C = d.color;
var cSky    = C(112, 197, 206); // Biru Langit Khas Flappy
var cGnd    = C(222, 216, 149); // Warna Tanah
var cGrass  = C(115, 191, 46);  // Rumput Atas Tanah
var cPipe   = C(115, 191, 46);  // Hijau Pipa
var cPipeD  = C(85, 140, 30);   // Hijau Tua Pipa (Outline)
var cPipeL  = C(160, 230, 90);  // Hijau Terang (Highlight)
var cBird   = C(250, 200, 50);  // Kuning Burung
var cBeak   = C(230, 100, 30);  // Paruh Orange
var cWhite  = C(255, 255, 255);
var cBlack  = C(0, 0, 0);
var cRed    = C(235, 50, 50);   // Merah Game Over

// Game Constants
var G = 0.6;          // Gravity
var JUMP = -6;        // Jump Strength
var SPEED = 3;        // Scroll Speed
var PIPE_W = 24;      // Pipe Width
var PIPE_GAP = 52;    // Celah antar pipa
var PIPE_INT = 90;    // Jarak antar pipa
var BIRD_X = 30;      // Posisi X Burung
var FLOOR_H = 16;     // Tinggi Lantai

// State
var state = 0; // 0:Ready, 1:Play, 2:GameOver
var score = 0;
var highScore = 0;
var frame = 0;
var tmAction = 0;

// Entities
var bird = { y: dh/2, vy: 0, r: 7 };
var pipes = []; 
var clouds = [];

// ==========================================
// 2. ASSETS GENERATOR
// ==========================================

function mkSol(w, h) {
  var sz = Math.ceil(w/8)*h;
  var data = new Uint8Array(sz);
  for(var i=0; i<sz; i++) data[i]=255;
  return data;
}

// Helper to replace fillRect
function drawSolid(x, y, w, h, col) {
  for (var i = 0; i < h; i++) {
    spr.drawLine(x, y + i, x + w - 1, y + i, col);
  }
}

// Background blocks
var skyH = dh - FLOOR_H;
var sprSky = mkSol(dw, skyH); 
var sprGnd = mkSol(dw, FLOOR_H);

// Bird Body Shape (14x12)
var sBirdBody = new Uint8Array([
  0,60, 1,230, 3,255, 7,255, 15,255, 31,255, 
  63,255, 63,255, 31,254, 15,252, 3,248, 0,96
]);

// Cloud Sprite (16x8)
var sCloud = new Uint8Array([
  0,0, 7,0, 31,128, 63,224, 127,248, 255,252, 127,254, 62,124
]);

// Pipe Cap
var sPipeCap = mkSol(PIPE_W + 4, 10);

// ==========================================
// 3. LOGIC FUNCTIONS
// ==========================================

function resetGame() {
  bird.y = dh/2;
  bird.vy = 0;
  score = 0;
  pipes = [];
  clouds = [];
  frame = 0;
  for(var i=0; i<3; i++) {
    clouds.push({ x: Math.random() * dw, y: 10 + Math.random() * 40 });
  }
}

function spawnPipe() {
  var maxH = dh - FLOOR_H - PIPE_GAP - 20;
  var h = 10 + Math.random() * (maxH - 20);
  pipes.push({ x: dw, topH: Math.floor(h), passed: false });
}

function update() {
  frame++;
  if(frame % 2 === 0) {
    for(var i=0; i<clouds.length; i++) {
      clouds[i].x -= 0.5;
      if(clouds[i].x < -20) {
        clouds[i].x = dw;
        clouds[i].y = 10 + Math.random() * 40;
      }
    }
  }

  if (state === 0) { 
    bird.y = (dh/2) + Math.sin(frame/10) * 5;
  } 
  else if (state === 1) { 
    bird.vy += G;
    bird.y += bird.vy;

    if (bird.y >= dh - FLOOR_H - 12) {
      bird.y = dh - FLOOR_H - 12;
      gameOver();
    }
    if (bird.y < 0) {
      bird.y = 0;
      bird.vy = 0;
    }

    if (frame % Math.floor(PIPE_INT/SPEED*2) === 0) spawnPipe();

    for (var i = 0; i < pipes.length; i++) {
      var p = pipes[i];
      p.x -= SPEED;

      if (!p.passed && p.x + PIPE_W < BIRD_X) {
        p.passed = true;
        score++;
        if(a && a.tone) a.tone(1000, 50);
      }

      if (p.x < -30) {
        pipes.splice(i, 1);
        i--;
        continue;
      }

      var bx = BIRD_X + 2, by = bird.y + 2, bw = 10, bh = 8;
      if (bx + bw > p.x && bx < p.x + PIPE_W) {
        if (by < p.topH) gameOver();
        if (by + bh > p.topH + PIPE_GAP) gameOver();
      }
    }
  }
}

function gameOver() {
  state = 2;
  if (score > highScore) highScore = score;
  if(a && a.tone) a.tone(150, 300);
}

function drawPipe(x, topH) {
  var cBody = cPipe, cBorder = cPipeD, cHigh = cPipeL;
  var ix = Math.floor(x);
  
  // Top Pipe
  drawSolid(ix, 0, PIPE_W, topH - 10, cBody);
  spr.drawLine(ix, 0, ix, topH - 11, cBorder);
  spr.drawLine(ix + 2, 0, ix + 2, topH - 11, cHigh);
  
  spr.drawXBitmap(ix - 2, topH - 10, sPipeCap, PIPE_W + 4, 10, cBody);
  spr.drawRect(ix - 2, topH - 10, PIPE_W + 4, 10, cBorder);

  // Bottom Pipe
  var botY = topH + PIPE_GAP;
  var botH = dh - FLOOR_H - botY;
  
  spr.drawXBitmap(ix - 2, botY, sPipeCap, PIPE_W + 4, 10, cBody);
  spr.drawRect(ix - 2, botY, PIPE_W + 4, 10, cBorder);
  
  drawSolid(ix, botY + 10, PIPE_W, botH - 10, cBody);
  spr.drawLine(ix, botY + 10, ix, dh - FLOOR_H, cBorder);
  spr.drawLine(ix + 2, botY + 10, ix + 2, dh - FLOOR_H, cHigh);
}

// ==========================================
// 5. MAIN LOOP
// ==========================================

function main() {
  resetGame();
  k.setLongPress(true);

  while (true) {
    var now = new Date().getTime();
    if (k.getEscPress(true)) break;
    
    var jump = k.getSelPress(true) || k.getNextPress(true) || k.getPrevPress(true);
    
    if (jump) {
      if (state === 0) {
        state = 1;
        bird.vy = JUMP;
        if(a && a.tone) a.tone(400, 50);
      } else if (state === 1) {
        bird.vy = JUMP;
        if(a && a.tone) a.tone(400, 50);
      } else if (state === 2 && now - tmAction > 500) {
        resetGame();
        state = 0;
      }
    }
    
    if (state === 2 && jump) tmAction = now;

    update();

    spr.fill(cBlack);
    spr.drawXBitmap(0, 0, sprSky, dw, skyH, cSky);

    for(var i=0; i<clouds.length; i++) {
      spr.drawXBitmap(Math.floor(clouds[i].x), Math.floor(clouds[i].y), sCloud, 16, 8, cWhite);
    }

    for(var i=0; i<pipes.length; i++) {
      drawPipe(pipes[i].x, pipes[i].topH);
    }

    var gndOff = (state === 1) ? (frame * SPEED) % 10 : 0;
    spr.drawXBitmap(0, skyH, sprGnd, dw, FLOOR_H, cGnd);
    spr.drawLine(0, skyH, dw, skyH, cGrass);
    spr.drawLine(0, skyH+1, dw, skyH+1, cGrass);
    for(var gx = -gndOff; gx < dw; gx+=10) {
       spr.drawLine(Math.floor(gx), skyH+2, Math.floor(gx-5), dh, cPipeD);
    }

    // Bird Rendering (Tanpa fillRect)
    var bx = Math.floor(BIRD_X);
    var by = Math.floor(bird.y);
    spr.drawXBitmap(bx, by, sBirdBody, 14, 12, cBird);
    
    // Eye
    drawSolid(bx + 10, by + 2, 4, 4, cWhite);
    spr.drawPixel(bx + 12, by + 3, cBlack);

    // Beak
    drawSolid(bx + 11, by + 7, 5, 3, cBeak);

    // Wing
    drawSolid(bx + 2, by + 6, 6, 3, cWhite);

    if (state === 0) {
      spr.setTextColor(cWhite);
      spr.setTextAlign(1);
      spr.drawText("GET READY!", dw/2, dh/2 - 30);
      spr.drawText("PRESS OK", dw/2, dh/2 + 20);
    } else if (state === 1) {
      spr.setTextColor(cWhite);
      spr.setTextAlign(1);
      spr.drawText(score.toString(), dw/2, 20);
    } else if (state === 2) {
      var boxW = 100, boxH = 60;
      var boxX = (dw - boxW)/2, boxY = (dh - boxH)/2;
      spr.drawRect(Math.floor(boxX+2), Math.floor(boxY+2), boxW, boxH, cBlack);
      drawSolid(Math.floor(boxX), Math.floor(boxY), boxW, boxH, cGnd);
      spr.drawRect(Math.floor(boxX), Math.floor(boxY), boxW, boxH, cWhite);
      spr.setTextColor(cRed);
      spr.setTextAlign(1);
      spr.drawText("GAME OVER", dw/2, boxY + 10);
      spr.setTextColor(cBlack);
      spr.setTextAlign(0);
      spr.drawText("Score: " + score, boxX + 20, boxY + 30);
      spr.drawText("Best : " + highScore, boxX + 20, boxY + 45);
    }

    spr.pushSprite();
    delay(20);
  }
  k.setLongPress(false);
}

main();