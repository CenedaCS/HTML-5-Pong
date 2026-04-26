//board
let board;
let boardWidth = 500;
let boardHeight = 500;
let context;

//players
let playerWidth = 10;
let playerHeight = 50;
let playerVelocityY = 0;

let player1 = {
	x : 10,
	y : boardHeight/2,
	width : playerWidth,
	height : playerHeight,
	velocityY : playerVelocityY
}

let player2 = {
	x : boardWidth - playerWidth - 10,
	y : boardHeight/2,
	width : playerWidth,
	height : playerHeight,
	velocityY : playerVelocityY
}
//player scores
let player1score = 0;
let player2score = 0;

//ball

let ballHeight = 10;
let ballWidth = 10;
let ball = {
	x : boardWidth/2,
	y : boardHeight/2,
	height : ballHeight,
	width : ballWidth,
	velocityY : 2,
	velocityX : 1
}

window.onload = function() {
	board = document.getElementById("board");
	board.height = boardHeight;
	board.width = boardWidth;
	context = board.getContext("2d");// used for drawing on board/canvas
	
	//draw initial player1
	
	context.fillStyle = "White";
	context.fillRect(player1.x, player1.y, player1.width, player1.height);
	
	requestAnimationFrame(update);
	document.addEventListener("keydown", movePlayer);
	document.addEventListener("keyup", stopPlayer);
	
}
function update(){
	requestAnimationFrame(update);
	context.clearRect(0, 0, board.height, board.width);
	
	//player1
	context.fillStyle = "White";
	//player1.y += player1.velocityY;
	let nextPlayer1Y = player1.y + player1.velocityY;
	if (!outOfBounds(nextPlayer1Y)){
		player1.y = nextPlayer1Y;
	}
	context.fillRect(player1.x, player1.y, player1.width, player1.height);
	
	//player2 
	//player2.y += player2.velocityY;
	let nextPlayer2Y = player2.y + player2.velocityY;
	if (!outOfBounds(nextPlayer2Y)){
		player2.y = nextPlayer2Y;
	}
	context.fillRect(player2.x, player2.y, player2.width, player2.height);
		
	//ball
	context.fillStyle = "white";
	ball.x += ball.velocityX;
	ball.y += ball.velocityY;
	context.fillRect(ball.x, ball.y, ball.width, ball.height);
	if (ball.y < 0 || ball.y + ball.height > board.height){
		ball.velocityY *= -1;
	}
	
	//bounce ball back 
	if (detectCollision(ball, player1)){
		if (ball.x < player1.x + player1.width){//ball left side touches player1 right side.
			ball.velocityX *= -1;
		}		
	}
	else if (detectCollision(ball, player2)){
		if (ball.x + ball.width > player2.x){
			ball.velocityX *= -1;
		}
	}
	
	//game over or points system
	if (ball.x < 0){
		player2score ++;
		resetGame(1)
	}
	else if (ball.x + ball.width > board.width){
		player1score ++;
		resetGame(2)
	}
	
	//score visualising
	context.font = "45px sans-serif";
	context.fillText(player1score,boardWidth/5, 45);
	context.fillText(player2score,boardWidth*4/5 - 45, 45);
	
	//draw dotted line
	for (let i = 10; i < board.height; i += 25) {
   	context.fillRect(board.width / 2 - 10, i, 5, 5); 
	}
	
}
function outOfBounds(yPosition){
	return(yPosition < 0 || yPosition + playerHeight > boardHeight);
}
	
function movePlayer(e){
	//player1
	if (e.code == "KeyW"){
		player1.velocityY = -3;
	}
	else if (e.code == "KeyS"){ 
		player1.velocityY = 3;
	}
	//player2
	if (e.code == "ArrowUp"){
		player2.velocityY = -3;
	}
	else if (e.code == "ArrowDown"){
		player2.velocityY = 3;
	}
}	
function stopPlayer(e){
	//player 1
	if (e.code == "KeyW" || e.code == "KeyS"){
		player1.velocityY = 0;
	}
	//player 2
	if (e.code == "ArrowUp" || e.code == "ArrowDown"){
		player2.velocityY = 0;
	}
}	
function detectCollision(a, b){
	return a.x < b.x + b.width && // a's top left corner doesn't reach b's top right corner
	a.x + a.width > b.x && // a's top right corner passes b's top left corner
	a.y < b.y + b.height && // a's bottom left corner doesn't reach b's bottom left corner
	a.y + a.height > b.y; // a's bottom right corner pass b's top left corner
}
function resetGame(direction){
	ball = {
		x : boardWidth/2,
		y : boardHeight/2,
		height : ballHeight,
		width : ballWidth,
		velocityY : 2,
		velocityX : direction
	}
}