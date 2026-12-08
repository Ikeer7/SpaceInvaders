class gameObject {
    constructor(imageSource, x = 0, y = 0, z = 0) 
	{
        this.x = x;
        this.y = y;
        this.z = z; 
		
		this.isActive = true;
		this.isInitialized = false;
		
		this.img = new Image();
		this.imgReady = false;
		this.imgSrc = imageSource;
		
		this.img.onload = () => {
			this.imgReady = true;
			this.isInitialized = true;
		};
		this.imgSrc = imageSource;
		
		this.img.onerror = () => console.error("No carga la imagen:", this.img.src);
		
    }

    start() 
	{ 
		this.img.src = this.imgSrc;		

	}

    update(dt) 
	{
		if(this.isInitialized && this.isActive)
		{

		}
	 }

    render(ctx) 
	{ 
		if(this.isInitialized && this.isActive)
		{
			ctx.drawImage(this.img, this.x, this.y);
		}
	}
}