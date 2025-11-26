let gameStart = false;
let round = 1;
let gameOver = false;
const roundEl = document.getElementById('round')
const scoreEl = document.getElementById('score')
const startbtn = document.getElementById('start');
const colors = ["0", '1', '2', '3'];
document.querySelectorAll('colors').forEach((el) => el.style.disabled = true)
let totalScore = 0;
let roundScore = 0;
let index = 0;
let randomSequence = [];
let clickedSequence = [];
let acceptClick = false;

startbtn.addEventListener('click', ()=> {
    gameStart = true;
    round = 1;
    index = 0;
    gameOver = false;
    totalScore = 0;
    roundScore = 0;
    randomSequence = [];
    clickedSequence =[];
    scoreEl.textContent = `Score : ${totalScore}`;
    roundEl.textContent = `Round : ${round}`;
    roundEl.style.color = 'chocolate';
    startbtn.style.display = 'none';
    console.log(randomSequence, clickedSequence)
    // startGame(gameStart);
    playRound(1);
    
})

document.querySelectorAll('.container>button').forEach(btn => {
    btn.addEventListener('click', function(){
        if(acceptClick)
        {
            console.log('click considered');
            clickedSequence.push(btn.id.split('-')[1]);
            console.log(clickedSequence , "pushed here once")
            
            if(clickedSequence[clickedSequence.length - 1] == randomSequence[index])
            {
                index++;
                roundScore += 1;
            }
            else{
                gameOver = true;
                acceptClick = false;
                document.querySelectorAll('colors').forEach((el) => el.style.disabled = true)

                scoreEl.textContent = `Score : ${totalScore + roundScore}`;
                roundEl.textContent = `Game Over !!! Better Luck next time`;
                roundEl.style.color = 'red';
                startbtn.style.display = 'block';
                return;
            }
            if(clickedSequence.length === round)
            {
                acceptClick = false;
                index = 0;
                totalScore += roundScore;
                round += 1;
                scoreEl.textContent = `Score : ${totalScore}`;
                roundEl.textContent = `Round: ${round}`;
                playRound(round);
                document.querySelectorAll('colors').forEach((el) => el.style.disabled = true)
                acceptClick = false;
                // checkClickedSequence()
            }
        }
        
    })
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

function blinkSequence(roundNumber){
    
    let i = 0;
    randomSequence=[];
        const timer = setInterval(function(){
            const idx = getRandom();
            console.log(idx)
            
            randomSequence.push(idx);
            blink(idx);
            i++;
            if(i === round) {
                clearInterval(timer);
                acceptClick = true;
                document.querySelectorAll('colors').forEach((el) => el.style.disabled = false)

                // checkClickedSequence(randomSequence);
            }

        }, 1000);
    
        
}

function checkClickedSequence()
{
    for(let i = 0; i < round; i++)
    {
        if(clickedSequence[i] === String(randomSequence[i]))
        {
            roundScore += 1;
        }
        else{
            gameOver = true;
            acceptClick = false;
            document.querySelectorAll('colors').forEach((el) => el.style.disabled = true)

            scoreEl.textContent = `Score : ${totalScore + roundScore}`;
            roundEl.textContent = `Game Over !!! Better Luck next time`;
            roundEl.style.color = 'red';
            startbtn.style.display = 'block';
            return;
        }
    }
    totalScore += roundScore;
    round += 1;
    scoreEl.textContent = `Score : ${totalScore}`;
    roundEl.textContent = `Round: ${round}`;
    playRound(round);
    document.querySelectorAll('colors').forEach((el) => el.style.disabled = true)
    acceptClick = false;

}


 function playRound(round)
 
{
    randomSequence = [];
    clickedSequence = [];
    roundScore = 0;
    if(gameOver)
    {
        scoreEl.textContent = `Score : ${totalScore}`;
        return;
    }
    if(round === 10)
    {
        scoreEl.textContent = `Score : ${totalScore}`;
        return;
    }
    blinkSequence(round)
    // playRound(n+1);

}