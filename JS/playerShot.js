class playerShot extends gameObject{
	constructor(imageSource,x = 0, y = 0, z = 0)
	{
		super(imageSource,x,y,z);
		this.speed = 256;
		this.name = "playerShot";
		
	}
	start()
	{
		super.start()
	}
	update(dt)
	{
		this.y -= this.speed * dt;
	
	}	
	
	render(ctx)
	{
		super.render(ctx);
	}
	


}
