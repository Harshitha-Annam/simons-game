let gameStart = false;
let round = 1;
let gameOver = false;
const roundEl = document.getElementById('round')
const scoreEl = document.getElementById('score')

const colors = ["0", '1', '2', '3'];

let totalScore = 0;
let roundScore = 0;

let randomSequence = [];
let clickedSequence = [];

document.getElementById('start').addEventListener('click', ()=> {
    gameStart = true;
    // startGame(gameStart);
    playRound(1);
    
})

document.querySelectorAll('.container>button').forEach(buttonNode => {
        buttonNode.addEventListener('click', function(){
            console.log(randomSequence);
            console.log(buttonNode.id.split('-')[1])
            if(buttonNode.id.split('-')[1] == randomSequence[i])
            {
                roundScore += 1;
                console.log(buttonNode.id.split('-')[1])
                i++;
            }
            else{
                gameStart = false;
                console.log('gameOver');
            }
        })
    })

async function playRound(n)
{
    if(gameOver)
    {
        scoreEl.textContent = `Score : ${totalScore}`;
        return;
    }
    if(n === 10)
    {
        scoreEl.textContent = `Score : ${totalScore}`;
        return;
    }
    blinkSequence(n)
    // playRound(n+1);

}

const getRandom = function ()
{
    return Math.floor(Math.random()*colors.length);
}


// const timer = setInterval(function(){
//     const idx = getRandom();
//     console.log(idx)

//    blink(idx);

// }, 1000);

function blink(idx){
    // console.log(document.getElementById(`button${idx}`))
    document.getElementById(`button-${idx}`).classList.add('blink');
    setTimeout(() => {
        // console.log(document.getElementById(`button${idx}`))
        document.getElementById(`button-${idx}`).classList.remove('blink')
    }, 750);
}


function blinkSequence(roundNumber){
    
    let i = 1;
    randomSequence=[];
        const timer = setInterval(function(){
            const idx = getRandom();
            console.log(idx)
            
            randomSequence.push(idx);
            blink(idx);
            i++;
            if(i === roundNumber+1) {
                clearInterval(timer);
                checkClickedSequence(randomSequence);
            }

        }, 1000);
    
        
}

// blinkSequence(5);



function checkClickedSequence(randomSequence)
{
    let roundScore = 0;
    let i = 0;
    console.log(randomSequence)
    console.log(document.querySelectorAll('.container>button'))
    
    if(i == round)
    {
        totalScore += roundScore;
        scoreEl.textContent = `Score : ${totalScore}`;
        round += 1;
        roundEl.textContent = `Round : ${round}`;
        playRound(round)
    }
    
    // roundEl.textContent = `Round: ${round+1}`;
    // round+=1;

}
// checkClickedSequence([]);

// function startGame(gameStart)
// {
      
//         clickedSequence= [];
//         blinkSequence(round);
//         // checkClickedSequence(clickedSequence);
        

    
// // checkClickedSequence(randomSequence)
// }