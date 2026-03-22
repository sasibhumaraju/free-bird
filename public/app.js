document.addEventListener('DOMContentLoaded', () => {

  const bird = document.querySelector('.bird')
  const gameDisplay = document.querySelector('.game-container')
  const ground = document.querySelector('.ground')
  const replayBtn = document.querySelector('.replay-btn')
  const gameOverScreen = document.querySelector('.game-over-screen')
  const scoreElement = document.querySelector('.score');

  let birdLeft = 220
  let birdBottom = 100
  let gravity = 2
  let isGameOver = false
  let gap = 430
  let score = 0;

  let gameTimerId;
  let obstacleTimerId;
  function startGameLoop() {
    isGameOver = false

    // reset bird position
    birdBottom = 100
    birdLeft = 220

    bird.style.bottom = birdBottom + 'px'
    bird.style.left = birdLeft + 'px'

     gameOverScreen.classList.add('hidden')
    document.addEventListener('keyup', control)
  
    gameTimerId = setInterval(startGame, 20)
    generateObstacle()
  }
  startGameLoop()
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
          scoreElement.textContent = "P: "+score;
          scoreElement.style.backgroundColor = '#000000';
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

    isGameOver = true
    clearInterval(gameTimerId)
    clearTimeout(obstacleTimerId)
    document.removeEventListener('keyup', control)
    gameOverScreen.classList.remove('hidden')

    const gameOverText = document.createElement('h1')
    gameOverText.innerHTML = 'Game Over'
    gameOverText.style.position = 'absolute'
    gameOverText.style.top = '200px'
    gameOverText.style.left = '130px'
    gameOverText.style.color = 'red'

    const gameOverImage = document.createElement('img')
    gameOverImage.src = 'GameOver.png'   
    gameOverImage.style.width = '190px'
    gameOverImage.style.display = 'block'
    gameOverImage.style.margin = '300px auto'
    gameOverImage.style.position = 'absolute'
    gameOverImage.style.zIndex = '10'  
    gameOverImage.style.left = '180px'
    // gameDisplay.appendChild(gameOverImage)

    console.log('Game Over')
  }

  function resetGame() {

    document.querySelectorAll('.obstacle').forEach(el => el.remove())
    document.querySelectorAll('.topObstacle').forEach(el => el.remove())

    startGameLoop()
  }

  // BUTTON EVENTS
  // startBtn.addEventListener('click', startGame)
  replayBtn.addEventListener('click', resetGame)

})


function openLeaderboard() {
  document.getElementById("leaderboard").classList.remove("hidden");
}

function openTopPlayers() {
  document.getElementById("topPlayers").classList.remove("hidden");
}

function closeOverlay() {
  document.getElementById("leaderboard").classList.add("hidden");
  document.getElementById("topPlayers").classList.add("hidden");
}




// =========

// document.addEventListener('DOMContentLoaded', () => {

//   const bird = document.querySelector('.bird')
//   bird.style.left = '220px'
//   bird.style.bottom = '100px'
//   const gameDisplay = document.querySelector('.game-container')
//   const startScreen = document.querySelector('.start-screen')
//   const gameOverScreen = document.querySelector('.game-over-screen')
//   const startBtn = document.querySelector('.start-btn')
//   const replayBtn = document.querySelector('.replay-btn')

//   let birdLeft = 220
//   let birdBottom = 100
//   let gravity = 2
//   let isGameOver = true
//   let gap = 430
//   let gameTimerId

//   // START GAME
//   function startGame() {
//     isGameOver = false
//     startScreen.classList.add('hidden')
//     gameOverScreen.classList.add('hidden')

//     birdBottom = 100
//     birdLeft = 220

//     bird.style.left = birdLeft + 'px'
//     bird.style.bottom = birdBottom + 'px'

//     document.addEventListener('keyup', control)

//     gameTimerId = setInterval(() => {
//       birdBottom -= gravity
//       bird.style.bottom = birdBottom + 'px'
//     }, 20)

//     generateObstacle()
//   }

//   // CONTROL
//   function control(e) {
//     if (e.keyCode === 32) {
//       jump()
//     }
//   }

//   function jump() {
//     if (birdBottom < 500) {
//       birdBottom += 50
//       bird.style.bottom = birdBottom + 'px'
//     }
//   }

//   // OBSTACLES
//   function generateObstacle() {

//     if (isGameOver) return

//     let obstacleLeft = 500
//     let randomHeight = Math.max(Math.random() * 150 - 40, 0)
//     let obstacleBottom = randomHeight

//     const obstacle = document.createElement('div')
//     const topObstacle = document.createElement('div')

//     obstacle.classList.add('obstacle')
//     topObstacle.classList.add('topObstacle')

//     gameDisplay.appendChild(obstacle)
//     gameDisplay.appendChild(topObstacle)

//     obstacle.style.left = obstacleLeft + 'px'
//     topObstacle.style.left = obstacleLeft + 'px'

//     obstacle.style.bottom = obstacleBottom + 'px'
//     topObstacle.style.bottom = obstacleBottom + gap + 'px'

//     function moveObstacle() {

//       if (isGameOver) {
//         clearInterval(timerId)
//         return
//       }

//       obstacleLeft -= 2

//       obstacle.style.left = obstacleLeft + 'px'
//       topObstacle.style.left = obstacleLeft + 'px'

//       if (obstacleLeft < -60) {
//         clearInterval(timerId)
//         obstacle.remove()
//         topObstacle.remove()
//       }

//       // COLLISION
//       if (
//         obstacleLeft > 200 &&
//         obstacleLeft < 280 &&
//         birdLeft === 220 &&
//         (
//           birdBottom < obstacleBottom + 153 ||
//           birdBottom > obstacleBottom + gap - 200
//         ) ||
//         birdBottom <= 0
//       ) {
//         gameOver()
//         clearInterval(timerId)
//       }
//     }

//     let timerId = setInterval(moveObstacle, 20)

//     setTimeout(generateObstacle, 2500)
//   }

//   // GAME OVER
//   function gameOver() {
//     isGameOver = true

//     clearInterval(gameTimerId)
//     document.removeEventListener('keyup', control)

//     gameOverScreen.classList.remove('hidden')
//   }

//   // RESET GAME
//   function resetGame() {

//     document.querySelectorAll('.obstacle').forEach(el => el.remove())
//     document.querySelectorAll('.topObstacle').forEach(el => el.remove())

//     startGame()
//   }

//   // BUTTON EVENTS
//   startBtn.addEventListener('click', startGame)
//   replayBtn.addEventListener('click', resetGame)

// })