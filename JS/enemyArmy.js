class enemyArmy{
	constructor(x = 0, y = 0)
	{
		this.name = "enemyArmy";
		this.x = x;
		this.y = y;

		this.rows = ["squid","crab","crab","octopus","octopus"];
		this.columns = 11;
		this.spacingX = 32;
		this.spacingY = 24;
		this.speed = 400;
		this.direction = 1;
		this.dropDistance = 16;
		
		this.difficulty = 0.1;
		
		this.grid = [];
		this.shootInterval = Math.max(0.1,4.0 - this.difficulty);
		this.shootTimer = this.shootInterval;
		
		
		this.IsEmpty = false;
		
		
	}
	start(){
	}
	render(ctx){};
	create()
	{
		for(var row = 0; row < this.rows.length; row++)
		{
			this.grid[row] = [];
			for(var column = 0; column < this.columns; column++)
			{
				var folder = "images/aliens/" + this.rows[row];
				
				var e = new enemy(
					folder + "/1.png",
					folder + "/2.png",
					this.x + column * this.spacingX,
					this.y + row * this.spacingY,
					0,
					row,
					column
				);
				this.grid[row][column] = e;
				e.start();
				addGameObject(e);
				
				
			}
		}
	}
	remove(e){
		this.grid[e.row][e.column] = null;
	}
	getShooter(column){
		for(var row = this.grid.length - 1; row >= 0; row--){
			if(this.grid[row][column]) return this.grid[row][column];
		}
		return null;
	}
	restart(){
			
		for(var i = 0; i<this.rows.length;i++){
			for(var j = 0; j<this.columns;j++){
				if(this.grid[i][j] != null)return;
			}
		}
		this.IsEmpty = true;
	}
	
	reset() {
    this.grid = [];
    this.direction = 1 ;
    this.shootTimer = this.shootInterval;
    this.IsEmpty = false;
    this.create();
	}
	update(dt)
	{	
		this.shootInterval = Math.max(0.1,4.0-this.difficulty);
		
		this.restart();
		var enemies = gameObjects.filter(go => go.name == "Enemy");
		var step = this.speed * this.difficulty * this.direction * dt;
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
		
		
		this.shootTimer -= dt;
        if (this.shootTimer <= 0) {
            var shooters = [];
            for (var c = 0; c < this.columns; c++) {
                var s = this.getShooter(c);
                if (s) shooters.push(s);
            }
            if (shooters.length > 0) {
                var i = Math.floor(Math.random() * shooters.length);
                shooters[i].shoot();
            }
            this.shootTimer = this.shootInterval;
        }
		
		
		
	}
	
	
	
		
	

}
