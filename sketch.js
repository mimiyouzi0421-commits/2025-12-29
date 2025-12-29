let spriteIdleImg;
let spriteWalkImg;
let spriteJumpImg;
let idleFrames = [];
let walkFrames = [];
let jumpFrames = [];

let newSpriteImg;
let newFrames = [];

let role3SpriteImg;
let role3Frames = [];
let role4SpriteImg;
let role4Frames = [];
let role5SpriteImg;
let role5Frames = [];
let role6SpriteImg;
let role6Frames = [];
let role7SpriteImg;
let role7Frames = [];
let bgImg; // 背景圖片變數
let bgImg2; // 新背景圖片變數
let bgImg3; // 背景3圖片變數
let bgImgNew; // 新增背景1圖片變數
let table2; // 第二關題庫
let currentLevel = 1; // 目前關卡
let startSound; // 遊戲開始音效
let musicSynth; // 音樂合成器
let soundBtn; // 音效開關按鈕
let isSoundOn = true; // 音效狀態
let lives = 3; // 玩家生命值
let level1CorrectCount = 0; // 第一關答對題數
let level2CorrectCount = 0; // 第二關答對題數
let hasNameInput = false; // 第三關是否已輸入名字
let playerName = ""; // 玩家名字
let nameInputTime = 0; // 輸入名字的時間
let showRole7 = false; // 是否顯示角色7
let role7X = 0; // 角色7 X座標
let role7Y = 0; // 角色7 Y座標
let role7VX = 0; // 角色7 X速度
let role7VY = 0; // 角色7 Y速度
let role7AppearTime = 0; // 角色7出現的時間
let winAnimationTimer = 0; // 勝利動畫計時器
let confetti = []; // 灑花粒子

let role2Dialog = "嘿嘿 你好呀！";
let role3Dialog = "你好！";
let showRole3Dialog = false;
let answeredCorrectly = false;
let hasSeenHint = false;
let inputBox;
let showDialog = false;
let table; // 用來儲存測驗卷資料的 Table 物件
let currentQ = null; // 目前正在進行的題目

let gameState = 'START'; // 遊戲狀態: START, COUNTDOWN, PLAYING, GAME_OVER, GAME_WIN, WIN_ANIMATION
let countdownValue = 3;
let countdownTimer = 0;
let restartBtn; // 重新開始按鈕

const IDLE_FRAMES = 3;
const WALK_FRAMES = 6;
const IDLE_FRAME_DURATION = 200; // ms
const WALK_FRAME_DURATION = 100; // ms
const JUMP_FRAMES = 9;
const JUMP_FRAME_DURATION = 80;

const NEW_FRAMES = 6;
const NEW_FRAME_DURATION = 100; // ms

const ROLE3_FRAMES = 12;
const ROLE3_FRAME_DURATION = 100; // ms

const ROLE4_FRAMES = 12;
const ROLE5_FRAMES = 7;
const ROLE6_FRAMES = 6;
const ROLE7_FRAMES = 6;

let posX;
let posY;
let speed = 2.5; // px per frame
let facing = 1; // 1 = right, -1 = left
let vy = 0;
let gravity = 0.5;
let jumpSpeed = -9; // 初速度 (px/frame)
let jumping = false;
let groundY;

function preload() {
  spriteIdleImg = loadImage('1201/1/笑/all 3.png');
  spriteWalkImg = loadImage('1201/1/走/all1.png');
  spriteJumpImg = loadImage('1201/1/搭/all4.png');
  newSpriteImg = loadImage('1201/2/all2.png');
  role3SpriteImg = loadImage('1201/3/all5.png');
  role4SpriteImg = loadImage('1201/4/站/all6.png');
  role5SpriteImg = loadImage('1201/4/對/all8.png');
  role6SpriteImg = loadImage('1201/6/站/all12.png');
  role7SpriteImg = loadImage('1201/5/all9.png');
  bgImg = loadImage('1201/背景.jpg'); // 載入背景圖
  bgImg2 = loadImage('1201/背景2.png'); // 載入新背景圖
  bgImg3 = loadImage('1201/背景3.jpg'); // 載入背景3
  bgImgNew = loadImage('1201/背景1.jpg'); // 載入新增背景1
  // 載入音效 (請準備 start.mp3 檔案並放入專案資料夾，然後取消下方註解)
  // startSound = loadSound('start.mp3');
  
  table = loadTable('quiz.csv', 'header'); // 載入測驗卷資料
  table2 = loadTable('quiz2.csv', 'header'); // 載入第二關測驗卷資料
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  // 初始化位置在畫面中央
  posX = width / 2;
  // 將角色站在畫面垂直中線作為地面（可改）
  groundY = height * 2 / 3;
  posY = groundY;

  // 切出 idle 幀
  const idleW = Math.floor(spriteIdleImg.width / IDLE_FRAMES);
  const idleH = spriteIdleImg.height;
  for (let i = 0; i < IDLE_FRAMES; i++) {
    idleFrames.push(spriteIdleImg.get(i * idleW, 0, idleW, idleH));
  }

  // 切出 walk 幀
  const walkW = Math.floor(spriteWalkImg.width / WALK_FRAMES);
  const walkH = spriteWalkImg.height;
  for (let i = 0; i < WALK_FRAMES; i++) {
    walkFrames.push(spriteWalkImg.get(i * walkW, 0, walkW, walkH));
  }

  // 切出 jump 幀
  const jumpW = Math.floor(spriteJumpImg.width / JUMP_FRAMES);
  const jumpH = spriteJumpImg.height;
  for (let i = 0; i < JUMP_FRAMES; i++) {
    jumpFrames.push(spriteJumpImg.get(i * jumpW, 0, jumpW, jumpH));
  }

  // 切出新角色幀
  const newW = Math.floor(newSpriteImg.width / NEW_FRAMES);
  const newH = newSpriteImg.height;
  for (let i = 0; i < NEW_FRAMES; i++) {
    newFrames.push(newSpriteImg.get(i * newW, 0, newW, newH));
  }

  // 切出角色3幀
  const role3W = Math.floor(role3SpriteImg.width / ROLE3_FRAMES);
  const role3H = role3SpriteImg.height;
  for (let i = 0; i < ROLE3_FRAMES; i++) {
    role3Frames.push(role3SpriteImg.get(i * role3W, 0, role3W, role3H));
  }

  // 切出角色4幀
  const role4W = Math.floor(role4SpriteImg.width / ROLE4_FRAMES);
  const role4H = role4SpriteImg.height;
  for (let i = 0; i < ROLE4_FRAMES; i++) {
    role4Frames.push(role4SpriteImg.get(i * role4W, 0, role4W, role4H));
  }

  // 切出角色5幀
  const role5W = Math.floor(role5SpriteImg.width / ROLE5_FRAMES);
  const role5H = role5SpriteImg.height;
  for (let i = 0; i < ROLE5_FRAMES; i++) {
    role5Frames.push(role5SpriteImg.get(i * role5W, 0, role5W, role5H));
  }

  // 切出角色6幀
  const role6W = Math.floor(role6SpriteImg.width / ROLE6_FRAMES);
  const role6H = role6SpriteImg.height;
  for (let i = 0; i < ROLE6_FRAMES; i++) {
    role6Frames.push(role6SpriteImg.get(i * role6W, 0, role6W, role6H));
  }

  // 切出角色7幀
  const role7W = Math.floor(role7SpriteImg.width / ROLE7_FRAMES);
  const role7H = role7SpriteImg.height;
  for (let i = 0; i < ROLE7_FRAMES; i++) {
    role7Frames.push(role7SpriteImg.get(i * role7W, 0, role7W, role7H));
  }

  inputBox = createInput('');
  inputBox.size(150);
  inputBox.style('font-size', '24px');
  inputBox.hide();

  // 測驗卷資料已從 preload 載入

  // 建立重新開始按鈕
  restartBtn = createButton('重新開始');
  restartBtn.position(width / 2 - 50, height / 2 + 60);
  restartBtn.size(100, 40);
  restartBtn.style('font-size', '20px');
  restartBtn.style('background-color', '#ffcccc');
  restartBtn.style('border-radius', '10px');
  restartBtn.mousePressed(resetGame);
  restartBtn.hide();
  
  // 建立音效開關按鈕
  soundBtn = createButton('🔊 音效: 開');
  soundBtn.position(width - 150, 20);
  soundBtn.mousePressed(toggleSound);
  soundBtn.style('font-size', '16px');
  soundBtn.style('padding', '5px 10px');
  soundBtn.style('cursor', 'pointer');

  // 初始化並播放初始畫面音樂
  musicSynth = new MusicSynthesizer();
  musicSynth.play('START');
}

function draw() {
  if (gameState === 'START') {
    drawStartScreen();
    return;
  } else if (gameState === 'COUNTDOWN') {
    drawCountdown();
    return;
  }

  if (gameState === 'GAME_OVER') {
    musicSynth.play('GAME_OVER'); // 播放結束音效
    drawGameOver();
    return;
  }

  if (gameState === 'GAME_WIN') {
    drawGameWin();
    return;
  }

  // 確保遊戲中播放正確音樂
  musicSynth.play('GAME');

  // background('#fffcf2'); // 移除原本的單色背景
  
  // 繪製背景 (隨著角色移動產生視差捲動效果)
  let currentBgImg;
  if (currentLevel === 1) currentBgImg = bgImg;
  else if (currentLevel === 2) currentBgImg = bgImgNew;
  else if (currentLevel === 3) currentBgImg = bgImg2;
  else currentBgImg = bgImg3;
  
  let bgX = -(posX * 0.5); // 背景移動速度為角色的一半
  image(currentBgImg, bgX, 0, width, height);
  image(currentBgImg, bgX + width, 0, width, height); // 補上第二張圖以填滿畫面

  // 傳送門邏輯
  let showPortal = false;
  if (currentLevel === 1 && level1CorrectCount >= 2) showPortal = true;
  else if (currentLevel === 2) showPortal = true; // 新增關卡直接顯示傳送門
  else if (currentLevel === 3 && level2CorrectCount >= 2) showPortal = true;

  if (showPortal) {
    let portalX = width - 150;
    let portalY = groundY;
    drawPortal(portalX, portalY);
    
    // 檢查是否進入傳送門
    if (dist(posX, posY, portalX, portalY) < 50) {
      if (currentLevel === 1) {
        currentLevel = 2;
      } else if (currentLevel === 2) {
        currentLevel = 3;
      } else if (currentLevel === 3) {
        currentLevel = 4;
      }
      
      posX = 100; // 傳送到新場景左側
      answeredCorrectly = false; // 重置答對狀態
      role2Dialog = (currentLevel === 4) ? "恭喜通關！" : "歡迎來到新世界！";
      currentQ = null; // 重置題目以觸發新關卡選題
    }
  }

  // 靜態角色位置
  let newPosX = (currentLevel === 4) ? width / 2 : width / 3;
  const role3PosX = width * 2 / 3;

  // 判斷按鍵狀態（連續偵測）
  const isPlaying = (gameState === 'PLAYING');
  const movingRight = isPlaying && keyIsDown(RIGHT_ARROW);
  const movingLeft = isPlaying && keyIsDown(LEFT_ARROW);
  const movingUp = isPlaying && keyIsDown(UP_ARROW);
  const movingDown = isPlaying && keyIsDown(DOWN_ARROW);
  const isSprinting = isPlaying && keyIsDown(SHIFT); // 偵測是否按住 Shift
  let currentSpeed = isSprinting ? speed * 2 : speed; // 如果按住 Shift，速度加倍

  let currentFrames;
  let frameDuration;

  // 角色一永遠保持不變 (預設為待機動畫)
  currentFrames = idleFrames;
  frameDuration = IDLE_FRAME_DURATION;

  if (currentLevel === 4) {
    // 第四關(原第三關)：上下左右移動，不切換動畫
    if (movingRight) {
      facing = 1;
      posX += currentSpeed;
    }
    if (movingLeft) {
      facing = -1;
      posX -= currentSpeed;
    }
    if (movingUp) posY -= currentSpeed;
    if (movingDown) posY += currentSpeed;
  } else {
    // 第一、二關：左右移動，切換動畫
    if (movingRight) {
      facing = 1;
      posX += currentSpeed;
      if (currentLevel === 1) {
        currentFrames = walkFrames;
        frameDuration = WALK_FRAME_DURATION;
      }
    } else if (movingLeft) {
      facing = -1;
      posX -= currentSpeed;
      if (currentLevel === 1) {
        currentFrames = walkFrames;
        frameDuration = WALK_FRAME_DURATION;
      }
    }
  }

  // 跳躍控制：若正在跳躍，套用垂直速度與重力，使用 jumpFrames
  if (jumping && currentLevel !== 4) {
    vy += gravity;
    posY += vy;
    
    if (currentLevel === 1) {
      currentFrames = jumpFrames;
      frameDuration = JUMP_FRAME_DURATION;
    }

    // 落地檢查
    if (posY >= groundY) {
      posY = groundY;
      vy = 0;
      jumping = false;
    }
  }

  // 防止移出畫面
  posX = constrain(posX, 0, width);

  // 檢查角色1是否靠近角色2
  let distance = abs(posX - newPosX);
  if (distance < 100 && !showRole7 && currentLevel !== 2) {
    showDialog = true;
    
    // 顯示輸入框 (第四關若已輸入名字則隱藏)
    if (currentLevel === 4 && hasNameInput) {
      inputBox.hide();
    } else {
      inputBox.show();
      inputBox.position(posX - 10, posY - 225);
    }

    // 如果目前沒有題目，就從 Table 中隨機抽一題
    if (currentQ === null) {
      if (currentLevel === 4) {
        if (!hasNameInput) {
          role2Dialog = "你叫什麼名字？";
        }
      } else {
        let currentTable = (currentLevel === 1) ? table : table2;
        let r = floor(random(currentTable.getRowCount()));
        currentQ = currentTable.getRow(r);
        role2Dialog = currentQ.getString('題目');
        answeredCorrectly = false;
        hasSeenHint = false;
      }
    } else if (hasSeenHint) {
      role2Dialog = currentQ.getString('題目');
      hasSeenHint = false;
    }
  } else {
    showDialog = false;
    inputBox.hide();
    if (answeredCorrectly) {
      currentQ = null; // 答對後離開才重置題目
      role2Dialog = "嘿嘿 你好呀！";
    }
  }

  // 計算幀索引
  const idx = floor((millis() / frameDuration) % currentFrames.length);
  const f = currentFrames[idx];
  const fw = f.width * 2;
  const fh = f.height * 2;

  // 畫出（根據方向翻轉）
  if (facing === 1) {
    image(f, posX - fw / 2, posY - fh / 2, fw, fh);
  } else {
    push();
    translate(posX, posY);
    scale(-1, 1);
    image(f, -fw / 2, -fh / 2, fw, fh);
    pop();
  }

  // 顯示新角色
  if (currentLevel !== 2) {
  let newPosY = height * 2 / 3;
  let currentNPCFrames;
  let npcScale = 2; // 預設縮放比例
  if (currentLevel === 3) {
    currentNPCFrames = role4Frames;
  } else if (currentLevel === 4) {
    // 第四關：輸入名字後3秒切換角色
    if (hasNameInput && !showRole7) {
      if (millis() - nameInputTime > 3000) {
        showRole7 = true;
        role7AppearTime = millis();
        role7X = random(width);
        role7Y = random(height);
        role7VX = random([-8, 8]); // 隨機初始速度
        role7VY = random([-5, 5]);
        role2Dialog = "來追我！追到就可以通關啦！";
      }
    }
    
    if (showRole7) {
      currentNPCFrames = role7Frames;
      // 狗出現就立刻跑
      if (gameState === 'PLAYING') {
        role7X += role7VX;
        role7Y += role7VY;
        
        // 碰到邊界反彈
        if (role7X < 0 || role7X > width) role7VX *= -1;
        if (role7Y < 0 || role7Y > height) role7VY *= -1;
        
        // 檢查是否追到 (重疊)
        if (dist(posX, posY, role7X, role7Y) < 80) {
          gameState = 'WIN_ANIMATION';
          winAnimationTimer = millis();
          initConfetti();
        }
      }
      
      newPosX = role7X;
      newPosY = role7Y;
    } else {
      currentNPCFrames = role6Frames;
    }
    
    npcScale = 1; // 新角色縮小一半 (原本是 * 2，現在改為 * 1)
  } else {
    currentNPCFrames = newFrames;
  }
  const newIdx = floor((millis() / NEW_FRAME_DURATION) % currentNPCFrames.length);
  const newF = currentNPCFrames[newIdx];
  const newFw = newF.width * npcScale;
  const newFh = newF.height * npcScale;
  // 當角色1在角色2左邊時，角色2反向
  if (posX < newPosX) {
    push();
    translate(newPosX, newPosY);
    scale(-1, 1);
    image(newF, -newFw / 2, -newFh / 2, newFw, newFh);
    pop();
  } else {
    image(newF, newPosX - newFw / 2, newPosY - newFh / 2, newFw, newFh);
  }
  }

  // 顯示角色3 (僅在非第四關且非第二關顯示)
  if (currentLevel !== 4 && currentLevel !== 2) {
    let role3PosY = height * 2 / 3;
    let currentRole3Frames = (currentLevel === 3) ? role5Frames : role3Frames;
    const role3Idx = floor((millis() / ROLE3_FRAME_DURATION) % currentRole3Frames.length);
    const role3F = currentRole3Frames[role3Idx];
    const role3Fw = role3F.width * 2;
    const role3Fh = role3F.height * 2;
    // 當角色1經過角色3之後（posX > role3PosX），角色3反向
    if (posX > role3PosX) {
      push();
      translate(role3PosX, role3PosY);
      scale(-1, 1);
      image(role3F, -role3Fw / 2, -role3Fh / 2, role3Fw, role3Fh);
      pop();
    } else {
      image(role3F, role3PosX - role3Fw / 2, role3PosY - role3Fh / 2, role3Fw, role3Fh);
    }
  }

  // 檢查角色1是否靠近角色3
  let distance3 = abs(posX - role3PosX);
  if (currentLevel !== 4 && currentLevel !== 2 && distance3 < 100) {
    showRole3Dialog = true;
    if (currentQ) {
      role3Dialog = currentQ.getString('提示文字');
      hasSeenHint = true;
    } else {
      if (currentLevel === 1) {
        if (level1CorrectCount === 1) role3Dialog = "加油！還有一題～";
        else if (level1CorrectCount >= 2) role3Dialog = "可以到下一關啦！";
        else role3Dialog = "還沒有題目喔！";
      } else if (currentLevel === 3) {
        if (level2CorrectCount === 1) role3Dialog = "加油！還有一題～";
        else if (level2CorrectCount >= 2) role3Dialog = "可以到下一關啦！";
        else role3Dialog = "還沒有題目喔！";
      } else {
        role3Dialog = "還沒有題目喔！";
      }
    }
  } else {
    showRole3Dialog = false;
  }

  // 顯示第二關文字
  if (currentLevel === 2) {
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("接下來，你遇到一對雙胞胎", width / 2, height / 2 - 100);
  }

  // 顯示對話框
  if (showDialog) {
    rectMode(CENTER);
    stroke(0);
    strokeWeight(4); // 像素風粗邊框

    // 角色2對話框
    fill('#90e0ef');
    rect(newPosX, height * 2 / 3 - 130, 500, 100); // 改為矩形
    noStroke();
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(24);
    text(role2Dialog, newPosX, height * 2 / 3 - 130, 500, 100);

    // 角色1對話框
    stroke(0);
    strokeWeight(4);
    fill(255);
    rect(posX, posY - 210, 350, 100); // 改為矩形
    noStroke();
    fill(0);
    textAlign(LEFT);
    text("請作答：", posX - 140, posY - 200);
    
    rectMode(CORNER);
  }

  // 顯示角色3對話框
  if (showRole3Dialog) {
    rectMode(CENTER);
    stroke(0);
    strokeWeight(4);
    fill('#90e0ef');
    rect(role3PosX, height * 2 / 3 - 130, 500, 100); // 改為矩形
    noStroke();
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(24);
    text(role3Dialog, role3PosX, height * 2 / 3 - 130, 500, 100);
    rectMode(CORNER);
  }
  
  // 繪製生命值 (紅心)
  drawLives();
  
  // 繪製灑花動畫
  if (gameState === 'WIN_ANIMATION') {
    for (let p of confetti) {
      fill(p.color);
      noStroke();
      ellipse(p.x, p.y, p.size, p.size);
      p.y += p.speed;
      p.x += sin(frameCount * p.osc) * 2;
      if (p.y > height) p.y = random(-50, 0); // 循環落下
    }
    
    if (millis() - winAnimationTimer > 3000) {
      gameState = 'GAME_WIN';
    }
  }

  // 更新音樂合成器狀態
  musicSynth.update();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  // 垂直維持置中
  // 更新地面高度並且維持角色站在地面
  groundY = height * 2 / 3;
  if (restartBtn) {
    restartBtn.position(width / 2 - 50, height / 2 + 60);
  }
  if (soundBtn) {
    soundBtn.position(width - 150, 20);
  }
  if (!jumping) posY = groundY;
}

function keyPressed() {
  // 按下上鍵啟動跳躍（僅在未跳躍時）
  if (keyCode === UP_ARROW && !jumping && currentLevel !== 4) {
    jumping = true;
    vy = jumpSpeed;
  }

  // 當按下enter且顯示對話框時，更新角色2對話框
  if (keyCode === ENTER && showDialog) {
    let inputText = inputBox.value();
    
    if (currentLevel === 4) {
      if (!hasNameInput && inputText.trim() !== "") {
        playerName = inputText;
        hasNameInput = true;
        role2Dialog = playerName + "，要追上狗狗呦！";
        nameInputTime = millis();
      }
    // 檢查答案邏輯
    } else if (currentQ) {
      let ans = currentQ.getString('答案');
      if (inputText === ans) {
        // 答對了
        role2Dialog = currentQ.getString('答對回饋');
        answeredCorrectly = true;
        if (currentLevel === 1) level1CorrectCount++;
        if (currentLevel === 3) level2CorrectCount++;
      } else {
        // 答錯了
        lives--;
        if (lives <= 0) {
          gameState = 'GAME_OVER';
        } else {
          role2Dialog = "答錯了！扣一條命！\n去找阿鬼有提示喔！";
        }
      }
    }
    inputBox.value('');
  }

  // 按下 Tab 鍵跳關 (作弊功能)
  if (keyCode === TAB) {
    if (currentLevel < 4) {
      currentLevel++;
      level1CorrectCount = 0;
      level2CorrectCount = 0;
      posX = 100;
      answeredCorrectly = false;
      currentQ = null;
      hasSeenHint = false;
      hasNameInput = false;
      playerName = "";
      showRole7 = false;
      nameInputTime = 0;
      role2Dialog = (currentLevel === 4) ? "恭喜通關！" : "歡迎來到新世界！";
    }
    return false; // 防止瀏覽器預設的 Tab 切換焦點行為
  }
}

// 產生 CSV 格式的測驗卷資料（已移除，使用載入的 quiz.csv）
function generateQuestions() {
  // 不再需要生成隨機題目，資料從 quiz.csv 載入
}

// --- 新增的遊戲結束與重置功能 ---

function drawGameOver() {
  background('#0B1026'); // 1. 背景：夜晚深藍 (Midnight Blue)

  noStroke();
  
  // 星星 (固定隨機位置)
  randomSeed(99);
  fill(255, 255, 200);
  for (let i = 0; i < 50; i++) {
    let x = random(width);
    let y = random(height * 0.75); // 只在天空區域
    ellipse(x, y, random(2, 5));
  }

  // 2. 裝飾：像素雲朵 (夜晚版 - 灰藍色)
  fill('#4B5D67'); 
  // 左上雲
  rect(width * 0.1, height * 0.15, 100, 30);
  rect(width * 0.1 + 20, height * 0.15 - 20, 50, 20);
  // 右上雲
  rect(width * 0.8, height * 0.1, 120, 35);
  rect(width * 0.8 + 30, height * 0.1 - 25, 60, 25);
  // 中間小雲 (隨時間緩慢移動)
  let cloudX = (frameCount * 0.5) % (width + 100) - 50;
  rect(cloudX, height * 0.25, 60, 20);

  // 3. 地面：夜晚草地 (深色)
  fill('#2F4F4F'); // 深岩灰 (DarkSlateGray)
  rect(0, height * 0.75, width, height * 0.25);
  
  // 草地邊緣
  fill('#1A2F2F'); 
  rect(0, height * 0.75, width, 15);

  // 裝飾性像素小花/草 (暗色調)
  for (let i = 0; i < width; i += 120) {
    let offset = (i % 240 === 0) ? 0 : 10;
    fill('#006400'); // 深綠
    rect(i + 10, height * 0.75 - 10 + offset, 5, 10);
    fill('#800080'); // 紫色花
    rect(i + 8, height * 0.75 - 15 + offset, 9, 9);
  }

  // 4. 標題設計 (GAME OVER)
  textAlign(CENTER, CENTER);
  textSize(80);
  textStyle(BOLD);
  
  // 標題陰影
  fill(255, 255, 255, 30); // 白色光暈效果
  text("GAME OVER", width / 2 + 6, height / 2 - 60 + 6);
  
  // 標題本體
  stroke(255);
  strokeWeight(8);
  fill('#DC143C'); // 腥紅 (Crimson) 更有警示感
  text("GAME OVER", width / 2, height / 2 - 60);
  
  noFill();
  noStroke();
  
  // 在結束畫面也顯示生命值 (全灰)
  drawLives();
  
  // 確保輸入框隱藏，避免擋住畫面
  inputBox.hide();
  restartBtn.show();
}

function drawGameWin() {
  background('#0B1026'); // 1. 背景：夜晚深藍 (Midnight Blue)

  noStroke();
  
  // 星星 (固定隨機位置)
  randomSeed(99);
  fill(255, 255, 200);
  for (let i = 0; i < 50; i++) {
    let x = random(width);
    let y = random(height * 0.75); // 只在天空區域
    ellipse(x, y, random(2, 5));
  }

  // 2. 裝飾：像素雲朵 (夜晚版 - 灰藍色)
  fill('#4B5D67'); 
  // 左上雲
  rect(width * 0.1, height * 0.15, 100, 30);
  rect(width * 0.1 + 20, height * 0.15 - 20, 50, 20);
  // 右上雲
  rect(width * 0.8, height * 0.1, 120, 35);
  rect(width * 0.8 + 30, height * 0.1 - 25, 60, 25);
  // 中間小雲 (隨時間緩慢移動)
  let cloudX = (frameCount * 0.5) % (width + 100) - 50;
  rect(cloudX, height * 0.25, 60, 20);

  // 3. 地面：夜晚草地 (深色)
  fill('#2F4F4F'); // 深岩灰 (DarkSlateGray)
  rect(0, height * 0.75, width, height * 0.25);
  
  // 草地邊緣
  fill('#1A2F2F'); 
  rect(0, height * 0.75, width, 15);

  // 裝飾性像素小花/草 (暗色調)
  for (let i = 0; i < width; i += 120) {
    let offset = (i % 240 === 0) ? 0 : 10;
    fill('#006400'); // 深綠
    rect(i + 10, height * 0.75 - 10 + offset, 5, 10);
    fill('#800080'); // 紫色花
    rect(i + 8, height * 0.75 - 15 + offset, 9, 9);
  }
  
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(60);
  text("恭喜通關！", width / 2, height / 2 - 50);
  
  textSize(30);
  text("你抓到了調皮的狗狗！", width / 2, height / 2 + 20);
  
  restartBtn.show();
}

function resetGame() {
  gameState = 'PLAYING';
  restartBtn.hide();
  
  // 重置角色位置與狀態
  posX = width / 2;
  posY = groundY;
  facing = 1;
  vy = 0;
  jumping = false;
  
  lives = 3; // 重置生命值
  level1CorrectCount = 0; // 重置答對題數
  level2CorrectCount = 0; // 重置第二關答對題數
  currentLevel = 1; // 重置關卡
  // 重置對話與題目狀態
  role2Dialog = "嘿嘿 你好呀！";
  role3Dialog = "你好！";
  showRole3Dialog = false;
  answeredCorrectly = false;
  showDialog = false;
  currentQ = null;
  hasSeenHint = false;
  hasNameInput = false;
  playerName = "";
  showRole7 = false;
  nameInputTime = 0;
  role7X = 0;
  role7Y = 0;
  role7VX = 0;
  role7VY = 0;
  
  // 清空輸入框
  inputBox.value('');
  
  musicSynth.play('GAME');
}

function drawStartScreen() {
  background('#87CEEB'); // 1. 背景：明亮的天空藍 (Sky Blue)

  noStroke();

  // 2. 裝飾：像素雲朵 (使用矩形堆疊模擬 16-bit 像素感)
  fill(255);
  // 左上雲
  rect(width * 0.1, height * 0.15, 100, 30);
  rect(width * 0.1 + 20, height * 0.15 - 20, 50, 20);
  // 右上雲
  rect(width * 0.8, height * 0.1, 120, 35);
  rect(width * 0.8 + 30, height * 0.1 - 25, 60, 25);
  // 中間小雲 (隨時間緩慢移動)
  let cloudX = (frameCount * 0.5) % (width + 100) - 50;
  rect(cloudX, height * 0.25, 60, 20);

  // 3. 地面：療癒系草地
  fill('#98FB98'); // 淺綠色 (PaleGreen)
  rect(0, height * 0.75, width, height * 0.25);
  
  // 草地邊緣 (深色帶，增加層次感)
  fill('#3CB371'); // 中海綠 (MediumSeaGreen)
  rect(0, height * 0.75, width, 15);

  // 裝飾性像素小花/草 (隨機分佈的感覺)
  for (let i = 0; i < width; i += 120) {
    let offset = (i % 240 === 0) ? 0 : 10;
    fill('#228B22'); // 葉子
    rect(i + 10, height * 0.75 - 10 + offset, 5, 10);
    fill('#FFB6C1'); // 粉紅花朵
    rect(i + 8, height * 0.75 - 15 + offset, 9, 9);
  }

  // 4. 標題設計 (復古遊戲風格)
  textAlign(CENTER, CENTER);
  textSize(80);
  textStyle(BOLD);
  
  // 標題陰影 (深色偏移，營造立體感)
  fill(0, 0, 0, 50);
  text("MY GAME", width / 2 + 6, height / 2 - 160 + 6);
  
  // 標題本體 (亮粉色配白框)
  stroke(255);
  strokeWeight(8);
  fill('#FF69B4'); // HotPink
  text("MY GAME", width / 2, height / 2 - 160);
  noFill();
  noStroke();

  // 顯示說明文字
  fill(50);
  textSize(20);
  textStyle(BOLD);
  let instrY = height / 2 - 40;
  let lineH = 35;
  text("歡迎闖關！", width / 2, instrY);
  text("每答對兩題即可前往下一關", width / 2, instrY + lineH);
  text("有三次答錯機會 左上方愛心即為生命值", width / 2, instrY + lineH * 2);
  text("若答錯三次即直接失敗", width / 2, instrY + lineH * 3);
  
  fill('#FF4500');
  text("＊小提醒：同時按方向鍵+shift 可以加速呦！", width / 2, instrY + lineH * 4.5);

  // 5. 開始按鈕 (呼吸燈效果)
  let alpha = map(sin(frameCount * 0.1), -1, 1, 150, 255);
  
  // 按鈕背景框
  rectMode(CENTER);
  fill(255, 255, 255, alpha);
  rect(width / 2, height / 2 + 160, 320, 60, 15); // 圓角矩形
  
  // 按鈕文字
  fill('#FF4500'); // 橘紅色文字
  textSize(28);
  text("點擊畫面開始", width / 2, height / 2 + 160);
  
  rectMode(CORNER); // 恢復預設繪圖模式
  
  // 更新音樂合成器
  musicSynth.update();
}

function drawCountdown() {
  background('#87CEEB'); // 延續初始畫面的天空藍背景

  // 設定載入時間為 3 秒
  let duration = 3000;
  let elapsedTime = millis() - countdownTimer;
  let progress = elapsedTime / duration;

  // 倒數結束，切換到遊戲狀態
  if (progress >= 1) {
    if (startSound) {
      startSound.play();
    }
    
    gameState = 'PLAYING';
    return;
  }

  // 顯示 "LOADING..." 文字
  noStroke();
  fill(255);
  textSize(40);
  textStyle(BOLD);
  textAlign(CENTER, BOTTOM);
  text("LOADING...", width / 2, height / 2 - 20);

  // 繪製進度條外框
  let barWidth = 400;
  let barHeight = 40;
  let x = width / 2 - barWidth / 2;
  let y = height / 2;

  stroke(255);
  strokeWeight(6);
  noFill();
  rect(x, y, barWidth, barHeight);

  // 繪製分段進度塊 (Segmented Bar)
  noStroke();
  fill('#FF69B4'); // 使用與標題相同的粉紅色

  let totalSegments = 20; // 分成 20 格
  let padding = 6; // 內距
  let segmentGap = 4; // 格子間距
  
  // 計算單格寬度 (包含間距)
  let innerWidth = barWidth - padding * 2;
  let segmentTotalWidth = innerWidth / totalSegments;
  let segmentRectWidth = segmentTotalWidth - segmentGap;

  // 計算目前應該顯示幾格
  let currentSegments = floor(progress * totalSegments);

  for (let i = 0; i < currentSegments; i++) {
    let sx = x + padding + i * segmentTotalWidth;
    let sy = y + padding;
    let sh = barHeight - padding * 2;
    
    rect(sx, sy, segmentRectWidth, sh);
  }
  
  // 更新音樂合成器
  musicSynth.update();
}

function mousePressed() {
  // 瀏覽器通常需要使用者互動才能播放聲音，確保 AudioContext 已啟動
  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
  }

  if (gameState === 'START') {
    gameState = 'COUNTDOWN';
    countdownValue = 3;
    countdownTimer = millis();
  }
}

function toggleSound() {
  // 確保 AudioContext 已啟動，解決瀏覽器阻擋自動播放的問題
  if (getAudioContext().state !== 'running') {
    getAudioContext().resume();
  }

  isSoundOn = !isSoundOn;
  if (isSoundOn) {
    soundBtn.html('🔊 音效: 開');
    masterVolume(1.0);
    // 如果目前有音樂主題且未播放，則啟動
    if (musicSynth && !musicSynth.isPlaying && musicSynth.currentTheme) {
      musicSynth.osc.start();
      musicSynth.isPlaying = true;
    }
  } else {
    soundBtn.html('🔇 音效: 關');
    masterVolume(0);
    // 停止播放
    if (musicSynth && musicSynth.isPlaying) {
      musicSynth.osc.stop();
      musicSynth.isPlaying = false;
    }
  }
}

function drawLives() {
  for (let i = 0; i < 3; i++) {
    if (i < lives) {
      fill(255, 0, 0); // 紅色愛心
    } else {
      fill(150); // 灰色愛心 (失去生命)
    }
    noStroke();
    
    let x = 40 + i * 40; // 愛心 X 座標
    let y = 40;          // 愛心 Y 座標 (頂部凹槽)
    let size = 20;       // 愛心大小
    
    beginShape();
    vertex(x, y);
    bezierVertex(x - size / 2, y - size / 2, x - size, y + size / 3, x, y + size);
    bezierVertex(x + size, y + size / 3, x + size / 2, y - size / 2, x, y);
    endShape(CLOSE);
  }
}

function drawPortal(x, y) {
  push();
  translate(x, y);
  noStroke();
  // 旋轉動畫
  rotate(frameCount * 0.05);
  
  // 繪製發光傳送門
  for(let i = 0; i < 5; i++) {
    fill(100 + i * 20, 50, 255, 100 - i * 15);
    ellipse(0, 0, 100 - i * 10, 150 - i * 15);
  }
  
  // 中心亮點
  fill(255, 255, 255, 200);
  ellipse(0, 0, 20, 40);
  pop();
  
  // 文字提示
  fill(255);
  textAlign(CENTER);
  textSize(16);
  text("傳送門", x, y - 90 + sin(frameCount * 0.1) * 5);
}

function initConfetti() {
  confetti = [];
  for (let i = 0; i < 100; i++) {
    confetti.push({
      x: random(width),
      y: random(-height, 0),
      color: color(random(255), random(255), random(255)),
      speed: random(2, 5),
      size: random(5, 10),
      osc: random(0.05, 0.1)
    });
  }
}

// --- 音樂合成器類別 ---
class MusicSynthesizer {
  constructor() {
    this.osc = new p5.Oscillator();
    this.env = new p5.Envelope();
    // 設定波封 (Attack, Decay, Sustain, Release)
    this.env.setADSR(0.05, 0.1, 0.4, 0.2);
    this.env.setRange(0.2, 0); // 音量範圍
    
    this.currentTheme = null;
    this.noteIndex = 0;
    this.nextNoteTime = 0;
    this.isPlaying = false;
    
    // 定義各場景的旋律 (MIDI 音符編號)
    this.themes = {
      'START': {
        notes: [60, 64, 67, 71, 72, 71, 67, 64], // C Major 7 琶音 (復古感)
        duration: 12, // 每個音符持續幀數 (速度)
        type: 'square' // 方波 (8-bit 風格)
      },
      'COUNTDOWN': {
        notes: [72, 0, 72, 0, 72, 0, 84, 0], // 高音急促嗶聲
        duration: 8,
        type: 'sawtooth' // 鋸齒波 (機械感)
      },
      'GAME': {
        notes: [60, 62, 64, 67, 69, 67, 64, 62], // 五聲音階 (療癒感)
        duration: 20,
        type: 'triangle' // 三角波 (柔和)
      },
      'GAME_OVER': {
        notes: [55, 54, 53, 52, 0, 0, 0, 0], // 半音階下行 (失敗感)
        duration: 30,
        type: 'sine'
      }
    };
  }

  play(themeName) {
    // 如果已經在播放同一首主題曲，則不動作
    if (this.currentTheme === themeName && this.isPlaying) return;
    
    this.currentTheme = themeName;
    this.noteIndex = 0;
    this.nextNoteTime = frameCount;
    
    let theme = this.themes[themeName];
    if (theme) {
      this.osc.setType(theme.type);
      if (isSoundOn && !this.isPlaying) {
        this.osc.start();
        this.isPlaying = true;
      }
    }
  }

  update() {
    if (!this.isPlaying || !isSoundOn || !this.currentTheme) return;
    
    let theme = this.themes[this.currentTheme];
    
    // 簡單的編曲機邏輯
    if (frameCount >= this.nextNoteTime) {
      let midiNote = theme.notes[this.noteIndex];
      
      if (midiNote > 0) {
        let freq = midiToFreq(midiNote);
        this.osc.freq(freq);
        this.env.play(this.osc); // 觸發發聲
      }
      
      this.noteIndex = (this.noteIndex + 1) % theme.notes.length;
      this.nextNoteTime = frameCount + theme.duration;
    }
  }
  
  toggle() {
    if (!this.isPlaying && this.currentTheme) {
      this.osc.start();
      this.isPlaying = true;
    } else {
      this.osc.stop();
      this.isPlaying = false;
    }
  }
}
