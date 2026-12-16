class enemy extends gameObject{
	constructor(imageSource,secondImageSource,x = 0, y = 0, z = 0,row,column)
	{
		super(imageSource,x,y,z);
		this.name = "Enemy";
		this.secondImg = new Image();
		this.secondImgReady = false;
		this.secondImgSrc = secondImageSource;
		this.frameTime = 0.5;
		this.deltaFrame = 0.0;
		
		
		
		this.row = row;
		this.column = column;

		this.secondImg.onload = () => {
			this.secondImgReady = true;
		};
		this.secondImg.onerror = () => console.error("No carga la imagen:", this.secondImg.src);
	}
	
	shoot() {
    var shot = new enemyShot("images/alien-shots/rolling/2.png", 0, 0, 1);
    shot.img.onload = () => {
        shot.x = this.x + this.img.width / 2 - shot.img.width / 2;
        shot.y = this.y + this.img.height;   // sale por debajo
        shot.imgReady = shot.isInitialized = true;
    };
    shot.start();
    addGameObject(shot);
}
	start()
	{
		super.start();
		this.secondImg.src = this.secondImgSrc;
	}
	update(dt)
	{
		console.log(this.y);
		this.deltaFrame += dt;
		if(this.deltaFrame >= this.frameTime && this.isInitialized && this.secondImgReady)
		{
			var currentImg = this.img;
			this.img = this.secondImg;
			this.secondImg = currentImg;
			this.deltaFrame = 0.0;
		}
	}

	render(ctx)
	{
		super.render(ctx);
	}

}
