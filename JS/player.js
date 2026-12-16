class player extends gameObject{
	constructor(imageSource,x = 0, y = 0, z = 0)
	{
		super(imageSource,x,y,z);
		this.speed = 256;
		this.name = "player";
		this.isCharged = true;
		this.recharge = 1.0;
		this.deltaCharge = 0.0;
		this.health = 3;
		
	}
	start()
	{
		super.start()
	}
	update(dt,keysDown)
	{
	
		if(37 in keysDown)
		{
		this.x -= this.speed * dt;
	 
		}
		if(39 in keysDown)
		{
		this.x +=this.speed * dt;
		}
		if(32 in keysDown && this.isCharged)
		{
			var shot = new playerShot("images/player-shot/player-shot.png",0 ,0,0);
			
			shot.img.onload = () => {
			shot.x = this.x + this.img.width / 2 - shot.img.width / 2;
			shot.y = this.y - shot.img.height;
			shot.imgReady = shot.isInitialized = true;
			
			};
			shot.start();
			addGameObject(shot);
			this.isCharged = false;
			this.deltaCharge = this.recharge;
			
		}
		if(!this.isCharged)
		{
			if(this.deltaCharge > 0.0){
				this.deltaCharge-=dt;
			}
			else{
				this.isCharged = true;
			}
		}
	
	}	
	
	render(ctx)
	{
		super.render(ctx);
	}

}