let score = 0;
let level = 0;
let acceptClick = false;
const roundEl = document.getElementById('round')
const scoreEl = document.getElementById('score')
const startbtn = document.getElementById('start');
const colors = ["0", '1', '2', '3'];
let randomSequence = []
let index = 0;
let gameStart = false;
let gameOver = true;

startbtn.addEventListener('click', ()=> {
    gameStart = true;
    level = 1;
    index = 0;
    gameOver = false;
    score = 0;
    randomSequence = [];
    
    scoreEl.textContent = `Score : ${score}`;
    roundEl.textContent = `Level : ${level}`;
    roundEl.style.color = 'chocolate';
    startbtn.style.display = 'none';
    document.querySelector('.intro').style.display= 'none';
    playGame();
    
})


const getRandom = function ()
{
    return Math.floor(Math.random()*colors.length);
}


function blink(idx){
    // console.log(document.getElementById(`button${idx}`))
    document.getElementById(`button-${idx}`).classList.add('blink');
    setTimeout(() => {
        // console.log(document.getElementById(`button${idx}`))
        document.getElementById(`button-${idx}`).classList.remove('blink')
    }, 750);
}


function playGame() {
    index  = 0;
    setTimeout(function () {
        let randomNumber = getRandom();
        randomSequence.push(randomNumber);
        blink(randomNumber);
        acceptClick = true;
    }, 750);
    
}

document.querySelectorAll('.container>button').forEach(btn => {
    btn.addEventListener('click', function(){
        if(randomSequence[index] == btn.id.split('-')[1])
        {
            score += 1;
            scoreEl.textContent = `Score : ${score}`;
            index++;
        }
        else{
            roundEl.textContent = `Game Over !!! Better Luck next time`;
            roundEl.style.color = 'red';
            startbtn.style.display = 'block';
            document.querySelector('.intro').style.display= 'block';

            return;
        }
        if(index === level)
        {
            if(level === 10)
            {
                roundEl.textContent = `🥳You Have Won The Game!!!🥳`
                // roundEl.style.disabled = true;
                roundEl.style.color='green';
                startbtn.style.display = 'block';
                document.querySelector('.intro').style.display= 'block';
                return
            }
            level += 1;
            // score += 1;
            roundEl.textContent = `Level : ${level}`;
            playGame();
        }
    })})