class WebAudioManager {
  constructor() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.buffers = {};
    this.activeMusic = null;
    this.musicGain = this.ctx.createGain(); // for volume control
    this.musicGain.connect(this.ctx.destination);
  }

  async load(name, url) {
    const res = await fetch(url);
    const arrayBuffer = await res.arrayBuffer();
    this.buffers[name] = await this.ctx.decodeAudioData(arrayBuffer);
  }

  play(name) {
    const buffer = this.buffers[name];
    if (!buffer) return;

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.ctx.destination);
    source.start(0);
  }

  // 🎵 BGM function
  playMusic(name, loop = true) {
    const buffer = this.buffers[name];
    if (!buffer) return;

    // Stop previous music if playing
    if (this.activeMusic) {
      this.activeMusic.stop();
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = loop;

    source.connect(this.musicGain);
    source.start(0);

    this.activeMusic = source;
  }

  stopMusic() {
    if (this.activeMusic) {
      this.activeMusic.stop();
      this.activeMusic = null;
    }
  }

  setMusicVolume(value) {
    this.musicGain.gain.value = value; // 0 to 1
  }
}

const audioManager = new WebAudioManager();

// Load game sounds
audioManager.load("jump", "sounds/audio_wing.ogg", 0.5);
audioManager.load("hit", "sounds/audio_hit.ogg", 0.6);
audioManager.load("score", "sounds/audio_point.ogg", 0.7);
audioManager.load("die", "sounds/audio_die.ogg", 0.3);
audioManager.load("bgm", "sounds/bg.mp3");


document.addEventListener('DOMContentLoaded', () => {

  const bird = document.querySelector('.bird')
  const gameDisplay = document.querySelector('.game-container')
  const ground = document.querySelector('.ground')
  const replayBtn = document.querySelector('.replay-btn')
  const gameOverScreen = document.querySelector('.game-over-screen')
  const scoreElement = document.querySelector('.score');
  const replyButton = document.querySelector('.replay-btn');

  let birdLeft = 220
  let birdBottom = 100
  let gravity = 2
  let isGameOver = false
  let gap = 430
  let score = 0;

  let gameTimerId;
  let obstacleTimerId;
   function handleInput(e) {
      if (e.target.closest('.bottom-nav') || 
          e.target.closest('.replay-btn') || 
          e.target.closest('.overlay')) {
        return;
      }
     // Only prevent if touching game area
      if (e.target.closest('.game-container')) {
        e.preventDefault();
      }

      jump();
    }

  // gameDisplay.addEventListener('touchstart', handleInput); 
  gameDisplay.addEventListener('pointerdown', handleInput);

    gameOverScreen.classList.remove('hidden')

    function startGameLoop() {
      isGameOver = false

      audioManager.playMusic("bgm");
      // reset bird position
      birdBottom = 100
      birdLeft = 220

      bird.style.bottom = birdBottom + 'px'
      bird.style.left = birdLeft + 'px'

      gameOverScreen.classList.add('hidden')

      document.addEventListener('keyup', control);

    
      gameTimerId = setInterval(startGame, 20)
      generateObstacle()
    }

  // startGameLoop()
  // gravity movement
  function startGame() {  
    birdBottom -= gravity
    bird.style.bottom = birdBottom + 'px'
    bird.style.left = birdLeft + 'px'
  } 

  // starts game
  // let gameTimerId = setInterval(startGame, 20)

  // keyboard control
  function control(e) { 
    if (e.keyCode === 32) { 
      jump()
    } 
  } 

  // document.addEventListener('keyup', control)

  // jump function
  function jump() { 
    if (isGameOver) return; 
    audioManager.play("jump");  
    if (birdBottom < 500) { 
      birdBottom += 50  
      bird.style.bottom = birdBottom + 'px' 
    } 
  }

  // obstacle generator
  function generateObstacle() {
    let hasScored = false; 

    if (isGameOver) return

    let obstacleLeft = 500
    // let randomHeight = Math.random() * 150
    let randomHeight = Math.max(Math.random() * 150 - 40, 0)
    let obstacleBottom = randomHeight

    const obstacle = document.createElement('div')
    const topObstacle = document.createElement('div')

    obstacle.classList.add('obstacle')
    topObstacle.classList.add('topObstacle')

    gameDisplay.appendChild(obstacle)
    gameDisplay.appendChild(topObstacle)

    obstacle.style.left = obstacleLeft + 'px'
    topObstacle.style.left = obstacleLeft + 'px'

    obstacle.style.bottom = obstacleBottom + 'px'
    topObstacle.style.bottom = obstacleBottom + gap + 'px'

    function moveObstacle() {

      // stop pipes if game over
      if (isGameOver) {
        clearInterval(timerId)
        return
      }

      obstacleLeft -= 2

      obstacle.style.left = obstacleLeft + 'px'
      topObstacle.style.left = obstacleLeft + 'px'

      // remove pipes when off screen
      if (obstacleLeft < -60) {
        clearInterval(timerId)

        if (gameDisplay.contains(obstacle))
          gameDisplay.removeChild(obstacle)

        if (gameDisplay.contains(topObstacle))
          gameDisplay.removeChild(topObstacle)
      }

      if(!hasScored && obstacleLeft + 60 < birdLeft ) {
          hasScored = true;
          score++;
          audioManager.play("score");
          scoreElement.textContent = "P "+score;
          // scoreElement.style.backgroundColor = '#000000';
          console.log(score)
        }

      // collision detection
      if (
        obstacleLeft > 171 &&
        obstacleLeft < 269 &&
        birdLeft === 220 &&
        (
          birdBottom < obstacleBottom + 153 ||
          birdBottom > obstacleBottom + gap - 190
        ) ||
        birdBottom <= 0
      ) {
        clearInterval(timerId)
        gameOver()
      } 

    }

    let timerId = setInterval(moveObstacle, 20)

    if (!isGameOver) {
     obstacleTimerId = setTimeout(generateObstacle, 2500)
    }
  }

  // generateObstacle()

  // game over function
  function gameOver() {

    audioManager.stopMusic();
    audioManager.play("hit");
    audioManager.play("die");
    isGameOver = true
    clearInterval(gameTimerId)
    clearTimeout(obstacleTimerId)
  
    document.removeEventListener('keyup', control)

    gameOverScreen.classList.remove('hidden')

    replyButton.textContent = "Replay"
    updateScore(score);
    score = 0;

    console.log('Game Over')
  }

  function resetGame() {
    scoreElement.textContent = "P "+score;
    document.querySelectorAll('.obstacle').forEach(el => el.remove())
    document.querySelectorAll('.topObstacle').forEach(el => el.remove())

    startGameLoop()
  }

  // BUTTON EVENTS
  // startBtn.addEventListener('click', startGame)
  replayBtn.addEventListener('click', resetGame)

})


function openLeaderboard() {
  getLeaderboardWithUser()
  document.getElementById("leaderboard").classList.remove("hidden");
}

function openTopPlayers() {
  document.getElementById("topPlayers").classList.remove("hidden");
}

function closeOverlay() {
  document.getElementById("leaderboard").classList.add("hidden");
  document.getElementById("topPlayers").classList.add("hidden");
}


