class enemy extends gameObject{
	constructor(imageSource,secondImageSource,x = 0, y = 0, z = 0)
	{
		super(imageSource,x,y,z);
		this.name = "Enemy";
		this.secondImg = new Image();
		this.secondImgReady = false;
		this.secondImgSrc = secondImageSource;
		this.frameTime = 0.5;
		this.deltaFrame = 0.0;

		this.secondImg.onload = () => {
			this.secondImgReady = true;
		};
		this.secondImg.onerror = () => console.error("No carga la imagen:", this.secondImg.src);
	}
	start()
	{
		super.start();
		this.secondImg.src = this.secondImgSrc;
	}
	update(dt)
	{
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
