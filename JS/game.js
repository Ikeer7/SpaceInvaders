var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");


var bgPattern;
var tileReady = false;
var tileImage = new Image();
tileImage.onload = function () {
    tileReady = true;
    bgPattern = ctx.createPattern(tileImage, "repeat");
};
//tileImage.src = "images/bgPattern.png";

var bottomMargin = 80;
var keysDown = {};



var gameObjects = [];

var ship = new player("images/player/player.png",0,window.innerHeight-bottomMargin,0);

addGameObject(ship);

function addGameObject(go) {
    gameObjects.push(go);
}
var CheckCollision = function(gameObject1,gameObject2){
	return(
		gameObject1.x <= (gameObject2.x + 32)
		&& gameObject2.x <= (gameObject1.x + 32)
		&& gameObject1.y <= (gameObject2.y + 32)
		&& gameObject2.y <= (gameObject1.y + 32)
	);
};
var CollidedWithEnemy = function(gameObject1,gameObject2)
{
		if(CheckCollision(gameObject1,gameObject2))
		{
			gameObjects.splice(gameObjects.indexOf(gameObject1),1);
			gameObjects.splice(gameObjects.indexOf(gameObject2),1);
			
		}
};
var checkWall = function (gameObject)
{
	var size = gameObject.img.width;             

	var minX = 0;
	var maxX = canvas.width - size;

	if (gameObject.x < minX) gameObject.x = minX;   // izquierda
	if (gameObject.x > maxX) gameObject.x = maxX;   // derecha
};

function start() {
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;
	document.body.style.margin = "0";
	canvas.style.position = "absolute";
	
	document.body.appendChild(canvas);
	
	
	//input
	
	addEventListener("keydown",function(e){
	keysDown[e.keyCode] = true;
	},false);

	addEventListener("keyup",function(e){
	delete keysDown[e.keyCode];
	},false);
	
	var w = window;
	requestAnimationFrame = w.requestAnimationFrame || w.webkitRequestAnimationFrame || w.msRequestAnimationFrame || w.mozRequestAnimationFrame;
	
    for (let go of gameObjects) {
        go.start();
    }

}

function update(dt) {

    for (var i = 0;i<gameObjects.length;i++) {
		if(gameObjects[i].name == "player"){
		 gameObjects[i].update(dt,keysDown);
		 checkWall(gameObjects[i]);
		}else{
			gameObjects[i].update(dt);
		}
    }
	
	// for(var i = 0; i<gameObjects.length;i++){
		// for( var j= 1; i < gameObjects.length-1; j++){
			// if(gameObjects[i].name == "playerShot" && gameObjects[j].name == "Enemy")
			// {
				// CollidedWithEnemy(gameObjects[i],gameObjects[j]);
			// }
		// }
	// }
	
	
}

function render() {
    // Background
    if (tileReady) {
        ctx.fillStyle = bgPattern;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Render in z-order
    gameObjects.sort((a, b) => a.z - b.z);

    for (let go of gameObjects) {
		go.render(ctx);
    }
}

var lastTime = 0;

function main(timestamp) {
    if (!lastTime) lastTime = timestamp;
    var dt = (timestamp - lastTime) / 1000;

    update(dt);
    render();

    lastTime = timestamp;
    requestAnimationFrame(main);
}

start();
requestAnimationFrame(main);

