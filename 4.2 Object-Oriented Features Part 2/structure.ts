interface Point{
    x:number;
    y:number
}

function logPoint(p: Point){
    console.log(`x: ${p.x} , y: ${p.y}`);
}
const coord = {x: 10,y:20, z:30};
logPoint(coord);