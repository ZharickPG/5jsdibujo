function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(135, 206, 235); 
fill('#dd820aff');
  circle(335, 80, 50);

  // El suelo
 fill('#10b32bff');
  rect(0, 350, 400, 50);

  // El edificio
  fill(80, 80, 90); // Color gris concreto
  rect(110, 100, 100, 250); 
  
  // El edificio2222
  fill('#dbcd9fff');// Color gris concreto
  rect(230, 230, 150, 120);// x, y, ancho, alto

 
  // ventanas arriba xd
  fill('#fff562ff');
  rect(125, 120, 20, 30);
  rect(175, 120, 20, 30); //izq,derecha___arriba,abajo__ancho,largo
  
  
  rect(125, 180, 20, 30);
  rect(175, 180, 20, 30);
  
  //ventanas casas2
    rect(335, 250, 20, 30);
  rect(255, 250, 20, 30);
  //pu
  fill(60, 30, 10);
  rect(165, 310, 30, 40);
//puer2
   fill(60, 30, 10);
  rect(280, 310, 50, 40);
fill('#e62323ff');
  triangle(230, 230, 380, 230, 305, 180);
  

}