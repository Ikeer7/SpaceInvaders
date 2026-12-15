var canvas = document.createElement("canvas");
var ctx = canvas.getContext("2d");


var bgPattern;
var tileReady = false;
var tileImage = new Image();
tileImage.onload = function () {
    tileReady = true;
    bgPattern = ctx.createPattern(tileImage, "repeat");
};

var bottomMargin = 80;
var keysDown = {};



var gameObjects = [];

var ship = new player("images/player/player.png",0,window.innerHeight-bottomMargin,0);

addGameObject(ship);

var army = new enemyArmy(40,60);
addGameObject(army);
army.create();

var score = 0;
var difficulty =0;

function addGameObject(go) {
    gameObjects.push(go);
}
var CheckCollision = function(gameObject1,gameObject2){
	return(
		gameObject1.isInitialized
		&& gameObject2.isInitialized
		&& gameObject1.x <= (gameObject2.x + gameObject2.img.width)
		&& gameObject2.x <= (gameObject1.x + gameObject1.img.width)
		&& gameObject1.y <= (gameObject2.y + gameObject2.img.height)
		&& gameObject2.y <= (gameObject1.y + gameObject1.img.height)
	);
};
var CollidedWithEnemy = function(gameObject1,gameObject2)
{
		if(CheckCollision(gameObject1,gameObject2))
		{
			gameObjects.splice(gameObjects.indexOf(gameObject1),1);
			gameObjects.splice(gameObjects.indexOf(gameObject2),1);
			army.remove(gameObject2);
			score += 10*(5-gameObject2.row) ;
			return true;
		}
		return false;
};
var collidedWithPlayer = function (gameObject1, gameObject2) {
    if (CheckCollision(gameObject1, gameObject2)) {
        gameObjects.splice(gameObjects.indexOf(gameObject1), 1);
        if (gameObject2.health == 1) {
            location.reload();
        } else {
            gameObject2.health--;
			console.log(gameObject2.health);
        }
        return true;
    }
    return false;
};

var checkWall = function (gameObject)
{
	var size = gameObject.img.width;             

	var minX = 0;
	var maxX = canvas.width - size;

	if (gameObject.x < minX) gameObject.x = minX;
	if (gameObject.x > maxX) gameObject.x = maxX;
};

function start() {
	canvas.width = window.innerWidth;
	canvas.height = window.innerHeight;
	document.body.style.margin = "0";
	canvas.style.position = "absolute";
	
	document.body.appendChild(canvas);
	
	
	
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
		}else if(gameObjects[i].name == "enemyArmy"){
			gameObjects[i].update(dt);
			if(gameObjects[i].IsEmpty){
			
			console.log("Crea de nuevo");
			gameObjects.splice(gameObjects.indexOf(gameObjects[i]),1);
			var army = new enemyArmy(40,60);
			army.create();
			addGameObject(army);
			
		};
			
		}else{
			gameObjects[i].update(dt);
		}
    }
	

	var shots = gameObjects.filter(go => go.name == "playerShot");
	var enemyShots = gameObjects.filter(go => go.name == "enemyShot");
	var enemies = gameObjects.filter(go => go.name == "Enemy");
	
	

	for(let shot of shots)
	{
		enemies.some(target => gameObjects.includes(target) && CollidedWithEnemy(shot,target));
	}
	for (let shot of enemyShots) {
    collidedWithPlayer(shot, ship);
	}
}

function render() {
    if (tileReady) {
        ctx.fillStyle = bgPattern;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    gameObjects.sort((a, b) => a.z - b.z);

    for (let go of gameObjects) {
		go.render(ctx);
    }
	
	// Health
	ctx.fillStyle = "rgb(250, 250, 250)";
	ctx.font = "32px Georgia";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillText("Health " + ship.health, 32, 32);
	
	// Score
	ctx.fillStyle = "rgb(250, 250, 250)";
	ctx.font = "32px Georgia ";
	ctx.textAlign = "left";
	ctx.textBaseline = "top";
	ctx.fillText("Score " + score, 32,64);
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

