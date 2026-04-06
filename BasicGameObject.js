class Transform
		{
			constructor()
			{
				this.forward = [0,0,1];
				this.right = [1,0,0];
				this.up = [0,1,0];
			}
		
			doRotations(RotAngles)
			{
				this.xRot = [
							[1,0,0,0],
							[0,Math.cos(RotAngles[0]),-1*Math.sin(RotAngles[0]),0],
							[0,Math.sin(RotAngles[0]),Math.cos(RotAngles[0]),0],
							[0,0,0,1]
						];		
				this.yRot = [
						[Math.cos(RotAngles[1]),0,Math.sin(RotAngles[1]),0],
						[0,1,0,0],
						[-1*Math.sin(RotAngles[1]),0,Math.cos(RotAngles[1]),0],
						[0,0,0,1]	
						];
				this.zRot = [
							[Math.cos(RotAngles[2]),-1*Math.sin(RotAngles[2]),0,0],
							[Math.sin(RotAngles[2]),Math.cos(RotAngles[2]),0,0],
							[0,0,1,0],
							[0,0,0,1]
						]
				//this.forward = this.crossMultiply(xRot,[0,0,1,0]);		
				this.forward = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[0,0,1,0])))
				this.right = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[1,0,0,0])))
				this.up = this.crossMultiply(this.zRot,this.crossMultiply(this.yRot,this.crossMultiply(this.xRot,[0,1,0,0])))
			}			
			crossMultiply(M,V)
			{
			console.log(M[0][3]);
			console.log(V[3]);
			var temp = [
						M[0][0]*V[0]+M[0][1]*V[1]+M[0][2] * V[2]+ M[0][3]*V[3],
						M[1][0]*V[0]+M[1][1]*V[1]+M[1][2] * V[2]+ M[1][3]*V[3],
						M[2][0]*V[0]+M[2][1]*V[1]+M[2][2] * V[2]+ M[2][3]*V[3],
						M[3][0]*V[0]+M[3][1]*V[1]+M[3][2] * V[2]+ M[3][3]*V[3]
						]
			console.log(temp);
				return temp;
			}
			
		}
		
class GameObject
{
	constructor() 
	{
		this.loc = [0,0,0];
		this.rot = [0,0,0];
		this.isTrigger = false;
		this.collissionRadius = 0.065;
		this.velocity = [0,0,0];
		this.angVelocity = [0,0,0];
		this.name = "Default";
		this.id = 0;
		this.transform = new Transform();
		this.prefab;
	}
	Move()
{
	var tempP = [0,0,0];

	for (var i = 0; i < 3; i++)
	{
		tempP[i] = this.loc[i];
		tempP[i] += this.velocity[i];
		tempP[i] += this.angVelocity[i];
	}

	if(!this.isTrigger)
	{
		var clear = true;

		for (var so in m.Solid)
		{
			if (m.Solid[so] != this)
			{
				if (m.CheckCollision(
					tempP,
					this.collissionRadius,
					m.Solid[so].loc,
					m.Solid[so].collissionRadius))
				{
					clear = false;

					this.OnCollisionEnter(m.Solid[so]);

					try{
						m.Solid[so].OnCollisionEnter(this);
					}
					catch(error){}
				}
			}
			
			//FOR TANK AND COIN I DK KKKKKKK
			for (var so in m.Trigger)
{
    if (m.CheckCollision(
        tempP,
        this.collissionRadius,
        m.Trigger[so].loc,
        m.Trigger[so].collissionRadius))
    {
        this.OnTriggerEnter(m.Trigger[so]);
        try{
            m.Trigger[so].OnTriggerEnter(this);
        }
        catch(error){}
    }
}
		}

		if (clear)
		{
			this.loc = tempP;
		}
	}
	else
	{
		this.loc = tempP;

		for (var so in m.Solid)
		{
			if (m.CheckCollision(
				tempP,
				this.collissionRadius,
				m.Solid[so].loc,
				m.Solid[so].collissionRadius))
			{
				this.OnTriggerEnter(m.Solid[so]);

				try{
					m.Solid[so].OnTriggerEnter(this);
				}
				catch(error){}
			}
		}
	for (var so in m.Visual){
			if(m.CheckCollision(tempP, this.collissionRadius, m.Visual[so].loc, m.Visual[so].collissionRadius)){
				this.OnTriggerEnter(m.Visual[so]);
				try{
					m.Visual[so].OnTriggerEnter(this);
				}
				catch (error) {}
			}
		}
	}
}
OnCollisionEnter(other)
{
	
}
OnTriggerEnter(other)
{
	
}
	Update()
	{
		console.error(this.name +" update() is NOT IMPLEMENTED!");
	}
	Render(program)//thnk I'm missing some huge stuff over here. Actually not
	{
		console.error(this.name + " render() is NOT IMPLEMENTED!");
	}	
	//need an updateall ITHINK IDK
	
}

//UpdateAll()?

/*Move(){
	var tempP = [0,0,0]
	for var i - 0; i < 3; i ++){
		tempP[i] = this.loc[i]
		tempP[i]+= this.velocity[i];
		tempP[i]+= this.angVelocity[i];
	}
	if(!this.isTrigger){
		var clear = true;
		for (var so in m.Solid)
		{
			if (m.Solid[so] != this) { //moving stationary triger idk bro.
				if (m.CHeckCollision
				(tempP, this.collissionRadius,m.Solid[so].loc, m.Solid[so].colllissionRadius))
				{
					clear = false;
					this.OnCollissionEnter(m.Solid[so]);
					try
					{
						m.Solid[so].OnCollissionEnter(this);
					}
					catch(error){
						//Object was delted
					}
				}
			}
			for (Var so in m.Trigger) //so staionary and moving trigger 
		{
			if (m.CheckCollision(tempP, this.collissionRadius, m.Trigger[so].loc, m.Trigger[so]
			{
				this.OnTriggerEnter(m.Solid[so]);
				try{
					m.Solid[so].OnTriggerEnter(This);
				}
				catch(error)
				{
					//object was deleted
				}
			}
		}
		//If you want trigger objects to collide you would repeat the above for loop here
	}
		}
		if (clear){
			this.loc = tempP; //actually move our character
		}
	}
	else {
		this.loc = tempP;
		for (Var so in m.Solid)
		{
			if (m.CheckCollision(tempP, this.collissionRadius, m.Solid[so].loc, m.Solid[so]
			{
				this.OnTriggerEnter(m.Solid[so]);
				try{
					m.Solid[so].OnTriggerEnter(This);
				}
				catch(error)
				{
					//object was deleted
				}
			}
		}
		//If you want trigger objects to collide you would repeat the above for loop here
	}
} */

/*OnCollisionEnter(other)
{
	
}
OnTriggerEnter(other)
{
	
}
*/
class Demo extends GameObject
{
	constructor()
	{
		super();

	}
	
}

//This builds upon our old enemy class (check my github if you froget)

class Asteroid extends GameObject {
	
	constructor(){
		
		super();
		this.health = 3;
		this.buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
		
		this.vertices = [
		0.0, 0.03, 0.0,     0.62,0.62,0.514, 
	0.03, 0.0, 0.03,     0.62,0.62,0.514,  
	-0.03, 0.0, 0.03,    0.62,0.62,0.514,  

	0.0, 0.03, 0.0,    0.569,0.569,0.569,  
	0.03, 0.0, -0.03,   0.569,0.569,0.569,  
	0.03, 0.0, 0.03,     0.569,0.569,0.569,  

	0.0, 0.03, 0.0,     0.478,0.478,0.392,
	-0.03, 0.0, -0.03,  0.478,0.478,0.392, 
	0.03, 0.0, -0.03,   0.478,0.478,0.392,

	0.0, 0.03, 0.0,     0.569,0.569,0.569,  
	-0.03, 0.0, 0.03,   0.569,0.569,0.569,  
	-0.03, 0.0, -0.03,   0.569,0.569,0.569,  

// Second pyramid but underneath or whatever
	0.0, -0.03, 0.0,    0.62,0.62,0.514,  
	-0.03, 0.0, 0.03,    0.62,0.62,0.514, 
	0.03, 0.0, 0.03,     0.62,0.62,0.514, 

	0.0, -0.03, 0.0,    0.569,0.569,0.569,  
	0.03, 0.0, 0.03,    0.569,0.569,0.569,  
	0.03, 0.0, -0.03,   0.569,0.569,0.569,  
	
	0.0, -0.03, 0.0,    0.478,0.478,0.392,  
	0.03, 0.0, -0.03,     0.478,0.478,0.392,  
	-0.03, 0.0, -0.03,    0.478,0.478,0.392 ,  

	0.0, -0.03, 0.0,    0.702,0.702,0.643,  
	-0.03, 0.0, -0.03,    0.702,0.702,0.643,    
	-0.03, 0.0, 0.03,     0.702,0.702,0.643 ]; 
		
		
		let radius = 0.05;
		for (let i = 0; i < 8; i++) {
			
			let angle1 = (i / 8) * Math.PI * 2;
			let angle2 = ((i+1) / 8) * Math.PI * 2;
			
			this.vertices.push(
			0, 0, 0,   0.6, 0.6, 0.6,
			radius*Math.cos(angle1), radius*Math.sin(angle1), 0, 0.6, 0.6, 0.6,
			radius*Math.cos(angle2), radius*Math.sin(angle2), 0, 0.6, 0.6, 0.6
			);
		}
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
		
		this.angVelocity = [ Math.random()*0.049 + 0.01,
		Math.random()* 0.049 + 0.01,
		Math.random()*0.049+0.01
		];
	}
	
	Update() {
		
		//this.Move();
		
		this.rot[0] += this.angVelocity[0];
		this.rot[1] += this.angVelocity[1];
		this.rot[2] += this.angVelocity[2];
		
	}
	
	/*OnCollisionEnter(other){
		
		if (other instanceof Wall) {
			//this will reverse velocity
			this.velocity[0]*= -1;
			
		}
		if (other instanceof Triangle) {
			//so if we hit then idk retsert
			
			document.getElementById("status").innerText = "Game Over";
			
			go = true;
			
		}
		
		
	} */
	
	Render(program){
		//Now we have to find the attribute position in the program
			//attribute is coming from the vertices we did all thew ay up top.
			let posLoc = gl.getAttribLocation(program, "a_position");
			
			//Now we specify HOW TO read out vertices
			gl.enableVertexAttribArray(posLoc); //attributes are stored in the vertices.
			//This will represent a shape. we only want to use buffer data once per shape.
			//three 2d points
			//sending in theF color stuff so it can read.
			let colLoc = gl.getAttribLocation(program, "a_color");
			gl.enableVertexAttribArray(colLoc);
	/*		
		0,  0
		0,  0.5
		0.7,0
		
		*/
		
		
		//we always bind it because we dont know if its the last one.
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		//Tell the attribute how to get dat out of positionBuffer
		var size = 3; // 2 components of something per iteratoin.
		var type = gl.FLOAT; //the data is 32 bit floats (this is the two of something), two floats. so we pass in the first two zeroes. 
		var normalize = false; //dont normalize th data.
		var stride = 6*4; //0=move forward size * sizeof(type each i) ...how many bytes to get to the next vertex. Now go to next zeroes, new verticy is next 0 in x.
		var offset = 0; //start at the beginning of the buffer ...how many do I have to skip. //offset grabs then the y, so second vert is 0,0.5. so forth.
		gl.vertexAttribPointer(posLoc, size, type, normalize, stride, offset)
		
		gl.vertexAttribPointer(
		colLoc,
		3, //r g b 3 floats.
		gl.FLOAT,
		false,
		6 * 4, //stride so we move evert vert
		3 * 4 //offset is 2 floats * 4 (bytes) because x, y, r,g,b, so we only want rgb so we skip the first 2. (xy).
	
		
		);
		//now we actually draw it

		//important that we use this
		
		//now can we change this? maybe by a function.

var primitiveType = gl.TRIANGLES;

		
		var offset = 0; //this is the number of VERTICES I want to skip.
		var count = this.vertices.length / 6; //number of vertices I want to render. //each triangle is 3, so...
		
		var tranLoc = gl.getUniformLocation(program, "translate");
		gl.uniform3fv(tranLoc, new Float32Array(this.loc));
		
		var rotLoc = gl.getUniformLocation(program, "rotation");
		gl.uniform3fv(rotLoc, new Float32Array(this.rot)); //i think change to lot and roc idk dont take my word for it.
		
		gl.drawArrays(primitiveType, offset, count); //
		
		
	}
}

class Bullet extends GameObject {
	
	constructor(){
		
		super();
		this.health = 3;
		
		this.buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		
		//test vertices.
		
		this.vertices = [
		
	0.0,   0.0,   0.0, 	1.0, 1.0, 1.0,  
	0.0,   0.07, 0.0,   1.0, 1.0, 1.0, 
	0.025, 0.05, 0.0,   1.0, 1.0, 1.0,
           0.0,   0.0,   0.0,  1.0, 1.0, 1.0,  
		   0.026, 0.01, 0.0,   1.0, 1.0, 1.0,  
		   0.026,-0.01, 0.0,   1.0, 1.0, 1.0,
            0.0,   0.0,   0.0, 1.0, 1.0, 1.0, 
			0.030,-0.010, 0.0,   1.0, 1.0, 1.0,  
			0.0,  -0.20, 0.0,   1.0, 1.0, 1.0, 0.0, 
			0.0,   0.0,  1.0,	1.0, 1.0,   0.0, 
			-0.02, 0.0,   1.0, 1.0, 1.0,  -0.017,-0.01, 0.0,   1.0, 1.0, 1.0,
            0.0,   0.0,   0.0, 
			1.0, 1.0, 1.0,  -0.017,-0.01, 0.0,   1.0, 1.0, 1.0,  -0.017, 0.01, 0.0,   1.0, 1.0, 1.0,
            0.0,   0.0,   0.0, 
			1.0, 1.0, 1.0,  -0.017, 0.01, 0.0,   1.0, 1.0, 1.0,   0.0,   0.02, 0.0,   1.0, 1.0, 1.0,

            // --- BLACK DOTS/PATCHES (3 tiny triangles) ---
            0.0,   0.005, 0.0,   0.0, 0.0, 0.0,  -0.008, 0.012, 0.0,   0.0, 0.0, 0.0,   0.008, 0.012, 0.0,  0.0, 0.0, 0.0,
           -0.008,-0.008, 0.0,   0.0, 0.0, 0.0,  -0.015,-0.002, 0.0,   0.0, 0.0, 0.0,  -0.012,-0.015, 0.0,  0.0, 0.0, 0.0,
            0.008,-0.008, 0.0,   0.0, 0.0, 0.0,   0.015,-0.002, 0.0,   0.0, 0.0, 0.0,   0.012,-0.015, 0.0,  0.0, 0.0, 0.0
		
		
	];
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
        this.collissionRadius = 0.050;
		
	}
	Update(){
		this.Move();
	}
	OnTriggerEnter(other){
		
		//first thing
		if (other instanceof Wall) {
			m.DestroyObject(this.id);
		}
		if (other instanceof Asteroid) {
			console.log("hit asteroid, health: " + other.health);
			other.health--;
			if(other.health <=0){
			console.log("Asteroid dsetroid");
			m.DestroyObject(other.id);
			}
			m.DestroyObject(this.id);
			
		}
		
	}
	
	Render(program){
		
		//Now we have to find the attribute position in the program
			//attribute is coming from the vertices we did all thew ay up top.
			var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
			
			//Now we specify HOW TO read out vertices
			gl.enableVertexAttribArray(positionAttributeLocation); //attributes are stored in the vertices.
			//This will represent a shape. we only want to use buffer data once per shape.
			//three 2d points
			//sending in theF color stuff so it can read.
			var colorAttributeLocation = gl.getAttribLocation(program, "a_color");
			gl.enableVertexAttribArray(colorAttributeLocation);
	/*		
		0,  0
		0,  0.5
		0.7,0
		
		*/
		
		
		//we always bind it because we dont know if its the last one.
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		//Tell the attribute how to get dat out of positionBuffer
		var size = 3; // 2 components of something per iteratoin.
		var type = gl.FLOAT; //the data is 32 bit floats (this is the two of something), two floats. so we pass in the first two zeroes. 
		var normalize = false; //dont normalize th data.
		var stride = 6*4; //0=move forward size * sizeof(type each i) ...how many bytes to get to the next vertex. Now go to next zeroes, new verticy is next 0 in x.
		var offset = 0; //start at the beginning of the buffer ...how many do I have to skip. //offset grabs then the y, so second vert is 0,0.5. so forth.
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
		
		gl.vertexAttribPointer(
		colorAttributeLocation,
		3, //r g b 3 floats.
		gl.FLOAT,
		false,
		6 * 4, //stride so we move evert vert
		3 * 4 //offset is 2 floats * 4 (bytes) because x, y, r,g,b, so we only want rgb so we skip the first 2. (xy).
	
		
		);
		//now we actually draw it

		//important that we use this
		
		//now can we change this? maybe by a function.

var primitiveType = gl.TRIANGLES;

		
		var offset = 0; //this is the number of VERTICES I want to skip.
		var count = 27; //number of vertices I want to render. //each triangle is 3, so...
		
		var tranLoc = gl.getUniformLocation(program, "translate");
		gl.uniform3fv(tranLoc, new Float32Array(this.loc));
		
		var rotLoc = gl.getUniformLocation(program, "rotation");
		gl.uniform3fv(rotLoc, new Float32Array(this.rot)); //i think change to lot and roc idk dont take my word for it.
		
		gl.drawArrays(primitiveType, offset, count); //
		
		
		
		
	}
}

//okay so make wall calss

class Wall extends GameObject {
	
	constructor(){
		
		super();
			this.buffer = gl.createBuffer();
			gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
			
			
			
			this.vertices = [
	
	
	-0.06, -0.05, 0.0,  0.8, 0.3, 0.0,
             0.06, -0.05, 0.0,  0.8, 0.3, 0.0,
             0.06, -0.03, 0.0,  0.8, 0.3, 0.0,
            -0.06, -0.05, 0.0,  0.8, 0.3, 0.0,
             0.06, -0.03, 0.0,  0.8, 0.3, 0.0,
            -0.06, -0.03, 0.0,  0.8, 0.3, 0.0,

            // 2. THE CONE BODY (1 Triangle)
            // Color: Bright Orange (1.0, 0.5, 0.0)
            -0.04, -0.03, 0.0,  1.0, 0.5, 0.0,
             0.04, -0.03, 0.0,  1.0, 0.5, 0.0,
             0.0,   0.06, 0.0,  1.0, 0.5, 0.0
	];
	
	
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
			
			this.loc=[0,0,0];
			this.rot=[0,0,0];
			
		
	}
	
	
	
	Update(){
		
		console.error(this.name +" update() is NOT IMPLEMENTED!");
	}
	Render(program){
		
		//Now we have to find the attribute position in the program
			//attribute is coming from the vertices we did all thew ay up top.
			var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
			
			//Now we specify HOW TO read out vertices
			gl.enableVertexAttribArray(positionAttributeLocation); //attributes are stored in the vertices.
			//This will represent a shape. we only want to use buffer data once per shape.
			//three 2d points
			//sending in theF color stuff so it can read.
			var colorAttributeLocation = gl.getAttribLocation(program, "a_color");
			gl.enableVertexAttribArray(colorAttributeLocation);
	/*		
		0,  0
		0,  0.5
		0.7,0
		
		*/
		
		
		//we always bind it because we dont know if its the last one.
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		//Tell the attribute how to get dat out of positionBuffer
		var size = 3; // 2 components of something per iteratoin.
		var type = gl.FLOAT; //the data is 32 bit floats (this is the two of something), two floats. so we pass in the first two zeroes. 
		var normalize = false; //dont normalize th data.
		var stride = 6*4; //0=move forward size * sizeof(type each i) ...how many bytes to get to the next vertex. Now go to next zeroes, new verticy is next 0 in x.
		var offset = 0; //start at the beginning of the buffer ...how many do I have to skip. //offset grabs then the y, so second vert is 0,0.5. so forth.
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
		
		gl.vertexAttribPointer(
		colorAttributeLocation,
		3, //r g b 3 floats.
		gl.FLOAT,
		false,
		6 * 4, //stride so we move evert vert
		3 * 4 //offset is 2 floats * 4 (bytes) because x, y, r,g,b, so we only want rgb so we skip the first 2. (xy).
	
		
		);
		//now we actually draw it

		//important that we use this
		
		//now can we change this? maybe by a function.

var primitiveType = gl.TRIANGLES;

		
		var offset = 0; //this is the number of VERTICES I want to skip.
		var count = 9; //number of vertices I want to render. //each triangle is 3, so...
		
		var tranLoc = gl.getUniformLocation(program, "translate");
		gl.uniform3fv(tranLoc, new Float32Array(this.loc));
		
		var rotLoc = gl.getUniformLocation(program, "rotation");
		gl.uniform3fv(rotLoc, new Float32Array(this.rot)); //i think change to lot and roc idk dont take my word for it.
		
		gl.drawArrays(primitiveType, offset, count); //
		
	}






	
}


class Coin extends GameObject{
	constructor (){
		
	super();
this.buffer = gl.createBuffer();

gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);

	this.vertices = [];
	var numSegments = 30;
	var radius = 0.1;
	
	for (let i = 0; i < numSegments; i++) {
		
		var angle1 = i * 2 * Math.PI / numSegments;
		var angle2 = (i+1) * 2 * Math.PI/ numSegments;
		
		this.vertices.push( 0, 0, 0, 1, 0.8, 0);
		
		
		this.vertices.push(Math.cos(angle1) * radius, Math.sin(angle1) * radius, 0, 1, 0.8, 0);
		
				this.vertices.push(Math.cos(angle2) * radius, Math.sin(angle2) * radius, 0, 1, 0.8, 0);
	}
	
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
	
	
	
	
	}
	Update(){
		
		this.rot[1] += 0.01;
		
	}
	
	Render(program){
		
			//Now we have to find the attribute position in the program
			//attribute is coming from the vertices we did all thew ay up top.
			var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
			
			//Now we specify HOW TO read out vertices
			gl.enableVertexAttribArray(positionAttributeLocation); //attributes are stored in the vertices.
			//This will represent a shape. we only want to use buffer data once per shape.
			//three 2d points
			//sending in the color stuff so it can read.
			var colorAttributeLocation = gl.getAttribLocation(program, "a_color");
			gl.enableVertexAttribArray(colorAttributeLocation);
	/*		
		0,  0
		0,  0.5
		0.7,0
		
		*/
		
		
		//we always bind it because we dont know if its the last one.
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		//Tell the attribute how to get dat out of positionBuffer
		var size = 3; // 2 components of something per iteratoin.
		var type = gl.FLOAT; //the data is 32 bit floats (this is the two of something), two floats. so we pass in the first two zeroes. 
		var normalize = false; //dont normalize th data.
		var stride = 6*4; //0=move forward size * sizeof(type each i) ...how many bytes to get to the next vertex. Now go to next zeroes, new verticy is next 0 in x.
		var offset = 0; //start at the beginning of the buffer ...how many do I have to skip. //offset grabs then the y, so second vert is 0,0.5. so forth.
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
		
		gl.vertexAttribPointer(
		colorAttributeLocation,
		3, //r g b 3 floats.
		gl.FLOAT,
		false,
		6 * 4, //stride so we move evert vert
		3 * 4 //offset is 2 floats * 4 (bytes) because x, y, r,g,b, so we only want rgb so we skip the first 2. (xy).
	
		
		);
		//now we actually draw it

		//important that we use this
		
		//now can we change this? maybe by a function.

var primitiveType = gl.TRIANGLES;

		
		var offset = 0; //this is the number of VERTICES I want to skip.
		var count = 30*3; //number of vertices I want to render. //each triangle is 3, so...
		
		var tranLoc = gl.getUniformLocation(program, "translate");
		gl.uniform3fv(tranLoc, new Float32Array(this.loc));
		
		var rotLoc = gl.getUniformLocation(program, "rotation");
		gl.uniform3fv(rotLoc, new Float32Array(this.rot)); //i think change to lot and roc idk dont take my word for it.
		
		gl.drawArrays(primitiveType, offset, count); //
		
	}
	
	
	OnTriggerEnter(other){
		
		var scoring = document.getElementById("score");
		scoring.innerHTML = parseInt(scoring.innerHTML) + 1;
		
		m.DestroyObject(this.id);
		
		
	}
	
	
	
	
}

//go find a class in your code Triangle copy paste. 
class Triangle extends GameObject
		{
			constructor()
			{
				super();
			this.buffer = gl.createBuffer();
			
			gl.bindBuffer(gl.ARRAY_BUFFER,this.buffer);
			
		
	this.vertices = [
	
// Second pyramid but underneath or whatever
	];
			
		this.fireTimer = 0;
		
			
			gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
			
			this.loc=[0,0,0];
			this.rot=[0,0,0];
			
			
			}
			Update(){
				
				this.velocity = [0,0,0];
				this.angVelocity = [0,0,0];
				
				const speed = 0.01; //check this please
				
		//i dont nkow if it goes here or in another Update beneath the vertices array in gl buffer data?
		if(m.CheckKey("A")){ //this is gonna be like a tank controller.
			
				//this.angVelocity[1] =.01;
				//this.angVelocity[2] = .001;
			
			this.rot[1] -= 0.02;
		}
		
		if(m.CheckKey("D")){
		
				
				//this.angVelocity[1] = -.01;
				//this.angVelocity[2] = -.001;
			this.rot[1] += 0.02;
			
		}
		if (m.CheckKey("W")){
			
			
			
			//for( let i = 0; i < 3; i ++){
				//this.velocity[i] = this.transform.right[i] * speed;
				
				//triangle seems to phase out of existance.
				
			//}
		
	this.velocity[0] = Math.sin(this.rot[1]) * 0.03;
	this.velocity[2] = -Math.cos(this.rot[1]) * 0.03;
			
		}
		
		if (m.CheckKey("S")){
			
				//this.transform.doRotations(this.rot);
			//for( let i = 0; i < 3; i ++){
				//this.velocity[i] = -1*this.transform.right[i] * speed; //or .right do some testing, same for w.
			//}
				this.velocity[0] = -Math.sin(this.rot[1]) * 0.03;
			this.velocity[2] = Math.cos(this.rot[1]) * 0.03;
		
			
		}
		
		if (m.CheckKey("Z")){
			
			this.velocity[1] = 0.003;
		}
		
		if (m.CheckKey("X")){
			this.velocity[1] = -0.003;
			
		}
		
		//then I think this is like fire stuff for spacebar
		
		if(m.CheckKey(" ")) {
			
			if (this.fireTimer <=0) {
				
				var b = m.CreateObject(2, Bullet, [this.loc[0], this.loc[1], this.loc[2]], [this.rot[0],this.rot[1],this.rot[2]]);
				
				this.transform.doRotations(this.rot);
				for(let i = 0; i < 3; i++){
					b.velocity[i] = this.transform.forward[i] * 0.05;
					
				}
				b.velocity[2] *= -1;
				
				this.fireTimer = 120;
				
				
				
			}
			
		}
		
		if (this.fireTimer > 0) {
			this.fireTimer--;
		}
		
		var worldLoc = gl.getUniformLocation(m.myWEBGL.program, "worldLoc");
		gl.uniform3fv(worldLoc, new Float32Array(this.loc));
		var worldRot = gl.getUniformLocation(m.myWEBGL.program, "worldRotation");
		gl.uniform3fv(worldRot, new Float32Array(this.rot));
		
		
			this.Move() //now that its all said and done.
	}
			Render(program)
			{
			//Now we have to find the attribute position in the program
			//attribute is coming from the vertices we did all thew ay up top.
			var positionAttributeLocation = gl.getAttribLocation(program, "a_position");
			
			//Now we specify HOW TO read out vertices
			gl.enableVertexAttribArray(positionAttributeLocation); //attributes are stored in the vertices.
			//This will represent a shape. we only want to use buffer data once per shape.
			//three 2d points
			//sending in the color stuff so it can read.
			var colorAttributeLocation = gl.getAttribLocation(program, "a_color");
			gl.enableVertexAttribArray(colorAttributeLocation);
	/*		
		0,  0
		0,  0.5
		0.7,0
		
		*/
		
		
		//we always bind it because we dont know if its the last one.
		
		gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
		//Tell the attribute how to get dat out of positionBuffer
		var size = 3; // 2 components of something per iteratoin.
		var type = gl.FLOAT; //the data is 32 bit floats (this is the two of something), two floats. so we pass in the first two zeroes. 
		var normalize = false; //dont normalize th data.
		var stride = 6*4; //0=move forward size * sizeof(type each i) ...how many bytes to get to the next vertex. Now go to next zeroes, new verticy is next 0 in x.
		var offset = 0; //start at the beginning of the buffer ...how many do I have to skip. //offset grabs then the y, so second vert is 0,0.5. so forth.
		gl.vertexAttribPointer(positionAttributeLocation, size, type, normalize, stride, offset)
		
		gl.vertexAttribPointer(
		colorAttributeLocation,
		3, //r g b 3 floats.
		gl.FLOAT,
		false,
		6 * 4, //stride so we move evert vert
		3 * 4 //offset is 2 floats * 4 (bytes) because x, y, r,g,b, so we only want rgb so we skip the first 2. (xy).
	
		
		);
		//now we actually draw it

		//important that we use this
		
		//now can we change this? maybe by a function.

var primitiveType = gl.TRIANGLES;

		
		var offset = 0; //this is the number of VERTICES I want to skip.
		var count = 21; //number of vertices I want to render. //each triangle is 3, so...
		
		var tranLoc = gl.getUniformLocation(program, "translate");
		gl.uniform3fv(tranLoc, new Float32Array(this.loc));
		
		var rotLoc = gl.getUniformLocation(program, "rotation");
		gl.uniform3fv(rotLoc, new Float32Array(this.rot)); //i think change to lot and roc idk dont take my word for it.
		
		gl.drawArrays(primitiveType, offset, count); //
			}
		}