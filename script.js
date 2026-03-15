let symbols = ["🐰","🍌","🍎","🍇","🐱","🍓","🤖","🎠","🗽","🕝"];

let cards = [...symbols, ...symbols];

cards.sort(()=> Math.random() - 0.5);

let board = document.getElementById("board");

let firstCard = null;
let secondCard = null;
let lock = false;

let points = 0;
let moves = 0;

let pointsDisplay = document.getElementById("points");
let movesDisplay = document.getElementById("moves");

cards.forEach(symbol => {

let card = document.createElement("div");

card.classList.add("card");

card.dataset.symbol = symbol;

card.innerHTML="?";

card.onclick = function(){

if(lock || card.classList.contains("flipped")) return;

card.innerHTML = symbol;

card.classList.add("flipped");

if(!firstCard){
firstCard = card;
}
else{

secondCard = card;

moves++;
movesDisplay.innerText = moves;

lock = true;

if(firstCard.dataset.symbol === secondCard.dataset.symbol){

points += 10;
pointsDisplay.innerText = points;

firstCard = null;
secondCard = null;
lock = false;

}
else{

points -= 2;
pointsDisplay.innerText = points;

setTimeout(()=>{

firstCard.innerHTML="?";
secondCard.innerHTML="?";

firstCard.classList.remove("flipped");
secondCard.classList.remove("flipped");

firstCard = null;
secondCard = null;

lock = false;

},800);

}

}

};

board.appendChild(card);

});