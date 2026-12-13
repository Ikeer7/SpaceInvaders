class enemyArmy{
	constructor(x = 0, y = 0)
	{
		this.x = x;
		this.y = y;
		this.rows = ["squid","crab","crab","octopus","octopus"];
		this.columns = 11;
		this.spacingX = 32;
		this.spacingY = 24;
		this.speed = 40;
		this.direction = 1;
		this.dropDistance = 16;
	}
	create()
	{
		for(var row = 0; row < this.rows.length; row++)
		{
			for(var column = 0; column < this.columns; column++)
			{
				var folder = "images/aliens/" + this.rows[row];
				addGameObject(new enemy(
					folder + "/1.png",
					folder + "/2.png",
					this.x + column * this.spacingX,
					this.y + row * this.spacingY,
					0
				));
			}
		}
	}
	update(dt)
	{
		var enemies = gameObjects.filter(go => go.name == "Enemy");
		var step = this.speed * this.direction * dt;
		var touchesWall = enemies.some(go => go.x + step < 0 || go.x + step > canvas.width - go.img.width);

		if(touchesWall)
		{
			this.direction *= -1;
		}

		for(let go of enemies)
		{
			if(touchesWall)
			{
				go.y += this.dropDistance;
			}
			else
			{
				go.x += step;
			}
		}
	}

}
