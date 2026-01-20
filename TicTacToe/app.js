const cellElements = document.querySelectorAll(".game-board .cell");
const player1 = document.querySelector(".players .player1");
const player2 = document.querySelector(".players .player2");
const result = document.querySelector(".result");
const resultText = document.querySelector(".result h1");
const restart_button = document.querySelector(".result button")

const winner_Condition = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]
const playerO = "O";
const playerX = "X";
let toggleTurn = true;
// cellElements.forEach(cell => {
//     cell.onclick = () => {
//         let currentPlayer = toggleTurn ? playerO : playerX;
//         cell.classList.add('disabled');
//         // addInCell------>//cell.innerText = currentPlayer;
//         //toggleTurn = !toggleTurn;
//         addInCell(cell,currentPlayer);
//         if(winnerCheck(currentPlayer)){
//             //console.log(currentPlayer + " WINNER");
//             result.classList.remove('inactive');
//             resultText.innerText = currentPlayer + " WIN THE GAME";
//         }else if(isDraw()){
//             //console.log("Draw!!");
//             result.classList.remove('inactive');
//             resultText.innerText = "DRAW THE GAME";
//         }
//         swapPlayer();
//     }
// });
let currentPlayer = "";
for(let cell of cellElements){
    cell.addEventListener('click',function(){
        let currentPlayer = toggleTurn ? playerO : playerX;
        cell.classList.add('disabled');
        // addInCell------>//cell.innerText = currentPlayer;
        //toggleTurn = !toggleTurn;
        addInCell(cell,currentPlayer);
        if(winnerCheck(currentPlayer)){
            //console.log(currentPlayer + " WINNER");
            result.classList.remove('inactive');
            resultText.innerText = currentPlayer + " WIN!!";
        }else if(isDraw()){
            //console.log("Draw!!");
            result.classList.remove('inactive');
            resultText.innerText = "TIE!!";
        }
        swapPlayer();
    })
}

function winnerCheck(currentPlayer){
    return winner_Condition.some(condition => {
        return condition.every(index => {
            return cellElements[index].classList.contains(currentPlayer);
        })
    })
}

function isDraw(){
    return [...cellElements].every(cell => {
        return cell.classList.contains(playerX) || cell.classList.contains(playerO);
    })
}

function swapPlayer(){
    toggleTurn = !toggleTurn;
    if(toggleTurn){
        player1.classList.add('active');
        player2.classList.remove('active');
    }else{
        player2.classList.add('active');

        player1.classList.remove('active');
    }
}

player1.addEventListener('click',function(){
    player1.classList.add('active');
    player2.classList.remove('active');
    player1.classList.add('disabled');
    player2.classList.add('disabled');
})

player2.addEventListener('click',function(){
    player2.classList.add('active');
    player1.classList.remove('active');
    player1.classList.add('disabled');
    player2.classList.add('disabled');
})

function addInCell(cell,currentPlayer){
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer);
}

restart_button.onclick = () => {
    location.reload();
}
