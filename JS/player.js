class player extends gameObject{
	constructor(imageSource,x = 0, y = 0, z = 0)
	{
		super(imageSource,x,y,z);
		this.speed = 256;
		this.name = "player";
	}
	
	start()
	{
		super.start()
	}
	update(dt,keysDown)
	{
	
		if(37 in keysDown){
		this.x -= this.speed * dt;
	 
	}
		if(39 in keysDown){
		this.x +=this.speed * dt;
	}
	
	}	
	
	render(ctx)
	{
		super.render(ctx);
	}

}